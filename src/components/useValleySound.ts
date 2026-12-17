'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const exhaustBoost = 10 ** (12 / 20);

async function loadTrack(context: AudioContext, path: string, cutoff: number, signal: AbortSignal) {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error('Unable to load ' + path);
  const buffer = await context.decodeAudioData(await response.arrayBuffer());
  signal.throwIfAborted();
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const level = context.createGain();
  level.gain.value = 0;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  filter.Q.value = -3;
  source.connect(filter).connect(level).connect(context.destination);
  return { source, level: level.gain };
}

type Track = Awaited<ReturnType<typeof loadTrack>>;

export default function useValleySound() {
  const [state, setState] = useState<'off' | 'loading' | 'ready' | 'on' | 'error'>('loading');
  const active = useRef<{ context: AudioContext; abort: AbortController; play: () => void; engine?: Track; river?: Track } | null>(null);
  const muted = useRef(false);
  const distance = useRef(0);

  const updateSound = useCallback((progress: number, throttle: number) => {
    distance.current = progress;
    const audio = active.current;
    if (!audio?.engine) return;
    const now = audio.context.currentTime;
    // Ease back to a quiet idle after the rider stops moving.
    audio.engine.source.playbackRate.setTargetAtTime(1 + .13*throttle, now, .4);
    audio.engine.level.setTargetAtTime(exhaustBoost * (.024 + progress*.036 + throttle*.038), now, .45);
  }, []);

  const stop = useCallback(() => {
    const audio = active.current;
    if (!audio) return;
    active.current = null;
    audio.abort.abort();
    const now = audio.context.currentTime;
    audio.river?.level.setTargetAtTime(0, now, .025);
    audio.engine?.level.setTargetAtTime(0, now, .025);
    window.setTimeout(() => void audio.context.close(), 140);
  }, []);

  const start = useCallback(async (requested = false) => {
    if (active.current) return;
    const abort = new AbortController();
    try {
      const context = new AudioContext();
      let playing = false;
      const sync = () => {
        const audio = active.current;
        if (audio?.context !== context || !audio.river || !audio.engine) return;
        if (requested && !playing) {
          playing = true;
          audio.river.source.start();
          audio.engine.source.start();
          audio.river.level.setTargetAtTime(.105, context.currentTime, .75);
          updateSound(distance.current, 0);
        }
        setState(playing && context.state === 'running' ? 'on' : 'ready');
      };
      const play = () => {
        requested = true;
        if (context.state !== 'running') void context.resume().catch(sync);
        sync();
      };
      active.current = { context, abort, play };
      context.addEventListener('statechange', sync, { signal: abort.signal });
      // Decode ahead of the first scroll, keeping both loops silent until requested.
      if (requested) play();
      const [river, engine] = await Promise.all([
        loadTrack(context, '/audio/river.mp3', 1650, abort.signal),
        loadTrack(context, '/audio/exhaust.wav', 360, abort.signal),
      ]);
      if (abort.signal.aborted) return;
      active.current = { context, abort, play, river, engine };
      sync();
    } catch {
      if (abort.signal.aborted) return;
      stop();
      setState('error');
    }
  }, [stop, updateSound]);

  useEffect(() => {
    const resume = (event?: Event) => {
      if (document.hidden || (event?.target instanceof Element &&
          event.target.closest('.sound-toggle'))) return;
      const context = active.current?.context;
      if (context && context.state !== 'running') void context.resume().catch(() => {});
    };
    const visibility = () => {
      if (document.hidden) void active.current?.context.suspend();
      else resume();
    };
    // A wheel event alone may not unlock Web Audio. Retry on the next gesture.
    const firstScroll = () => {
      if (document.hidden || muted.current) return;
      if (!active.current) void start(true);
      else active.current.play();
    };
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    const frame = requestAnimationFrame(() => void start());
    window.addEventListener('scroll', firstScroll, { ...options, once: true });
    document.addEventListener('touchend', resume, options);
    document.addEventListener('pointerdown', resume, options);
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('click', resume);
    document.addEventListener('keydown', resume);
    return () => {
      listeners.abort();
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('click', resume);
      document.removeEventListener('keydown', resume);
      stop();
    };
  }, [start, stop]);

  function toggle() {
    if (state === 'ready' && active.current) {
      active.current.play();
    } else if (active.current) {
      muted.current = true;
      stop();
      setState('off');
    } else {
      muted.current = false;
      setState('loading');
      void start(true);
    }
  }

  return { state, toggle, updateSound };
}
