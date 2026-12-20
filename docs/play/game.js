(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const set = (id, t) => {
    const el = $(id);
    if (el.textContent !== t) el.textContent = t;
  };
  const show = (id, v) => {
    $(id).hidden = !v;
  };
  const svg = (id, v) => {
    $(id).style.display = v ? "" : "none";
    $(id).removeAttribute("visibility");
  };
  const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const tabs = [...document.querySelectorAll("[data-mode]")];
  let mode,
    x,
    depth,
    drag,
    legTimer,
    elapsed = 0,
    playing = false,
    raf,
    startTime;
  const scene = $("stage");
  const slider = ["position", "depth"];
  const shape = (d) => ({ height: 600 - 3.85 * d, feet: 578 - 0.93 * d });
  function pose(el, px, d) {
    const { feet, height } = shape(d);
    $(el).setAttribute(
      "transform",
      "translate(" + px + " " + (feet - height) + ") scale(" + height / 300 + ")",
    );
  }
  function legs(k) {
    $("legL").setAttribute("transform", "rotate(" + k + " -15 150)");
    $("legR").setAttribute("transform", "rotate(" + -k + " 15 150)");
  }
  function position(nx, nd, animate = false) {
    const old = x;
    x = clamp(Math.round(nx), 0, 1080);
    depth = clamp(Math.round(nd), 0, 100);
    $("position").value = x;
    $("depth").value = depth;
    $("position").setAttribute("aria-valuetext", Math.round(x / 10.8) + "% from the left");
    $("depth").setAttribute("aria-valuetext", depth + "% towards the background");
    pose("person", x, depth);
    scene.classList.toggle("label-right", mode !== "reel" && x < 410);
    clearTimeout(legTimer);
    if (animate && !reduced.matches && x !== old) {
      legs(Math.sin(x / 18) * 7);
      legTimer = setTimeout(() => legs(0), 120);
    } else legs(0);
  }
  // Use the traveller's illustrated bounds, including the width of the backpack.
  function framing(px, d) {
    const { feet, height } = shape(d);
    const radius = height / 6;
    const edge = px - radius < 0 ? "left" : px + radius > 1080 ? "right" : "";
    const high = feet - height < 0;
    const blocked = Math.min(px + radius, 602) - Math.max(px - radius, 478) > 124 * 0.3;
    return { edge, high, blocked, radius };
  }
  function canMove(allowed) {
    slider.forEach((s) => ($(s).disabled = !allowed));
    scene.classList.toggle("frozen", !allowed);
    if (!allowed) drag = null;
  }
  function highlight(id, good) {
    $(id).classList.toggle("pass", good);
    $(id).setAttribute("aria-label", $(id).textContent + (good ? " matched" : " unmatched"));
  }
  function stop() {
    playing = false;
    cancelAnimationFrame(raf);
    legs(0);
  }
  function start(from = 0) {
    stop();
    playing = true;
    startTime = performance.now() - from;
    frame();
  }
  function frame() {
    if (!playing) return;
    elapsed = performance.now() - startTime;
    if (mode === "travel") judge();
    if (mode === "reel") walk();
    if (mode === "mistakes") advanceTake();
    if (playing) raf = requestAnimationFrame(frame);
  }

  // Spoken guidance is opt-in. Suppress stale instructions during continuous dragging.
  let voice = false,
    spoken = "",
    voiceTimer;
  function quiet() {
    clearTimeout(voiceTimer);
    if (voice) speechSynthesis.cancel();
    spoken = "";
  }
  function say(text) {
    if (!voice || spoken === text) return;
    quiet();
    spoken = text;
    voiceTimer = setTimeout(() => {
      const line = new SpeechSynthesisUtterance(text);
      const options = speechSynthesis
        .getVoices()
        .filter((v) => v.localService && v.lang.startsWith("en"));
      if (options.length)
        line.voice = options.find((v) => v.lang.toLowerCase() === "en-in") || options[0];
      speechSynthesis.speak(line);
    }, 290);
  }
  $("sound").onclick = () => {
    quiet();
    voice = !voice;
    $("sound").setAttribute("aria-pressed", String(voice));
    $("sound").querySelector("span").textContent = voice ? "Voice on" : "Voice off";
    if (voice) say($("cue").textContent);
  };

  // Travel. Each brief fixes the target pose, with tighter margins and shorter windows.
  const briefs = [
    { title: "Frame the Gateway of India", x: 795, d: 73, dx: 36, dd: 9, limit: 25, traffic: 0 },
    { title: "Catch a gap in traffic", x: 276, d: 34, dx: 24, dd: 6, limit: 20, traffic: 1 },
    { title: "Nail the postcard", x: 875, d: 62, dx: 15, dd: 4, limit: 15, traffic: 2 },
  ];
  let level,
    score,
    best = 0,
    phase,
    penalty,
    flashTimer;
  try {
    best = Number(localStorage.getItem("solake-postcard-best")) || 0;
  } catch {}
  function round() {
    stop();
    quiet();
    phase = "aim";
    elapsed = penalty = 0;
    const b = briefs[level];
    canMove(true);
    show("postcard", false);
    $("practice").disabled = level > 0;
    set("round-title", b.title);
    set(
      "instructions",
      [
        "Drag sideways to move and up to step back. Fit the traveller inside the gold guide, then take the photo.",
        "Move to the left guide and come closer. Wait for a clear view of the traveller and arch.",
        "Match the smaller guide precisely. Both the traveller and the arch must be clear at the shutter.",
      ][level],
    );
    if (reduced.matches && level > 0) {
      set("round-title", level === 1 ? "Move closer" : "Nail the postcard");
      set(
        "instructions",
        "Centre yourself in the gold guide and adjust the distance. Reduced motion removes moving traffic.",
      );
    }
    set("level", "Shot " + (level + 1) + " / 3");
    set("label", "Mumbai · " + (level + 1) + " / 3");
    set("best", "Best " + best + " / 300");
    set("points", score + " pts");
    set("feedback", "");
    scene.classList.remove("flash");
    svg("target", true);
    svg("arch", true);
    svg("corners", true);
    pose("target", b.x, b.d);
    $("snap").querySelector("span").textContent = "Take photo";
    $("snap").querySelector("svg").style.display = "";
    position([540, 795, 276][level], [36, 73, 34][level]);
    judge();
  }
  function traffic(b) {
    // The auto-rickshaws are 230 scene units wide. Test actual overlap with both subjects.
    const amount = reduced.matches ? 0 : b.traffic;
    svg("traffic", amount > 0);
    const cycle = amount === 1 ? 5 : 3.75;
    let hit = false;
    for (let i = 0; i < 2; i++) {
      const id = "car" + (i + 1);
      svg(id, i < amount);
      if (i >= amount) continue;
      const p = ((elapsed / 1000 / cycle + 0.1 + i * 0.3) % 1) * 1400 - 160;
      $(id).setAttribute("transform", "translate(" + p + " 558)");
      const half = shape(depth).height / 6;
      if ((p + 110 > x - half && p - 120 < x + half) || (p + 110 > 478 && p - 120 < 602)) hit = true;
    }
    return hit;
  }
  function guidance(cue, hint, ok = false) {
    set("cue", cue);
    set("hint", hint);
    say(cue);
    $("travel-panel").classList.toggle("success", ok);
    $("corners").setAttribute("stroke", ok ? "#8bffd7" : "white");
  }
  function judge() {
    const b = briefs[level];
    const remaining = clamp(b.limit - elapsed / 1000, 0, b.limit);
    set("clock", $("practice").checked ? "∞" : Math.ceil(remaining) + "s");
    $("time-left").style.transform = "scaleX(" + ($("practice").checked ? 1 : remaining / b.limit) + ")";
    if (remaining === 0 && !$("practice").checked) {
      stop();
      phase = "expired";
      canMove(false);
      svg("move", false);
      guidance("Time’s up", "Retry this shot. Your earlier points are safe.");
      $("snap").querySelector("span").textContent = "Retry shot";
      return false;
    }
    const { edge, high, blocked } = framing(x, depth);
    const dx = b.x - x,
      dd = b.d - depth;
    const centered = Math.abs(dx) <= b.dx && !edge,
      sized = Math.abs(dd) <= b.dd && !high;
    const passing = traffic(b);
    const ok = centered && sized && !blocked && !passing;
    highlight("check-position", centered);
    highlight("check-scale", sized);
    highlight("check-clear", !passing && !blocked);
    $("arch").setAttribute("stroke", blocked ? "#ff5830" : "#88ffcb");
    $("target").setAttribute("stroke", ok ? "#84ffd3" : "#ffe473");
    let cue = "Perfect!",
      hint = "Take the photo now.",
      angle = null;
    if (!centered) {
      angle = dx > 0 ? 0 : 180;
      cue = dx > 0 ? "Move right" : "Move left";
      hint = edge
        ? "Part of you is outside the frame."
        : blocked
          ? "You’re covering the arch. Move towards the guide."
          : "Line up with the centre of the gold guide.";
    } else if (!sized) {
      angle = dd > 0 ? -90 : 90;
      cue = dd > 0 ? "Step back" : "Come closer";
      hint = high
        ? "Your head is cut off. Drag up to step back."
        : dd > 0
          ? "Drag up to fit inside the guide."
          : "Drag down to fill the guide.";
    } else if (passing) {
      cue = "Wait for a gap";
      hint = "Let the traffic clear before you shoot.";
    }
    svg("move", angle !== null);
    if (angle !== null) {
      const center = angle === 0 ? x + 110 : angle === 180 ? x - 110 : x > 540 ? x - 123 : x + 123;
      $("move").setAttribute("transform", "translate(" + center + " 318) rotate(" + angle + ")");
    }
    guidance(cue, hint, ok);
    return ok;
  }
  function shoot() {
    if (phase === "expired") return round();
    if (phase === "won") {
      if (level === 2) {
        level = score = 0;
      } else level++;
      return round();
    }
    if (!playing) start();
    elapsed = performance.now() - startTime;
    const ok = judge();
    if (phase === "expired") return;
    if (!ok) {
      penalty = Math.min(penalty + 5, 25);
      set("feedback", "Missed · −5 pts");
      clearTimeout(flashTimer);
      flashTimer = setTimeout(() => set("feedback", ""), 900);
      return;
    }
    stop();
    canMove(false);
    phase = "won";
    const b = briefs[level];
    const distance = 0.5 * (Math.abs(x - b.x) / b.dx + Math.abs(depth - b.d) / b.dd);
    const pts = Math.max(
      0,
      100 -
        Math.round(distance * 30) -
        penalty -
        ($("practice").checked ? 0 : Math.floor((elapsed / 1000 / b.limit) * 20)),
    );
    score += pts;
    if (score > best && !$("practice").checked && !reduced.matches) {
      best = score;
      try {
        localStorage.setItem("solake-postcard-best", best);
      } catch {}
    }
    set("best", "Best " + best + " / 300");
    set("points", score + " pts");
    set("feedback", "");
    set("label", "Photo " + (level + 1) + " · +" + pts + " pts");
    $("snap").querySelector("span").textContent = level === 2 ? "Play again" : "Next shot";
    $("snap").querySelector("svg").style.display = "none";
    guidance(
      level === 2 ? "Three shots!" : "Shot saved",
      level === 2
        ? "Final score " + score + " / 300. Save your postcard or beat your score."
        : "You earned " + pts + " / 100 for this shot.",
      true,
    );
    for (const id of ["arch", "corners", "target", "move"]) svg(id, false);
    show("postcard", true);
    scene.classList.add("flash");
  }
  $("snap").onclick = shoot;
  $("practice").onchange = () => {
    level = score = 0;
    round();
  };
  $("postcard").onclick = () => {
    const image = $("world").cloneNode(true);
    image.setAttribute("width", 2160);
    image.setAttribute("height", 1216);
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(image)], { type: "image/svg+xml;charset=utf-8" }),
    );
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 2160;
      c.height = 1216;
      c.getContext("2d").drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.href = c.toDataURL();
      a.download = "Solake-Mumbai.png";
      a.click();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      set("hint", "Your browser could not save this illustration.");
    };
    img.src = url;
  };

  // Reel. Preview two windows of the very same wide scene. Never invent missing pixels.
  function crop() {
    const start = clamp(x - 171, 0, 738);
    $("track").setAttribute("x", start + 3);
    $("follow").setAttribute("viewBox", start + " 0 342 608");
    const { radius } = framing(x, depth);
    for (const [id, left] of [
      ["fixed", 369],
      ["moving", start],
    ]) {
      const clipped = x - radius < left || x + radius > left + 342;
      const lost = x + radius < left || x - radius > left + 342;
      set(id, lost ? "Out of view" : clipped ? "Clipped" : "In frame");
      $(id).classList.toggle("ok", !clipped);
    }
    set(
      "explain",
      framing(x, depth).edge
        ? "The wide shot cuts you off. Neither crop can recover what the camera missed."
        : "The vertical crop follows the traveller inside the wide recording.",
    );
  }
  let route;
  function walk() {
    const u = clamp(elapsed / 7800, 0, 1);
    let dist = route.total * u,
      j = 0;
    while (j < 2 && dist > route.lengths[j]) {
      dist -= route.lengths[j];
      j++;
    }
    const phase = route.lengths[j] ? Math.min(1, dist / route.lengths[j]) : 1;
    const [a, b] = route.points.slice(j, j + 2);
    position(a + ((b - a) * (1 - Math.cos(Math.PI * phase))) / 2, 54, true);
    crop();
    if (u === 1) pauseWalk();
  }
  function pauseWalk() {
    stop();
    set("walk", "Play walk");
  }
  $("walk").onclick = () => {
    if (playing) return pauseWalk();
    const a = x < 540 ? 900 : 180,
      b = 1080 - a;
    const lengths = [Math.abs(a - x), 720, Math.abs(b - x)];
    route = { points: [x, a, b, x], lengths, total: lengths.reduce((a, b) => a + b, 0) };
    set("walk", "Pause");
    start();
  };

  // Review. Only traveller coordinates and elapsed time live in this tab's memory.
  const lengthMs = 8000;
  let take = [],
    recording = false,
    review = false,
    events = [],
    duration = lengthMs;
  const seconds = (t) => (Math.floor(t / 100) / 10).toFixed(1) + "s";
  function status(px, d) {
    const { edge, high, blocked } = framing(px, d);
    if (edge) return edge === "left" ? "Left edge clipped" : "Right edge clipped";
    if (high) return "Head cut off";
    if (blocked) return "Arch blocked";
    return "";
  }
  function reviewAt(time) {
    const t = clamp(time, 0, duration);
    // Hold each recorded position until its timestamp changes, including the last sample.
    let low = 0,
      high = take.length;
    while (low + 1 < high) {
      const m = (low + high) >> 1;
      if (take[m].t <= t) low = m;
      else high = m;
    }
    const s = take[low];
    position(s.x, s.d, playing);
    $("scrub").value = t;
    const issue = status(s.x, s.d);
    set("label", issue || "Clear view");
    set("stamp", seconds(t));
    $("corners").setAttribute("stroke", issue ? "#ff5a2a" : "#75ffd2");
    $("flags")
      .querySelectorAll("button")
      .forEach((b, i) => b.setAttribute("aria-current", String(t >= events[i].t && t < events[i].end)));
  }
  function replayIcon() {
    $("replay").textContent = playing ? "Ⅱ" : "▶";
    $("replay").setAttribute("aria-label", playing ? "Pause take" : "Replay take");
  }
  function seek(t) {
    stop();
    replayIcon();
    reviewAt(t);
  }
  function reviewTake() {
    stop();
    recording = false;
    review = true;
    canMove(false);
    events = [];
    // Merge contiguous runs and discard momentary crossings shorter than 150 ms.
    for (let n = 0; n < take.length; ) {
      const s = take[n],
        issue = status(s.x, s.d);
      let j = n + 1;
      while (j < take.length && status(take[j].x, take[j].d) === issue) j++;
      const end = take[j]?.t ?? duration;
      if (issue && end - s.t >= 150) events.push({ t: s.t, end, issue });
      n = j;
    }
    $("flags").replaceChildren();
    $("marks").replaceChildren();
    for (const event of events) {
      const btn = document.createElement("button");
      const label = document.createElement("time");
      label.textContent = seconds(event.t);
      btn.append(label, event.issue);
      btn.onclick = () => seek(event.t);
      $("flags").append(btn);
      const bar = document.createElement("span");
      bar.style.left = (event.t / duration) * 100 + "%";
      bar.style.width = ((event.end - event.t) / duration) * 100 + "%";
      $("marks").append(bar);
    }
    set(
      "take-state",
      events.length
        ? events.length + " moment" + (events.length === 1 ? "" : "s") + " to check"
        : "Clean take",
    );
    set(
      "guide",
      events.length
        ? "Select a time to see what went wrong."
        : "You kept the traveller in frame and the arch clear.",
    );
    show("transport", true);
    $("scrub").max = duration;
    show("sample", false);
    set("record", "New take");
    showSliders(false);
    seek(events[0]?.t ?? 0);
  }
  function logPosition(t) {
    const prev = take[take.length - 1];
    if (prev && prev.x === x && prev.d === depth) return;
    take.push({ t: Math.min(lengthMs, Math.floor(t)), x, d: depth });
  }
  function finishTake() {
    duration = clamp(Math.ceil(performance.now() - startTime), 1, lengthMs);
    reviewTake();
  }
  function advanceTake() {
    if (recording) {
      set("label", "REC   " + seconds(elapsed));
      if (elapsed >= lengthMs) finishTake();
    } else if (review) {
      reviewAt(elapsed);
      if (elapsed >= duration) {
        stop();
        replayIcon();
      }
    }
  }
  function showSliders(on) {
    scene.nextElementSibling.hidden = !on;
  }
  $("record").onclick = () => {
    if (recording) return finishTake();
    if (review) return select("mistakes");
    take = [];
    recording = true;
    duration = lengthMs;
    logPosition(0);
    set("record", "Stop");
    show("sample", false);
    set("take-state", "Recording movement");
    set("guide", "Move to an edge, hide the arch or come too close. Hold each mistake briefly.");
    start();
  };
  $("scrub").oninput = () => seek(Number($("scrub").value));
  $("replay").onclick = () => {
    if (playing) return seek(elapsed);
    const t = Number($("scrub").value);
    start(t >= duration ? 0 : t);
    replayIcon();
  };
  $("sample").onclick = () => {
    // A scripted walk for visitors who want to see the review before recording a take.
    const path = [
      [0, 256, 55],
      [1050, 5, 55],
      [1720, 5, 55],
      [3150, 540, 55],
      [4080, 540, 55],
      [4850, 793, 55],
      [5760, 793, 0],
      [6650, 793, 0],
      [8000, 788, 55],
    ];
    take = [];
    duration = lengthMs;
    for (let i = 1; i < path.length; i++) {
      const [a, px, d] = path[i - 1],
        [b, nx, nd] = path[i];
      for (let t = a; t < b; t += 33) {
        const k = (t - a) / (b - a);
        take.push({ t, x: Math.round(px + k * (nx - px)), d: Math.round(d + k * (nd - d)) });
      }
    }
    reviewTake();
  };
  function input(nx, nd) {
    if ($("position").disabled) return;
    if (mode === "reel") pauseWalk();
    position(nx, nd, true);
    if (mode === "travel") {
      if (!playing) start();
      else judge();
    } else if (mode === "reel") crop();
    else if (recording) logPosition(performance.now() - startTime);
  }
  slider.forEach((id) => ($(id).oninput = () => input(+$("position").value, +$("depth").value)));
  function pointer(e) {
    const b = scene.getBoundingClientRect();
    const nx = ((e.clientX - b.left) / b.width) * 1080 - drag.offset;
    const nd = mode === "reel" ? 54 : drag.d + ((drag.y - e.clientY) / b.height) * 135;
    input(nx, nd);
  }
  scene.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0 || $("position").disabled) return;
    const b = scene.getBoundingClientRect();
    const diff = ((e.clientX - b.left) / b.width) * 1080 - x;
    drag = { id: e.pointerId, y: e.clientY, d: depth, offset: Math.abs(diff) < 84 ? diff : 0 };
    scene.setPointerCapture(e.pointerId);
    pointer(e);
  };
  scene.onpointermove = (e) => {
    if (drag?.id === e.pointerId) pointer(e);
  };
  scene.onlostpointercapture = () => (drag = null);
  function select(next) {
    stop();
    quiet();
    drag = null;
    mode = next;
    clearTimeout(flashTimer);
    recording = review = false;
    take = [];
    show("sim", mode !== "jump");
    show("jump", mode === "jump");
    if (mode !== "jump" && !$("jump-source").paused) $("jump-play").click();
    tabs.forEach((a) => a.setAttribute("aria-current", String(a.dataset.mode === mode)));
    if (mode === "jump") return;
    for (const s of ["travel", "reel", "mistakes"]) show(s + "-panel", s === mode);
    canMove(true);
    showSliders(true);
    show("depth-row", mode !== "reel");
    show("playbar", mode === "reel");
    show("transport", false);
    show("sound", mode === "travel" && !!window.speechSynthesis);
    svg("photoGuides", mode === "travel");
    svg("cropGuides", mode === "reel");
    svg("corners", mode !== "reel");
    $("corners").setAttribute("stroke", "white");
    scene.classList.remove("flash");
    set("feedback", "");
    svg("traffic", false);
    if (mode === "travel") {
      level = score = 0;
      round();
      return;
    }
    position(244, 54);
    if (mode === "reel") {
      set("round-title", "Will you stay in the Reel?");
      set(
        "instructions",
        "Drag the traveller across the wide shot. Compare the fixed crop in white with Solake’s moving crop in green.",
      );
      set("label", "Original · 16:9");
      set("disclosure", "Illustrated preview of a tracked crop from the original take.");
      pauseWalk();
      crop();
    } else {
      set("round-title", "Find my mistakes");
      set(
        "instructions",
        "Start a take and move the traveller. Solake flags the moments when you leave the frame or block the arch.",
      );
      set("label", "Ready");
      set("record", "Start take");
      show("sample", true);
      $("flags").replaceChildren();
      set("take-state", "Your eight-second take");
      set(
        "guide",
        "Try covering the arch, stepping outside the frame or coming too close. Then tap a timestamp to review.",
      );
      set(
        "disclosure",
        "This illustration records movement only. It stays in this tab and clears when you switch demos.",
      );
    }
  }
  function openMode(next) {
    if (next === "travel")
      set(
        "disclosure",
        "The clock starts on your first move. Score up to 100 per photo for speed and accuracy. Missed shots cost 5 points each, up to 25. Untimed and reduced-motion games are for practice.",
      );
    select(next);
  }
  function fromHash() {
    const next = tabs.find((a) => a.hash === location.hash)?.dataset.mode;
    if (next) {
      openMode(next);
      requestAnimationFrame(() => $("playground").scrollIntoView());
    }
  }
  tabs.forEach(
    (a) =>
      (a.onclick = (e) => {
        if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        if (mode !== a.dataset.mode) openMode(a.dataset.mode);
        history.replaceState(null, "", a.hash);
      }),
  );
  $("reset").onclick = () => openMode(mode);
  window.addEventListener("hashchange", fromHash);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    quiet();
    if (mode === "mistakes" && recording) finishTake();
    else if (mode === "mistakes" && playing) seek(elapsed);
    else if (mode === "reel") pauseWalk();
  });
  openMode("travel");
  fromHash();
})();
