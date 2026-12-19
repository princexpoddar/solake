package com.rehearsecam.app

import com.rehearsecam.contracts.*
import kotlin.math.hypot

/**
 * Turns a held sign or steady framing into a start or stop. The hand model misreads some frames of even a perfectly
 * still hand, so a hold needs the sign in most readings, not all of them. Phones also read slowly while recording, so a
 * hold is lost when readings stop showing the sign, not when the next reading is late. Only a new sighting can complete a hold:
 * no timer finishes one after the hand is lost, and a hand that moves away starts over.
 */
internal class CaptureCues {
    enum class Signal { NONE, START, STOP }
    private enum class Watch(val holdNs: Long, val lapseNs: Long, val sightings: Int) {
        FRAME(700_000_000L, 400_000_000L, 2),
        THUMB(700_000_000L, 1_200_000_000L, 2),
        PALM(3_000_000_000L, 1_000_000_000L, 3)
    }

    private var watch: Watch? = null
    private var place: Lm? = null
    private var since = 0L
    private var last = 0L
    private var lastRead = 0L
    private var missed = 0
    private var seen = 0
    private var read = 0
    private var fired = false
    val thumbSeen get() = watch == Watch.THUMB && !fired
    var palmSeconds = 0
        private set

    fun reset() {
        watch = null
        place = null
        seen = 0
        read = 0
        missed = 0
        fired = false
        palmSeconds = 0
    }

    fun update(stage: SessionState, waiting: VideoStart?, stop: VideoStop, frame: FrameObs, framed: Boolean): Signal {
        val mode = when {
            stage == SessionState.ARMED && waiting == VideoStart.FRAMED -> Watch.FRAME
            stage in listOf(SessionState.SETUP, SessionState.ARMED) && waiting == VideoStart.THUMB -> Watch.THUMB
            stage == SessionState.CAPTURE && stop == VideoStop.PALM -> Watch.PALM
            else -> { reset(); return Signal.NONE }
        }
        val now = frame.tNanos
        if (watch != mode || (if (mode == Watch.FRAME) now - last !in 0..mode.lapseNs else now - lastRead !in 0..LONGEST_GAP_NS)) reset()
        if (mode == Watch.FRAME) {
            if (!framed) { reset(); return Signal.NONE }
        } else {
            if (!frame.freshHands) return Signal.NONE
            read++
            lastRead = now
            val target = if (mode == Watch.PALM) Gesture.OPEN_PALM else Gesture.THUMB_UP
            val signs = frame.hands.filter { it.gesture == target && it.gestureScore >= MIN_SCORE }
            if (signs.isEmpty()) {
                if (++missed >= 2 && now - last >= mode.lapseNs) reset()
                return Signal.NONE
            }
            missed = 0
            val hand = signs.minBy { distance(it, place) }
            // A dancer's open hands travel. Someone asking the camera to stop holds one hand still.
            if (distance(hand, place) > reach(hand)) { reset(); read = 1 }
            if (place == null) place = hand.landmarks.getOrNull(PALM_CENTRE)
        }
        if (fired) { last = now; return Signal.NONE }
        if (watch == null) {
            watch = mode
            since = now
            read = 1
        }
        seen++
        last = now
        val elapsed = now - since
        if (mode == Watch.PALM && elapsed >= 500_000_000L) palmSeconds = (3 - (elapsed / 1_000_000_000L).toInt()).coerceAtLeast(1)
        if (elapsed < mode.holdNs || seen < mode.sightings || seen < read * MIN_SHARE) return Signal.NONE
        fired = true
        palmSeconds = 0
        return if (mode == Watch.PALM) Signal.STOP else Signal.START
    }

    private fun distance(hand: HandObs, from: Lm?): Float {
        val at = hand.landmarks.getOrNull(PALM_CENTRE)
        return if (at == null || from == null) 0f else hypot(at.x - from.x, at.y - from.y)
    }

    /** How far a held hand may drift: about two palm lengths, so a swaying arm still counts as held. */
    private fun reach(hand: HandObs): Float = if (hand.landmarks.size <= PALM_CENTRE) 0f else
        (2f * hypot(hand.landmarks[0].x - hand.landmarks[PALM_CENTRE].x, hand.landmarks[0].y - hand.landmarks[PALM_CENTRE].y))
            .coerceAtLeast(.05f)

    private companion object {
        /** The bundled model scores clear, correctly read signs between .5 and .8, lower as the hand gets further away. */
        const val MIN_SCORE = .5f
        const val MIN_SHARE = .6f
        const val LONGEST_GAP_NS = 6_000_000_000L
        const val PALM_CENTRE = 9
    }
}
