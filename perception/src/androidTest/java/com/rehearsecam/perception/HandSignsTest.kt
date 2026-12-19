package com.rehearsecam.perception

import android.graphics.*
import androidx.test.platform.app.InstrumentationRegistry
import com.google.mediapipe.tasks.core.BaseOptions
import com.rehearsecam.contracts.*
import org.junit.Assert.*
import org.junit.Test

/** Runs the bundled hand model on drawn hands the size they appear when a whole body fits the frame. */
class HandSignsTest {
    private val signs = HandSigns(InstrumentationRegistry.getInstrumentation().targetContext) {
        it(BaseOptions.builder().setModelAssetPath("gesture.task").build())
    }

    @Test fun raisedSignsAreReadFromAcrossTheRoom() {
        var time = 0L
        try {
            for ((emoji, wanted) in listOf("\uD83D\uDC4D\uD83C\uDFFD" to Gesture.THUMB_UP, "\uD83D\uDC4D\uD83C\uDFFF" to Gesture.THUMB_UP,
                "\u270B\uD83C\uDFFD" to Gesture.OPEN_PALM, "\uD83D\uDD90\uD83C\uDFFB" to Gesture.OPEN_PALM))
                for (size in listOf(80f, 60f, 45f, 35f, 25f)) {
                    val frame = scene(emoji, size)
                    val hands = signs.read(frame, time, pose(size), wanted)
                    time += 1000
                    val hand = hands.firstOrNull { it.gesture == wanted && it.gestureScore >= .5f }
                    assertNotNull("$wanted at $size px, saw ${hands.map { it.gesture to it.gestureScore }}", hand)
                    assertEquals("Position maps back to the whole frame", 110f / 360, hand!!.landmarks[9].x, size * .5f / 360)
                    assertEquals(250f / 640, hand.landmarks[9].y, size * .5f / 640)
                }
        } finally { signs.close() }
    }

    private fun scene(emoji: String, size: Float) = Bitmap.createBitmap(360, 640, Bitmap.Config.ARGB_8888).also {
        Canvas(it).run {
            drawColor(Color.rgb(150, 150, 145))
            drawText(emoji, 110f, 250f + size * .35f, Paint(3).apply { textSize = size; textAlign = Paint.Align.CENTER })
        }
    }

    private fun pose(size: Float): List<Lm> {
        val arm = size * 1.3f
        val points = MutableList(33) { Lm(.5f, .5f, 0f, 0f) }
        fun put(i: Int, x: Float, y: Float) { points[i] = Lm(x / 360, y / 640, 0f, 1f) }
        put(16, 110f, 250f + size * .4f); put(20, 110f, 250f); put(14, 110f + arm * .5f, 250f + size * .4f + arm * .8f)
        put(12, 180f, 300f); put(11, 180f + arm * 1.2f, 300f); put(24, 180f, 300f + arm * 2); put(23, 180f + arm, 300f + arm * 2)
        return points
    }
}
