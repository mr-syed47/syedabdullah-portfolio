// Ported from Naresh Khatri's 3d-portfolio, use-keyboard-sounds.ts (MIT License).
import { useCallback, useEffect, useRef } from "react";

export function useKeyboardSounds() {
  const audio = useRef(null);
  useEffect(() => {
    if (!window.AudioContext) return;
    const context = new AudioContext();
    const state = { context, buffers: {} };
    audio.current = state;
    const controller = new AbortController();
    const unlock = () => { if (context.state === "suspended") void context.resume().catch(() => {}); };
    window.addEventListener("pointerdown", unlock, true);
    window.addEventListener("pointermove", unlock, { capture: true, once: true });
    window.addEventListener("keydown", unlock, true);
    void Promise.all(["press", "release"].map(async (name) => {
      const response = await fetch(`${import.meta.env.BASE_URL}assets/keyboard/keycap-sounds/${name}.mp3`, { signal: controller.signal });
      if (!response.ok) throw new Error(`Keyboard sound: HTTP ${response.status}`);
      const buffer = await context.decodeAudioData(await response.arrayBuffer());
      if (!controller.signal.aborted) state.buffers[name] = buffer;
    })).catch((error) => { if (!controller.signal.aborted) console.warn("Keyboard sounds unavailable", error); });
    return () => {
      controller.abort();
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      audio.current = null;
      void context.close().catch(() => {});
    };
  }, []);
  return useCallback((pressed) => {
    // Hook for automated preview recording (audio is muxed afterwards from this log).
    (window.__keyLog ??= []).push({ t: performance.now(), pressed });
    const state = audio.current;
    if (!state || state.context.state !== "running") return;
    const buffer = state.buffers[pressed ? "press" : "release"];
    if (!buffer) return;
    const source = state.context.createBufferSource();
    const gain = state.context.createGain();
    source.buffer = buffer;
    gain.gain.value = 0.4;
    source.connect(gain).connect(state.context.destination);
    source.onended = () => { source.disconnect(); gain.disconnect(); };
    source.start();
  }, []);
}
