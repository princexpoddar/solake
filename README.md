<div align="center">

<img src="docs/screenshots/00-icon-light.png" width="72" alt="" />

# Solake

**An offline Android camera for people who film themselves.**

iQOO Builders Cup · India Edition · **Productivity** · Round 2

[Project write-up](docs/Solake-Writeup.pdf) · [Pitch PDF](docs/Solake-Pitch.pdf) · [Download PowerPoint](https://princexpoddar.github.io/solake/Solake-Pitch.pptx?v=round2) · [Latest APK release](https://github.com/princexpoddar/solake/releases/latest)

</div>

[![Play the Solake demo with English captions, 1 minute 56 seconds](docs/screenshots/pitch-poster.jpg)](https://princexpoddar.github.io/solake/demo_vid.html)

[**Watch the demo · 1:56**](https://princexpoddar.github.io/solake/demo_vid.html) · [**Meet the team · 1:40**](https://princexpoddar.github.io/solake/team_vid.html) · [Try Solake in your browser](https://princexpoddar.github.io/solake/#playground)

[Download demo](https://princexpoddar.github.io/solake/solake-demo.mp4?v=hampi) · [Download team video](https://princexpoddar.github.io/solake/team_vid.mp4?v=3) · [Demo credits](docs/film-credits.txt) · [Team video credits](docs/team-credits.txt)

## Will the jump fit?

You prop up your phone to film an audition. You can see your feet and the space above your head. Halfway through the routine, your hands clear the top of the frame. You find out three minutes later, on playback.

Solake checks the **widest move** while there’s still time to change the shot. It adjusts zoom, tells you where to stand, and checks the move again before you record.

![Synthetic jump at rest, at the peak with hands above the frame, and at the same instant after rehearsal](docs/screenshots/jump-replay.png)

*Synthetic jump replay. The original shot lost the hands in 32 of 120 frames. With the rehearsal plan, they stayed in view for all 120.* [See the test results](#what-we-tested)

## Try it on a phone

1. Open the camera and choose **Photo** or **Video**. Wait for the preview to be ready.
2. Open **Capture controls** to choose how to start and stop a video, or how to trigger a photo. Choose framing and look under **Settings → Shot**.
3. For a tabletop photo, select **Photo → Tabletop**, tap **Select product**, and mark the item. Choose a timer or **When steady** under **Capture controls**.
4. For a moving shot, **Rehearse** checks your widest move before recording. You can also record immediately. Use **Guidance** to choose visual, spoken or quiet directions before filming. During recording, directions stay on screen and voice commands stay available.
5. Review clips in **Moments to check**. Photos appear in **Photo studio**. **Touch up** applies the light and colour changes Solake suggests for that photo, and **Adjust** opens sliders for brightness, contrast, highlights, shadows, white and black point, warmth, tint, saturation and sharpness. Edits save as a copy alongside the original.

### Make several cuts from one take

- Open **Studio tools** and turn on **Preview both formats**. Hold the phone the way you want the original to look. **Check my widest move** gives you five seconds to see whether the tracked subject fits both crops.
- Choose a reference photo or video to overlay its composition. Video guides loop up to eight frames from the first 12 seconds. Match a person by position and size, or mark the same object in both shots. **Match reference zoom** adjusts the lens once.
- After recording, **Make creator pack** saves a landscape version, a vertical version, a short promo and a cover. Crops fill the screen and follow you. When your whole body cannot fit, the crop keeps your head in view. Pick a **Filter** first to apply it to every version.
- **Footwork close-up** follows visible feet. **Studio edit** switches between a face, moving hands and a marked table detail. In Tabletop video mode, use **Mark ingredient or dish** before recording. Both edits return to the wide view where tracking drops.

<details open>
<summary><strong>See the Android screens</strong></summary>

![Solake warning that an arm is leaving the frame, the same shot fixed, recording, and the take review](docs/screenshots/app-screens.jpg)

From left: a framing warning, the shot once it’s fixed, recording, and the take review. Recorded on an Android emulator with stock photos as the camera input.

</details>

### What changes with the mode?

| Mode | What Solake checks |
|---|---|
| Scene | The place itself, with no coaching for a person. |
| Full body | Head to feet through the move. The competition preset checks a continuous landscape take. For photos, mark a landmark to keep it visible beside you. |
| Portrait | Face, shoulders and microphone levels. Paste a script into the teleprompter. |
| Sign | Face, hands and upper body, with extra room for signing, and visual cues instead of speech. |
| Tabletop | Working hands above the counter for video. For photos, mark an item to track its position and focus, then compare a burst by detail and exposure. |

Selecting capture controls saves your choices. Tap the shutter to record or arm the selected trigger.

- **Start** by tapping, after a countdown, once the subject stays in frame, or with a held thumbs-up. Arm framing from the preview. A selected thumbs-up works as soon as Capture controls closes, and you can still tap to record.
- For a delayed gesture start, select **Thumbs-up**, **3s after gesture**, and **Hold palm** in Capture controls. Tap **Done**, then hold up a thumbs-up until the countdown begins.
- **Stop** by tapping, pressing a volume button or saying “stop recording” with hands-free voice enabled. A timed stop counts recorded video, excluding the start delay. Palm stop is off by default. If enabled, hold one open palm still for three seconds. Lower it during the countdown to keep filming. Solake reads raised hands close up, so both signs work from where your full body fits the frame.
- With **Preview both formats** enabled for video, Review saves the landscape and vertical files automatically. Open the studio beside the shutter to play recent exports.

English and Hindi speech recognition runs locally on Android 10 and newer using bundled Vosk models. Grant microphone access and wait for “Listening for commands” on first use. Use the capture controls for timing and gestures.

## How Solake plans the shot

**Measure the movement.** CameraX supplies frames to MediaPipe. The [planner](engine/rehearsal/src/main/kotlin/com/rehearsecam/rehearsal) tracks 33 pose landmarks. If a wrist disappears near the edge, it can estimate the missing reach from the shoulder, elbow and forearm length.

**Fit and verify.** The planner uses the 1st and 99th percentiles of the movement bounds and adds 5 cm of padding. It fits those bounds inside the [profile margins](engine/THRESHOLDS.md). If the widest zoom still clips the move, it estimates how far to step back. A fresh rehearsal checks the adjustment.

**Watch and review.** The [Kotlin engine](engine/api) combines pose, light, motion and sound observations. [Review](engine/review) links issues to timestamps. [Media3](export) uses the recorded positions to reframe a copy in 16:9 or 9:16. If the camera cannot analyse during video, Solake flags that limitation and falls back to a centre crop.

The [app](app/src/main/AndroidManifest.xml) requests no internet permission. Camera guidance runs locally. The optional [Gemma director](director) produces take-review summaries through LiteRT-LM. Capture controls and the offline command grammar drive camera actions.

## What we tested

Four scripted movements deliberately stress the frame edges. The simulator repeats each movement with a different noise seed and assumes the performer follows the plan. A take passes here only if **every required landmark stays inside every frame**. The percentage averages the four individual in-frame rates.

| Framing method | Takes passing | Mean frames in view | Median subject height |
|---|---:|---:|---:|
| Original camera placement | 0/4 | 61.0% | 78.6% |
| Plan from the first 8 frames | 3/4 | 90.4% | 79.9% |
| Rehearsal without missing-limb estimates | 3/4 | 94.6% | 82.4% |
| Rehearsal using the outermost points | 4/4 | 100% | 79.1% |
| **Solake with verification** | **4/4** | **100%** | **79.4%** |

The first eight frames missed the side step. The planner without limb estimates missed the jump. Both versions that estimated missing limbs from a full rehearsal passed these four simulations. [See the benchmark](engine/harness/src/main/kotlin/com/rehearsecam/harness/eval/Ablation.kt).

**Android export test.** A 29.2-second dance clip produced four Creator Pack files and a separate footwork close-up. Review flagged both feet outside the landscape crop from 00:04 to 00:09. Tapping the warning takes the dancer straight to that interval.

## Proposed pilot and pricing

A dance school can share the full lesson with students and post a Reel from the same recording. We plan to measure retakes, editing minutes per class and willingness to pay across 40 sessions.

Photos, video and basic framing would stay free. A monthly Pro plan would include Creator Packs, footwork close-ups and Studio edits. Processing on the phone avoids cloud rendering costs per video.

## Build and run

Use JDK 17, Android SDK 35 and an Android 10+ device with USB debugging. The first build downloads the [MediaPipe and YAMNet assets](perception/build.gradle.kts) and checks their hashes.

```powershell
git clone https://github.com/princexpoddar/solake.git
cd solake
.\gradlew.bat :app:installDebug
```

On macOS or Linux, use `./gradlew :app:installDebug`. Grant camera access and enable the microphone for audio. To omit the optional language runtime, add `-PdirectorLlm=false`. The [offline kit guide](app/kit/README.md) covers installation, Gemma 4 E2B weights and profiling.

<details>
<summary><strong>Reproduce the results and run tests</strong></summary>

```powershell
.\gradlew.bat :engine:harness:run --args="ablate"
.\gradlew.bat :contracts:test :engine:api:test :engine:compose:test :engine:core:test :engine:framing:test :engine:grammar:test :engine:harness:test :engine:reframe:test :engine:rehearsal:test :engine:review:test testDebugUnitTest
```

The JVM and Android debug unit suites cover camera, speech and framing behavior, including Compose screenshots. The [harness](engine/harness) provides 19 scripted scenarios. For a connected phone or emulator, use `.\gradlew.bat :app:connectedDebugAndroidTest`. The [capture test](app/src/androidTest/java/com/rehearsecam/app/DeviceCaptureTest.kt) rehearses with the live camera, records through the skip path in an empty scene, then verifies playback and exports. A separate regression test repeats a centred pose through the framing engine and verifies that recording arms. The [studio media test](app/src/androidTest/java/com/rehearsecam/app/StudioMediaTest.kt) checks reference loading, covers and video crops. To run its footwork and studio-edit case, place a short, full-body dance clip at `Android/data/com.rehearsecam.app/files/solake-studio-source.mp4` on the test device.

</details>

<details>
<summary><strong>Code map and model credits</strong></summary>

| Code | Responsibility |
|---|---|
| [app](app) · [camera](camera) | Jetpack Compose, Hilt, CameraX and device capabilities |
| [perception](perception) · [voice](voice) | MediaPipe Tasks, YAMNet, motion sensors, gesture holds and offline speech recognition with Vosk |
| [contracts](contracts) · [engine](engine) | Observations and decisions, geometry, framing, rehearsal, photo selection, grammar, review and crop paths |
| [director](director) | Optional Google Gemma 4 E2B via LiteRT-LM for take-review summaries |
| [data](data) · [export](export) | Local session archive, take logs and Media3 video export |

The [model list](perception/build.gradle.kts) pins Google’s MediaPipe vision models and YAMNet. The [optional Gemma weights](app/kit/README.md) have separate terms.

</details>

**Prabal Poddar** built the framing engine, review, replay tools and interface redesign. **Mithul Nama** built the Android camera, perception, voice and export. [MIT licence](LICENSE)
