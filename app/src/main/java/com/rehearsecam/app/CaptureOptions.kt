package com.rehearsecam.app

import androidx.compose.foundation.layout.*
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.rehearsecam.app.ui.Caption
import com.rehearsecam.app.ui.Tokens
import com.rehearsecam.contracts.*

@Composable
internal fun CaptureOptions(session: SessionController, thumbAvailable: Boolean, palmAvailable: Boolean) {
    val shot = session.spec
    if (shot.isPhoto) {
        CaptureChoices("When to take photos", Trigger.entries, shot.trigger, {
            when (it) {
                Trigger.MANUAL -> "On tap"
                Trigger.TIMER -> "After countdown"
                Trigger.WHEN_READY -> "When steady"
            }
        }) { session.changeSpec(shot.copy(trigger = it)) }
        if (shot.trigger == Trigger.TIMER) CaptureChoices("Countdown", delays(shot.delaySeconds), shot.delaySeconds,
            { "Start in ${it}s" }) { session.changeSpec(shot.copy(delaySeconds = it)) }
        CaptureChoices("Photos per shot", (1..8).toList(), shot.count, { it.toString() }) {
            session.changeSpec(shot.copy(count = it))
        }
        if (shot.trigger == Trigger.WHEN_READY) Caption("Tap the shutter to arm. Solake takes photos when framing is steady.")
    } else {
        CaptureChoices("When to start", VideoStart.entries, shot.videoStart, {
            when (it) {
                VideoStart.MANUAL -> "On tap"
                VideoStart.TIMER -> "After countdown"
                VideoStart.FRAMED -> "When framed"
                VideoStart.THUMB -> "Thumbs-up"
            }
        }, enabled = { it != VideoStart.THUMB || thumbAvailable }) { session.changeSpec(shot.copy(videoStart = it)) }
        if (!thumbAvailable) Caption("Hand detection is paused. Let the phone cool down or use the shutter.")
        when (shot.videoStart) {
            VideoStart.TIMER -> CaptureChoices("Countdown", delays(shot.delaySeconds), shot.delaySeconds,
                { "Start in ${it}s" }) { session.changeSpec(shot.copy(delaySeconds = it)) }
            VideoStart.THUMB -> {
                CaptureChoices("After thumbs-up", (delays(shot.afterThumbSeconds) + 0).distinct().sorted(),
                    shot.afterThumbSeconds, { if (it == 0) "Immediately" else "${it}s after gesture" }) {
                    session.changeSpec(shot.copy(afterThumbSeconds = it))
                }
                Caption("Tap Wait for thumbs-up to arm. Show a clear thumbs-up and hold until Solake detects it.")
            }
            VideoStart.FRAMED -> Caption("Tap Wait for framing to arm. Recording starts after the subject stays in frame.")
            VideoStart.MANUAL -> Unit
        }
        CaptureChoices("When to stop", VideoStop.entries, shot.videoStop, {
            when (it) {
                VideoStop.MANUAL -> "Stop manually"
                VideoStop.TIMED -> "After duration"
                VideoStop.PALM -> "Hold palm"
            }
        }, enabled = { it != VideoStop.PALM || palmAvailable }) {
            session.changeSpec(shot.copy(videoStop = it,
                stopAfterSeconds = if (it == VideoStop.TIMED) shot.stopAfterSeconds ?: 30 else null))
        }
        if (shot.videoStop == VideoStop.TIMED) {
            val duration = shot.stopAfterSeconds ?: 30
            CaptureChoices("Recording duration", (listOf(3, 5, 15, 30, 60, 120, 300) + duration).distinct().sorted(),
                duration, { "Record ${if (it < 60 || it % 60 != 0) "${it}s" else "${it / 60}m"}" }) {
                session.changeSpec(shot.copy(stopAfterSeconds = it))
            }
        }
        if (!palmAvailable) Caption("Palm stop is unavailable on this camera configuration. Use the stop button or voice.")
        else if (shot.videoStop == VideoStop.PALM) Caption("Hold an open palm for 3 seconds. Lower it to cancel.")
        Caption("Tap stop at any time. With hands-free voice enabled, say “stop recording”.")
    }
}

private fun delays(selected: Int) = (listOf(3, 5, 10) + listOfNotNull(selected.takeIf { it > 0 }))
    .distinct().sorted()

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun <T> CaptureChoices(
    title: String, options: List<T>, selected: T, label: (T) -> String,
    enabled: (T) -> Boolean = { true }, choose: (T) -> Unit
) {
    Text(title, style = MaterialTheme.typography.titleSmall, color = Tokens.fg)
    FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalArrangement = Arrangement.spacedBy(2.dp)) {
        options.forEach { option ->
            FilterChip(selected = option == selected, onClick = { choose(option) },
                enabled = enabled(option), label = { Text(label(option)) })
        }
    }
}
