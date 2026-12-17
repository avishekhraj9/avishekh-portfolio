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
  source.start();
  return { source, level: level.gain };
}

type Track = Awaited<ReturnType<typeof loadTrack>>;

export default function useValleySound() {
  const [state, setState] = useState<'off' | 'loading' | 'ready' | 'on' | 'error'>('loading');
  const active = useRef<{ context: AudioContext; abort: AbortController; engine?: Track; river?: Track } | null>(null);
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

  const start = useCallback(async () => {
    if (active.current) return;
    const abort = new AbortController();
    try {
      const context = new AudioContext();
      active.current = { context, abort };
      const sync = () => {
        if (active.current?.context !== context || !active.current.river) return;
        setState(context.state === 'running' ? 'on' : 'ready');
      };
      context.addEventListener('statechange', sync, { signal: abort.signal });
      // Some browsers keep resume() pending until a trusted gesture. Decode in parallel.
      void context.resume().catch(sync);
      const [river, engine] = await Promise.all([
        loadTrack(context, '/audio/river.mp3', 1650, abort.signal),
        loadTrack(context, '/audio/exhaust.wav', 360, abort.signal),
      ]);
      if (abort.signal.aborted) return;
      active.current = { context, abort, river, engine };
      river.level.setTargetAtTime(.105, context.currentTime, .75);
      updateSound(distance.current, 0);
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
    const frame = requestAnimationFrame(() => void start());
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('click', resume);
    document.addEventListener('keydown', resume);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('click', resume);
      document.removeEventListener('keydown', resume);
      stop();
    };
  }, [start, stop]);

  function toggle() {
    if (state === 'ready' && active.current) {
      void active.current.context.resume().catch(() => setState('error'));
    } else if (active.current) {
      stop();
      setState('off');
    } else {
      setState('loading');
      void start();
    }
  }

  return { state, toggle, updateSound };
}
