(() => {
  "use strict";
  if (window.__OURTOWN_TACTILE_LAYER_V1) return;
  window.__OURTOWN_TACTILE_LAYER_V1 = true;

  const APP = document.getElementById("app");
  const TARGETS = "button,a,article,.metric,[class*=card],[class*=panel],[class*=tile],.nav-item,[data-role],[data-nav]";
  const excluded = "input,textarea,select,option,[contenteditable=true],#ourtown-music-dock";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function decorate(scope) {
    if (!scope || !scope.querySelectorAll) return;
    if (scope.matches && scope.matches(TARGETS) && !scope.matches(excluded)) scope.classList.add("ot-3d-target");
    scope.querySelectorAll(TARGETS).forEach((el) => {
      if (!el.matches(excluded)) el.classList.add("ot-3d-target");
    });
  }
  decorate(document);
  if (APP) {
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            decorate(node);
            const region = node.matches("main,.page-content,.workspace-content,.content-area") ? node : node.querySelector?.("main,.page-content,.workspace-content,.content-area");
            if (region && !reduceMotion) region.classList.add("ot-unfold-in");
          }
        });
      }
    });
    observer.observe(APP, { childList: true, subtree: true });
  }

  document.addEventListener("pointermove", (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const target = event.target.closest?.(".ot-3d-target");
    if (!target || target.matches(excluded)) return;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    target.style.setProperty("--ot-rx", ((.5-y)*7).toFixed(2) + "deg");
    target.style.setProperty("--ot-ry", ((x-.5)*8).toFixed(2) + "deg");
    target.style.setProperty("--ot-px", (x*100).toFixed(1) + "%");
    target.style.setProperty("--ot-py", (y*100).toFixed(1) + "%");
  }, { passive: true });

  document.addEventListener("pointerout", (event) => {
    const target = event.target.closest?.(".ot-3d-target");
    if (!target || target.contains(event.relatedTarget)) return;
    target.style.setProperty("--ot-rx", "0deg");
    target.style.setProperty("--ot-ry", "0deg");
    target.style.setProperty("--ot-px", "50%");
    target.style.setProperty("--ot-py", "50%");
  }, { passive: true });

  function fractureBurst(x,y) {
    if (reduceMotion) return;
    for (let i=0;i<7;i++) {
      const shard = document.createElement("i");
      const angle = (Math.PI*2*i)/7 + .18;
      const distance = 24 + (i%3)*13;
      shard.className = "ot-shard";
      shard.style.left = x + "px";
      shard.style.top = y + "px";
      shard.style.setProperty("--ot-dx", Math.cos(angle)*distance + "px");
      shard.style.setProperty("--ot-dy", Math.sin(angle)*distance + "px");
      shard.style.setProperty("--ot-spin", (i%2 ? 115 : -115) + "deg");
      document.body.appendChild(shard);
      window.setTimeout(() => shard.remove(), 760);
    }
  }

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "touch") return;
    const target = event.target.closest?.(".ot-3d-target");
    if (!target || target.matches(excluded)) return;
    target.classList.remove("ot-compress");
    void target.offsetWidth;
    target.classList.add("ot-compress");
    window.setTimeout(() => target.classList.remove("ot-compress"), 380);
    if (target.matches("button,a,[data-role],[data-nav],.metric,[class*=card]")) fractureBurst(event.clientX,event.clientY);
  }, { passive: true });

  function mountMusicDock() {
    if (document.getElementById("ourtown-music-dock")) return;
    const dock = document.createElement("aside");
    dock.id = "ourtown-music-dock";
    dock.setAttribute("aria-label","OurTown background music controls");
    dock.innerHTML = `
      <button class="ot-music-toggle" type="button" aria-label="Open music controls" aria-expanded="false" title="OurTown soundtrack">♫</button>
      <section class="ot-music-panel" aria-label="Soundtrack settings">
        <div class="ot-music-heading"><strong>OurTown soundtrack</strong><span class="ot-music-kicker">AUDIO</span></div>
        <p class="ot-music-status" aria-live="polite">Preparing the OurTown soundtrack…</p>
        <div class="ot-music-row">
          <button class="ot-music-control ot-play" type="button" disabled>Play</button>
          <button class="ot-music-control ot-mute" type="button" disabled aria-label="Mute music">Mute</button>
          <button class="ot-music-control ot-close" type="button" aria-label="Close music controls">×</button>
        </div>
        <div class="ot-volume">
          <button class="ot-music-control ot-down" type="button" aria-label="Decrease volume">−</button>
          <input class="ot-range" type="range" min="0" max="1" step=".01" value=".28" aria-label="Music volume">
          <button class="ot-music-control ot-up" type="button" aria-label="Increase volume">+</button>
          <span class="ot-volume-value">28%</span>
        </div>
        <div class="ot-music-hint">Music plays only after you press Play. The landing-page video remains silent.</div>
      </section>`;
    document.body.appendChild(dock);

    // Public GitHub raw-content CDN keeps audio independent of Vercel asset uploads.
    const audio = new Audio("https://raw.githubusercontent.com/arcanexairs-ui/kinetic-local/main/website/public/audio/ourtown-background.mp3");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.28;
    const toggle = dock.querySelector(".ot-music-toggle");
    const panel = dock.querySelector(".ot-music-panel");
    const play = dock.querySelector(".ot-play");
    const mute = dock.querySelector(".ot-mute");
    const close = dock.querySelector(".ot-close");
    const range = dock.querySelector(".ot-range");
    const down = dock.querySelector(".ot-down");
    const up = dock.querySelector(".ot-up");
    const status = dock.querySelector(".ot-music-status");
    const value = dock.querySelector(".ot-volume-value");
    let ready = false;
    let muted = false;

    try {
      const savedValue = localStorage.getItem("ourtown-music-volume");
      if (savedValue !== null) {
        const saved = Number(savedValue);
        if (Number.isFinite(saved) && saved >= 0 && saved <= 1) audio.volume = saved;
      }
    } catch {}
    range.value = String(audio.volume);
    value.textContent = Math.round(audio.volume*100) + "%";

    function setPanel(open) {
      dock.classList.toggle("is-open",open);
      toggle.setAttribute("aria-expanded",String(open));
      toggle.setAttribute("aria-label",open ? "Close music controls" : "Open music controls");
      if (open) panel.querySelector("button:not(:disabled)")?.focus({preventScroll:true});
    }
    function setVolume(next) {
      audio.volume = Math.max(0,Math.min(1,next));
      range.value = String(audio.volume);
      value.textContent = Math.round(audio.volume*100) + "%";
      try { localStorage.setItem("ourtown-music-volume",String(audio.volume)); } catch {}
    }
    function syncPlayback() {
      play.textContent = audio.paused ? "Play" : "Pause";
      mute.textContent = muted ? "Unmute" : "Mute";
      mute.disabled = !ready;
    }
    toggle.addEventListener("click",() => setPanel(!dock.classList.contains("is-open")));
    close.addEventListener("click",() => { setPanel(false); toggle.focus({preventScroll:true}); });
    play.addEventListener("click",async () => {
      if (!ready) return;
      if (audio.paused) {
        try { await audio.play(); status.textContent = "Playing your OurTown soundtrack."; }
        catch { status.textContent = "Playback was blocked. Press Play again to start."; }
      } else { audio.pause(); status.textContent = "Soundtrack paused."; }
      syncPlayback();
    });
    mute.addEventListener("click",() => {
      muted = !muted;
      audio.muted = muted;
      syncPlayback();
    });
    range.addEventListener("input",() => setVolume(Number(range.value)));
    down.addEventListener("click",() => setVolume(audio.volume-.05));
    up.addEventListener("click",() => setVolume(audio.volume+.05));
    audio.addEventListener("canplay",() => {
      ready = true; play.disabled = false; mute.disabled = false;
      status.textContent = "Soundtrack ready. Press Play when you want to listen.";
      syncPlayback();
    });
    audio.addEventListener("error",() => {
      ready = false; play.disabled = true; mute.disabled = true;
      status.textContent = "Soundtrack unavailable. Please reload after the audio asset is published.";
      syncPlayback();
    });
    audio.addEventListener("play",syncPlayback);
    audio.addEventListener("pause",syncPlayback);
    audio.load();
  }
  mountMusicDock();
})();