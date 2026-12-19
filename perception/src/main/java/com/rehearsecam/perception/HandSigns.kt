package com.rehearsecam.perception

import android.content.Context
import android.graphics.Bitmap
import com.google.mediapipe.framework.image.BitmapImageBuilder
import com.google.mediapipe.tasks.core.BaseOptions
import com.google.mediapipe.tasks.vision.core.RunningMode
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizer
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult
import com.rehearsecam.contracts.*
import kotlin.math.hypot
import kotlin.math.roundToInt

/**
 * Reads hand signs from upright frames. The hand model shrinks the whole frame to 192 px, so it misses the hands of
 * someone standing back far enough to film their body. While a sign is wanted, raised hands are also read close up,
 * in crops placed with the body pose. Call from a single thread.
 */
internal class HandSigns(private val context: Context, private val load: ((BaseOptions) -> GestureRecognizer) -> GestureRecognizer) : AutoCloseable {
    private fun recognizer(mode: RunningMode, hands: Int, confidence: Float) = lazy { load { base ->
        GestureRecognizer.createFromOptions(context, GestureRecognizer.GestureRecognizerOptions.builder()
            .setBaseOptions(base).setNumHands(hands).setRunningMode(mode)
            .setMinHandDetectionConfidence(confidence).setMinHandPresenceConfidence(confidence).build())
    } }
    private val whole = recognizer(RunningMode.VIDEO, 2, .5f)
    // The body pose already says a hand is here, so a fainter match is enough.
    private val close = recognizer(RunningMode.IMAGE, 1, .3f)

    fun read(frame: Bitmap, timeMs: Long, pose: List<Lm>? = null, wanted: Gesture? = null): List<HandObs> {
        val image = BitmapImageBuilder(frame).build()
        val full = NormRect(0f, 0f, 1f, 1f)
        var hands = observe(whole.value.recognizeForVideo(image, timeMs), full, frame.width, frame.height)
        if (wanted == null || pose == null || hands.any { it.gesture == wanted && it.gestureScore >= CLEAR }) return hands
        for (region in raisedHands(pose, frame.width, frame.height)) {
            val x = (region.x0 * frame.width).roundToInt().coerceIn(0, frame.width - 2)
            val y = (region.y0 * frame.height).roundToInt().coerceIn(0, frame.height - 2)
            val w = ((region.x1 * frame.width).roundToInt() - x).coerceIn(2, frame.width - x)
            val h = ((region.y1 * frame.height).roundToInt() - y).coerceIn(2, frame.height - y)
            val cut = Bitmap.createBitmap(frame, x, y, w, h)
            val exact = NormRect(x / frame.width.toFloat(), y / frame.height.toFloat(),
                (x + w) / frame.width.toFloat(), (y + h) / frame.height.toFloat())
            val found = try {
                observe(close.value.recognize(BitmapImageBuilder(cut).build()), exact, frame.width, frame.height)
            } finally { if (cut !== frame) cut.recycle() }
            if (found.isEmpty()) continue
            hands = hands.filterNot { hand -> hand.landmarks.getOrNull(9)?.let {
                it.x in exact.x0..exact.x1 && it.y in exact.y0..exact.y1 } == true } + found
            if (found.any { it.gesture == wanted && it.gestureScore >= CLEAR }) break
        }
        return hands
    }

    private fun observe(result: GestureRecognizerResult, part: NormRect, width: Int, height: Int) =
        result.landmarks().mapIndexed { index, points ->
            val landmarks = points.map { Lm(part.x0 + it.x() * (part.x1 - part.x0), part.y0 + it.y() * (part.y1 - part.y0),
                it.z(), it.visibility().orElse(1f)) }
            val category = result.gestures().getOrNull(index)?.maxByOrNull { it.score() }
            val named = when (category?.categoryName()) {
                "Thumb_Up" -> Gesture.THUMB_UP
                "Open_Palm" -> Gesture.OPEN_PALM
                "Victory" -> Gesture.VICTORY
                "Closed_Fist" -> Gesture.CLOSED_FIST
                "Pointing_Up" -> Gesture.POINTING_UP
                else -> Gesture.NONE
            }
            // The classifier answers "None" for many clear signs, so the finger positions get a say when it does.
            val shape = if (named == Gesture.NONE) handShape(landmarks, width.toFloat() / height) else Gesture.NONE
            HandObs(landmarks, result.handedness().getOrNull(index)?.maxByOrNull { it.score() }?.categoryName() == "Right",
                if (shape != Gesture.NONE) shape else named, if (shape != Gesture.NONE) SHAPE_SCORE else category?.score() ?: 0f)
        }

    override fun close() {
        if (whole.isInitialized()) whole.value.close()
        if (close.isInitialized()) close.value.close()
    }

    private companion object {
        const val CLEAR = .5f
        const val SHAPE_SCORE = .7f
    }
}

/** Square regions around hands held up beside or in front of the body, highest first. Hanging arms are skipped. */
internal fun raisedHands(pose: List<Lm>, width: Int, height: Int): List<NormRect> {
    if (pose.size < 25) return emptyList()
    fun gap(a: Lm, b: Lm) = hypot((a.x - b.x) * width, (a.y - b.y) * height)
    // A forearm pointing at the camera looks short, so the body also sets the size of a hand.
    val body = maxOf(gap(pose[11], pose[12]) * .6f, gap(pose[11], pose[23]) * .45f, gap(pose[12], pose[24]) * .45f)
    return listOf(Triple(13, 15, 19), Triple(14, 16, 20)).mapNotNull { (e, w, i) ->
        val elbow = pose[e]; val wrist = pose[w]; val finger = pose[i]
        val arm = maxOf(gap(elbow, wrist), body)
        if (wrist.visibility < .3f || (wrist.y - elbow.y) * height > arm * .25f) return@mapNotNull null
        // Measured with the bundled model: tighter crops lose palms, and wider ones lose distant hands.
        val side = maxOf(arm * 2.3f, 48f)
        val cx = (wrist.x + finger.x) / 2; val cy = (wrist.y + finger.y) / 2
        // Close to the camera, the whole frame already shows the hand large enough.
        if (side > minOf(width, height) * 1.2f || cx !in 0f..1f || cy !in 0f..1f) return@mapNotNull null
        NormRect((cx - side / 2 / width).coerceAtLeast(0f), (cy - side / 2 / height).coerceAtLeast(0f),
            (cx + side / 2 / width).coerceAtMost(1f), (cy + side / 2 / height).coerceAtMost(1f))
    }.sortedBy { it.y0 }
}

/** A thumbs-up or open palm read from the 21 finger points, or NONE when neither is unmistakable. */
internal fun handShape(points: List<Lm>, aspect: Float): Gesture {
    if (points.size < 21) return Gesture.NONE
    fun gap(a: Int, b: Int) = hypot((points[a].x - points[b].x) * aspect, points[a].y - points[b].y)
    val palm = gap(0, 9)
    if (palm <= 0f) return Gesture.NONE
    val fingers = listOf(5, 9, 13, 17)
    val straight = fingers.all { gap(it, it + 3) > palm * .6f && gap(0, it + 3) > gap(0, it + 1) * 1.2f }
    val curled = fingers.all { gap(0, it + 3) < gap(0, it + 1) * 1.05f }
    val up = fingers.all { points[it + 3].y < points[it].y } && points[9].y < points[0].y
    val facing = gap(5, 17) > palm * .5f
    return when {
        straight && up && facing && gap(4, 5) > palm * .4f -> Gesture.OPEN_PALM
        curled && points[4].y < points[3].y && points[3].y < points[2].y &&
            (1..20).all { it == 4 || points[it].y > points[4].y } &&
            points[5].y - points[4].y > palm * .35f -> Gesture.THUMB_UP
        else -> Gesture.NONE
    }
}
