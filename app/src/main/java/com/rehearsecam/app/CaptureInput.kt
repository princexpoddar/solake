package com.rehearsecam.app

import androidx.compose.runtime.*
import androidx.compose.ui.platform.LocalContext
import com.rehearsecam.contracts.*
import com.rehearsecam.contracts.SessionState.*
import com.rehearsecam.voice.OnDeviceInput
import com.rehearsecam.voice.VoiceState
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch
import java.util.Locale

internal fun cameraAction(controls: CameraControls, scope: CoroutineScope, run: suspend () -> Unit) {
    if (controls.busy || !controls.ready) return
    controls.busy = true
    scope.launch {
        try { run() } catch (e: CancellationException) { throw e }
        catch (e: Exception) { controls.message = e.message ?: "Command failed" }
        finally { controls.busy = false }
    }
}

internal fun dispatch(command: Command, session: SessionController, controls: CameraControls, scope: CoroutineScope) {
    if (controls.busy || session.exportingVersion != null) return
    if (command == Command.Again && session.state == REVIEW) { session.advance(); return }
    val device = controls.camera ?: return
    when (command) {
        Command.Start -> if (session.spec.isPhoto) {
            val shoot = { dispatch(Command.Photos(session.spec.count),session,controls,scope) }
            if (session.state == ARMED) shoot()
            else if (session.state == SETUP) {
                when (session.spec.trigger) {
                    Trigger.MANUAL -> shoot()
                    Trigger.TIMER -> controls.photoTimer(session.spec.delaySeconds, shoot)
                    Trigger.WHEN_READY -> session.armDirect()
                }
            }
        } else if (session.state == ARMED && controls.waiting != null) controls.start(session)
        else controls.beginVideo(session)
        Command.Stop -> if (session.state == CAPTURE) controls.stop()
            else if (session.state == ARMED) controls.cancelStart(session)
        Command.Again -> if (session.state == REVIEW) session.advance()
        Command.Rehearse -> if (session.state == SETUP && !session.spec.isPhoto && !session.spec.tracksObject) session.advance()
        Command.Check -> if (session.state == REHEARSAL) session.advance()
        Command.Closer, Command.Wider -> if (session.state != CAPTURE) cameraAction(controls,scope) {
            device.execute(CameraCommand.SetZoom(device.zoom * if (command == Command.Closer) 1.15f else 1f/1.15f))
            session.changeSpec(session.spec.copy(lockZoom=true))
        }
        is Command.Photos -> if (session.state in listOf(SETUP,REHEARSAL,ARMED)) cameraAction(controls,scope) {
            if (session.spec.isPhoto) session.disarm()
            val count = session.capturePhotos(device, command.n.coerceIn(1,8))
            controls.message = (if (count == 1) "Photo saved" else "Saved $count photos") +
                if (session.orientationCuts.isNotEmpty()) ", plus vertical and horizontal" else ""
        }
    }
}

@Composable
internal fun InputPanel(controls: CameraControls, language: Lang, stage: SessionState, submit: (String) -> Unit, heard: (String) -> Unit) {
    val context = LocalContext.current
    val latest by rememberUpdatedState(submit)
    val latestHeard by rememberUpdatedState(heard)
    var voiceState by remember { mutableStateOf(VoiceState.IDLE) }
    val input = remember(context) { OnDeviceInput(context, { text, held -> if (held) latest(text) else latestHeard(text) },
        { controls.message = it }, {
            voiceState = it
            controls.voiceReady = it == VoiceState.LISTENING
            if (it == VoiceState.FAILED || it == VoiceState.IDLE) controls.listening = false
            controls.preparingVoice = it == VoiceState.PREPARING
        }, { buffer, count -> controls.voiceMeter?.accept(buffer, count) }) }
    val activity = context as? MainActivity
    val locale = if (language == Lang.HI) Locale.forLanguageTag("hi-IN") else Locale.ENGLISH
    DisposableEffect(input) { onDispose { input.close() } }
    val preferences = remember(context) { context.getSharedPreferences("camera-guidance", android.content.Context.MODE_PRIVATE) }
    LaunchedEffect(preferences) { controls.handsFreeOn = preferences.getBoolean("hands-free", true) }
    val handsFree = controls.handsFreeOn
    val resumed = androidx.lifecycle.compose.LocalLifecycleOwner.current.lifecycle.currentStateFlow.collectAsState().value
    var permissionResult by remember { mutableIntStateOf(0) }
    val requestMic = androidx.activity.compose.rememberLauncherForActivityResult(
        androidx.activity.result.contract.ActivityResultContracts.RequestPermission()) { permissionResult++ }
    val micGranted = remember(resumed, permissionResult, controls.ready) {
        androidx.core.content.ContextCompat.checkSelfPermission(context, android.Manifest.permission.RECORD_AUDIO) ==
        android.content.pm.PackageManager.PERMISSION_GRANTED
    }
    val canListen = micGranted && resumed == androidx.lifecycle.Lifecycle.State.RESUMED &&
        !(stage == ARMED && controls.busy) &&
        stage in listOf(PREFLIGHT, SETUP, REHEARSAL, ARMED, CAPTURE, REVIEW)
    DisposableEffect(input, activity, canListen, stage, language) {
        activity?.talkKey = when {
            stage == CAPTURE -> { down -> if (down && !controls.busy) controls.stop() }
            canListen -> { down ->
                controls.listening = down
                if (down) input.start(locale) else input.release()
            }
            else -> null
        }
        onDispose { activity?.talkKey = null; controls.listening = false; input.pause() }
    }
    val active = handsFree && canListen
    val device = controls.camera
    DisposableEffect(input, active, language, stage, device) {
        val stream = if (active && stage == CAPTURE && device != null) com.rehearsecam.voice.RecordingSpeech() else null
        device?.recordingAudio = stream?.let { it::accept }
        input.handsFree(if (active && (stage != CAPTURE || stream != null)) locale else null, stream)
        onDispose { device?.recordingAudio = null }
    }
    DisposableEffect(controls, voiceState) {
        controls.handsFree = voiceState == VoiceState.PREPARING || voiceState == VoiceState.LISTENING
        onDispose { controls.handsFree = false }
    }
    SideEffect { controls.micGranted = micGranted }
    DisposableEffect(requestMic) {
        controls.requestMic = { requestMic.launch(android.Manifest.permission.RECORD_AUDIO) }
        onDispose { controls.requestMic = null }
    }
}
