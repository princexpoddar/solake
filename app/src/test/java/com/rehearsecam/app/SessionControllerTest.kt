package com.rehearsecam.app

import com.rehearsecam.contracts.SessionState.*
import com.rehearsecam.contracts.*
import org.junit.Assert.*
import org.junit.Test

class SessionControllerTest {
    private val device = DeviceProfile(1f, 3f, 4f, 5f, 640, .3f, -3, 3, emptySet(), false)
    private fun frame(i: Int) = FrameObs(i*100_000_000L, 1f, false, listOf(Lm(.5f,.5f)), null, emptyList(),
        null, LumaStats(.5f,null,.5f,null,null,0f,0f), ChromaStats(null,null), 10f, ImuObs(0f,0f,0f,false), null)
    private fun advance(session: SessionController) {
        if (session.state == REHEARSAL && session.plan != null) (0..30).forEach { session.observe(frame(it)) }
        session.advance()
    }
    @Test fun explicitCaptureChoicesSurviveArmingAndCancel() {
        val session = SessionController(FakeEngine())
        session.openCamera()
        session.configure(device)
        val selected = session.spec.copy(videoStart = VideoStart.THUMB, afterThumbSeconds = 3,
            videoStop = VideoStop.PALM)
        session.changeSpec(selected)
        assertEquals(SETUP, session.state)
        assertEquals(selected, session.spec)
        assertTrue(session.armDirect())
        session.changeSpec(selected.copy(videoStart = VideoStart.TIMER))
        assertEquals(selected, session.spec)
        session.disarm()
        assertEquals(selected, session.spec)
        session.changeSpec(selected.copy(videoStart = VideoStart.TIMER, delaySeconds = 5,
            videoStop = VideoStop.TIMED, stopAfterSeconds = 30))
        assertEquals(VideoStart.TIMER, session.spec.videoStart)
        assertEquals(5, session.spec.delaySeconds)
        assertEquals(30, session.spec.stopAfterSeconds)
    }

    @Test fun editingTheNextShotKeepsThePreviousTakesExportFraming() {
        val session = SessionController(FakeEngine())
        session.openCamera()
        session.configure(device)
        val original = session.spec
        assertTrue(session.armDirect())
        session.startTake(true)
        session.observe(frame(1))
        session.advance()
        session.advance()
        session.changeSpec(original.copy(subject = Subject.OBJECT))
        assertEquals(original, session.reviewedSpec)
        assertTrue(session.spec.tracksObject)
    }

    @Test fun restartingFromSettingsKeepsTheBoundCameraAnalysing() {
        val session = SessionController(FakeEngine())
        session.openCamera()
        session.configure(device)
        session.observe(frame(1))
        session.restartCamera(device)
        assertEquals(SETUP, session.state)
        assertNull(session.latest)
        session.observe(frame(2))
        assertEquals(frame(2), session.latest)
    }

    @Test fun realEngineArmsAfterARepeatableCentredRehearsal() {
        val session = SessionController(com.rehearsecam.engine.DefaultEngine())
        session.openCamera()
        session.configure(device)
        session.advance()
        val pose = List(33) { i -> Lm(.45f + (i % 2)*.1f, .32f + i*.011f) }
        repeat(2) { rehearsal ->
            (0..30).forEach { i -> session.observe(frame(rehearsal*31 + i).copy(pose=pose)) }
            session.advance()
        }
        assertEquals(ARMED, session.state)
    }

    @Test fun verificationRejectsOnePoseAndTrackingGaps() {
        assertFalse(hasVerificationWindow(listOf(frame(0))))
        assertFalse(hasVerificationWindow((0..30).filterNot { it in 10..20 }.map(::frame)))
        assertTrue(hasVerificationWindow((0..30).map(::frame)))
    }

    @Test fun limitedCameraKeepsAnUnsupervisedTakeReviewable() {
        val session = SessionController(FakeEngine())
        session.configure(device)
        repeat(5) { advance(session) }
        assertEquals(ARMED, session.state)
        session.startTake(false)
        session.advance()
        val report = requireNotNull(session.report)
        assertEquals("UNSUPERVISED_CAMERA", report.issues.single().code)
        assertNull(report.presetPassed)
    }

    @Test fun recordAnywayAfterRepeatedFailedChecks() {
        val engine = FakeEngine().apply { verifies = false }
        val session = SessionController(engine)
        session.configure(device)
        repeat(5) { advance(session) }
        assertEquals(REHEARSAL, session.state)
        assertEquals(1, session.failedChecks)
        assertFalse(session.canRecordAnyway)
        assertFalse(session.recordAnyway())
        advance(session)
        assertEquals(REHEARSAL, session.state)
        assertTrue(session.canRecordAnyway)
        assertTrue(session.recordAnyway())
        assertEquals(ARMED, session.state)
        session.startTake(true)
        assertEquals(CAPTURE, session.state)
        session.advance()
        assertEquals("UNVERIFIED_FRAMING", requireNotNull(session.report).issues.first().code)
        session.advance()
        assertEquals(SETUP, session.state)
        assertEquals(0, session.failedChecks)
        engine.verifies = true
        repeat(3) { advance(session) }
        assertEquals(ARMED, session.state)
        session.startTake(true)
        session.advance()
        assertTrue(requireNotNull(session.report).issues.none { it.code == "UNVERIFIED_FRAMING" })
    }

    @Test fun fullSessionAndSecondTake() {
        val session = SessionController(FakeEngine())
        session.configure(device)
        for (expected in listOf(PREFLIGHT, SETUP, REHEARSAL, REHEARSAL, ARMED, CAPTURE, REVIEW, SETUP, REHEARSAL, REHEARSAL, ARMED, CAPTURE, REVIEW)) {
            advance(session)
            assertEquals(expected, session.state)
        }
        assertNotNull(session.report)
        session.finish()
        assertEquals(IDLE, session.state)
        assertNull(session.report)
    }
}
