package com.rehearsecam.app

import com.rehearsecam.contracts.*
import com.rehearsecam.app.CaptureCues.Signal.*
import org.junit.Assert.*
import org.junit.Test

class CaptureCuesTest {
    private val cues = CaptureCues()
    private fun frame(t: Int, sign: Gesture = Gesture.OPEN_PALM, x: Float = .4f,
                      score: Float = .95f, fresh: Boolean = true) =
        FrameObs(t*100_000_000L, 1f, false, null, null, listOf(HandObs(List(21) { Lm(x, .5f - it * .005f) },true,sign,score)),
            null, LumaStats(.5f,null,.5f,null,null,0f,0f), ChromaStats(null,null), 10f, ImuObs(0f,0f,0f,false), null,
            freshHands=fresh)
    private fun watch(frame: FrameObs, stop: VideoStop = VideoStop.PALM) =
        cues.update(SessionState.CAPTURE, null, stop, frame, false)

    @Test fun evenLongPalmsAreIgnoredOnDefaultAndTimedTakes() {
        for (mode in listOf(VideoStop.MANUAL,VideoStop.TIMED)) {
            repeat(50) { assertEquals(NONE,watch(frame(it),mode)) }
            assertEquals(0,cues.palmSeconds)
        }
    }

    @Test fun visibleCountdownCanBeCancelledByLoweringHand() {
        repeat(15) { assertEquals(NONE,watch(frame(it))) }
        assertEquals(2,cues.palmSeconds)
        for (i in 15..25) assertEquals(NONE,watch(frame(i,Gesture.NONE)))
        assertEquals(0,cues.palmSeconds)
        for (i in 26..55) assertEquals(NONE,watch(frame(i)))
        assertEquals(STOP,watch(frame(56)))
        assertEquals(NONE,watch(frame(57)))
    }

    @Test fun trackingGapsMovedHandsAndCachedDetectionsCannotFinishAHold() {
        for (invalid in listOf(frame(30,x=.7f),frame(30,score=.4f),frame(30,Gesture.NONE),frame(95),frame(30,fresh=false))) {
            cues.reset()
            repeat(30) { assertEquals(NONE,watch(frame(it))) }
            assertEquals(NONE,watch(invalid))
        }
        repeat(50) { assertEquals(NONE,watch(frame(96+it*2,fresh=false))) }
        assertEquals(0,cues.palmSeconds)
    }

    @Test fun startsOnlyAfterExplicitArmingAndStableFraming() {
        fun read(t: Int, framed: Boolean, stage: SessionState = SessionState.ARMED) =
            cues.update(stage,VideoStart.FRAMED,VideoStop.MANUAL,frame(t),framed)
        repeat(12) { assertEquals(NONE,read(it,true,SessionState.SETUP)) }
        for (i in 12..24) assertEquals(NONE,read(i,i != 18))
        assertEquals(START,read(26,true))
    }

    @Test fun thumbHoldSurvivesSparseFreshObservations() {
        fun read(t: Int) = cues.update(SessionState.ARMED, VideoStart.THUMB, VideoStop.PALM,
            frame(t, Gesture.THUMB_UP), false)
        assertEquals(NONE, read(0))
        assertEquals(NONE, read(5))
        assertEquals(START, read(10))
    }

    @Test fun slowThumbDetectionShowsFeedbackAndCannotStartFromACachedOrMissingHand() {
        fun read(t: Int, sign: Gesture = Gesture.THUMB_UP, fresh: Boolean = true) =
            cues.update(SessionState.ARMED, VideoStart.THUMB, VideoStop.PALM,
                frame(t, sign, fresh = fresh), false)
        assertEquals(NONE, read(0))
        assertTrue(cues.thumbSeen)
        assertEquals(NONE, read(8, fresh = false))
        for (i in 10..13) assertEquals(NONE, read(i, Gesture.NONE))
        assertFalse(cues.thumbSeen)
        assertEquals(NONE, read(14))
        assertEquals(START, read(24))
        assertFalse(cues.thumbSeen)
    }

    @Test fun realThumbConfidenceTraceStartsOnceAfterAHold() {
        // Scores from the bundled gesture.task on MediaPipe's thumb_up.jpg at 5 Hz.
        val scores = listOf(.744f, .696f, .688f, .688f, .687f, .687f)
        val signals = scores.mapIndexed { index, score ->
            cues.update(SessionState.ARMED, VideoStart.THUMB, VideoStop.PALM,
                frame(index * 2, Gesture.THUMB_UP, score = score), false)
        }
        assertEquals(listOf(NONE, NONE, NONE, NONE, START, NONE), signals)
        cues.reset()
        for (i in 0..10) assertEquals(NONE, cues.update(SessionState.ARMED, VideoStart.THUMB, VideoStop.PALM,
            frame(i * 2, Gesture.THUMB_UP, score = .45f), false))
    }

    @Test fun palmStopSurvivesTheModelsWeakAndMissedReadings() {
        // Scores at 5 Hz from the bundled model on a person holding an open palm across a room, with misses added.
        val scores = listOf(.60f,.54f,.51f,.70f,0f,.56f,.62f,.55f,.56f,0f,0f,.56f,.50f,.54f,.58f,.56f,.55f)
        val signals = scores.mapIndexed { i, s ->
            watch(frame(i * 2, if (s == 0f) Gesture.NONE else Gesture.OPEN_PALM, score = s))
        }
        assertEquals(1, signals.count { it == STOP })
        assertEquals(15, signals.indexOf(STOP))
    }

    @Test fun palmStopWorksWhenThePhoneReadsHandsSlowly() {
        for (t in listOf(0, 25)) assertEquals(NONE, watch(frame(t)))
        assertEquals(STOP, watch(frame(50)))
        cues.reset()
        for (t in listOf(0, 25)) assertEquals(NONE, watch(frame(t)))
        for (t in listOf(50, 75)) assertEquals(NONE, watch(frame(t, Gesture.NONE)))
        assertEquals(0, cues.palmSeconds)
        assertEquals(NONE, watch(frame(100)))
    }

    @Test fun movingOrFlickeringPalmsKeepFilming() {
        repeat(60) { assertEquals(NONE, watch(frame(it, x = .5f + .3f * kotlin.math.sin(it * .5f)))) }
        cues.reset()
        repeat(60) { assertEquals(NONE, watch(frame(it, if (it % 3 == 0) Gesture.OPEN_PALM else Gesture.NONE))) }
    }

    @Test fun selectedThumbStartsFromThePreviewWithoutArming() {
        fun read(t: Int) = cues.update(SessionState.SETUP, VideoStart.THUMB, VideoStop.PALM, frame(t, Gesture.THUMB_UP), false)
        for (i in 0..6) assertEquals(NONE, read(i))
        assertEquals(START, read(7))
    }

    @Test fun thumbMustMatchTheSelectedStart() {
        fun read(t: Int, waiting: VideoStart?) =
            cues.update(SessionState.ARMED,waiting,VideoStop.MANUAL,frame(t,Gesture.THUMB_UP),false)
        repeat(15) { assertEquals(NONE,read(it,null)) }
        for (i in 15..21) assertEquals(NONE,read(i,VideoStart.THUMB))
        assertEquals(START,read(22,VideoStart.THUMB))
    }
}
