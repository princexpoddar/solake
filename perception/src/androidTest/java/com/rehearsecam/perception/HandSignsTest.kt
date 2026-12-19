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
            for ((name, wanted) in listOf("thumb-medium" to Gesture.THUMB_UP, "thumb-dark" to Gesture.THUMB_UP,
                "palm-medium" to Gesture.OPEN_PALM, "palm-light" to Gesture.OPEN_PALM))
                for (size in listOf(80f, 60f, 45f, 35f, 25f)) {
                    val frame = scene(name, size)
                    val hands = signs.read(frame, time, pose(size), wanted)
                    time += 1000
                    val hand = hands.firstOrNull { it.gesture == wanted && it.gestureScore >= .5f }
                    assertNotNull("$name at $size px, saw ${hands.map { it.gesture to it.gestureScore }}", hand)
                    assertEquals("Position maps back to the whole frame", 110f / 360, hand!!.landmarks[9].x, size * .5f / 360)
                    assertEquals(250f / 640, hand.landmarks[9].y, size * .5f / 640)
                }
        } finally { signs.close() }
    }

    private fun scene(name: String, size: Float) = Bitmap.createBitmap(360, 640, Bitmap.Config.ARGB_8888).also {
        Canvas(it).run {
            drawColor(Color.rgb(150, 150, 145))
val hand = InstrumentationRegistry.getInstrumentation().context.assets.open("hands/$name.png").use(BitmapFactory::decodeStream)
            // The pictures hold a 160 px Noto emoji in a 200 px square. Phones draw their own emoji differently.
            val half = size * 200 / 160 / 2
            drawBitmap(hand, null, RectF(110f - half, 250f - half, 110f + half, 250f + half), Paint(3))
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
