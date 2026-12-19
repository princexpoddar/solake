package com.rehearsecam.perception

import com.rehearsecam.contracts.*
import org.junit.Assert.*
import org.junit.Test

class HandShapeTest {
    /** A hand at (.5, .5). [tip] places each fingertip, with the joints spaced evenly towards it. */
    private fun hand(thumb: Pair<Float, Float>, tip: (Int, Float) -> Pair<Float, Float>): List<Lm> {
        val points = MutableList(21) { Lm(.5f, .6f) }
        fun line(first: Int, count: Int, from: Pair<Float, Float>, to: Pair<Float, Float>) = repeat(count) {
            val k = it / (count - 1f)
            points[first + it] = Lm(from.first + (to.first - from.first) * k, from.second + (to.second - from.second) * k)
        }
        line(1, 4, .47f to .57f, thumb)
        for (f in 0..3) { val x = .46f + f * .027f; line(5 + f * 4, 4, x to .5f, tip(f, x)) }
        return points
    }
    private val palm = hand(.40f to .48f) { f, x -> x + (f - 1.5f) * .01f to .40f }
    private val thumb = hand(.46f to .40f) { _, x -> x to .56f }

    @Test fun clearShapesAreRecognised() {
        assertEquals(Gesture.OPEN_PALM, handShape(palm, 1f))
        assertEquals(Gesture.THUMB_UP, handShape(thumb, 1f))
    }

    @Test fun upsideDownFistsAndPartialHandsAreNotSigns() {
        assertEquals(Gesture.NONE, handShape(palm.map { it.copy(y = 1 - it.y) }, 1f))
        assertEquals(Gesture.NONE, handShape(thumb.map { it.copy(y = 1 - it.y) }, 1f))
        assertEquals(Gesture.NONE, handShape(hand(.48f to .52f) { _, x -> x to .56f }, 1f))
        assertEquals(Gesture.NONE, handShape(palm.take(12), 1f))
    }

    @Test fun onlyRaisedHandsAreReadCloseUp() {
        fun pose(wristY: Float) = MutableList(33) { Lm(.5f, .5f) }.apply {
            this[11] = Lm(.55f, .3f); this[12] = Lm(.45f, .3f); this[23] = Lm(.54f, .55f); this[24] = Lm(.46f, .55f)
            this[13] = Lm(.58f, .42f); this[15] = Lm(.58f, .54f); this[19] = Lm(.58f, .57f)
            this[14] = Lm(.40f, .42f); this[16] = Lm(.38f, wristY); this[20] = Lm(.38f, wristY - .02f)
        }
        val raised = raisedHands(pose(.3f), 360, 640)
        assertEquals(1, raised.size)
        assertTrue(raised[0].run { .38f in x0..x1 && .28f in y0..y1 && x1 - x0 < .7f })
        assertTrue(raisedHands(pose(.54f), 360, 640).isEmpty())
        assertTrue(raisedHands(emptyList(), 360, 640).isEmpty())
    }
}
