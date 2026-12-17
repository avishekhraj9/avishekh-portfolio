'use client';

import { FiVolume2, FiVolumeX, FiLoader } from 'react-icons/fi';
import useValleySound from './useValleySound';
import GrazingDeer from './GrazingDeer';
import AlpineMotion from './AlpineMotion';
import { useEffect, useRef } from 'react';

type Context = CanvasRenderingContext2D;

// Lane positions measured at regular vertical intervals in each photograph.
const lanes = {
  wide: { top: .48, step: .04, x: [.307,.401,.42,.349,.326,.344,.378,.41,.44,.46,.476,.483,.492] },
  portrait: { top: .515, step: .035, x: [.793,.746,.764,.75,.733,.72,.718,.716,.713,.712,.712,.715,.719] },
};

function positionRide(ground: HTMLElement, bike: HTMLDivElement, width: number, height: number, compact: boolean, progress: number) {
  const { top, step, x } = compact ? lanes.portrait : lanes.wide;
  const index = progress * (x.length - 1);
  const i = Math.min(Math.floor(index), x.length - 2);
  const t = index - i;
  // A cubic B-spline keeps both steering and lean smooth through the bends.
  const b = x[i];
  const c = x[i+1];
  const a = x[i-1] ?? 2*b-c;
  const d = x[i+2] ?? 2*c-b;
  const u = (c-a)/2;
  const v = a-2*b+c;
  const w = (d-a+3*(b-c))/6;
  const lane = (a+4*b+c)/6 + t*(u + t*(v/2 + t*w));
  // Project the valley floor about the horizon. Keep both the horizon and
  // bottom edge fixed while widening the near end of the road as the rider approaches.
  const horizon = compact ? .437 : .405;
  const pivot = compact ? .695 : .39;
  const depth = height * (1-horizon);
  const widening = (compact ? .50 : .65) * progress * (.7 + .3*progress);
  const k = widening / (1+widening);
  ground.style.transformOrigin = `${pivot*100}% ${horizon*100}%`;
  ground.style.clipPath = `inset(${horizon*100}% 0 0)`;
  ground.style.transform = `matrix3d(1,0,0,0, 0,${1-k},0,${-k/depth}, 0,0,1,0, 0,0,0,1)`;

  // Apply the same projection at the tire contact point, keeping the rider upright.
  const y = top + step*index - horizon;
  const perspective = 1 / (1 - k*y/(1-horizon));
  // Follow the outside of the widening lane to leave room for the mobile cards.
  const wheelX = width * (pivot + (lane + (compact ? .031*progress**2 : 0) - pivot)*perspective);
  const wheelY = height * (horizon + y*(1-k)*perspective);
  const lean = Math.atan((u+t*(v+3*t*w)) * width/(step*height)) * .16;
  const distant = Math.min(height*.10, width*(compact ? .063 : .126));
  const near = Math.min(height*.48, width*(compact ? .30 : .54));
  const size = distant + (near-distant)*progress*(.65+.35*progress);
  bike.style.transform = `translate3d(${wheelX-100}px,${wheelY-300}px,0) rotate(${lean}rad) scale(${size/300})`;
}

// Glints move downstream in short runs between the boulders.
const currents = [
  [.56,.48,.68,.525], [.63,.54,.72,.59], [.66,.627,.81,.67],
  [.89,.68,.73,.74], [.76,.745,.95,.80], [.79,.85,.92,.92],
  [.92,.93,.96,.99],
];

// The narrow-screen river runs along the outer edge of the portrait scene.
const portraitCurrents = [
  [.98,.46,.94,.51], [.95,.52,.99,.57], [.98,.59,.93,.65],
  [.92,.66,.96,.715], [.96,.73,.92,.79], [.93,.82,.97,.88], [.95,.9,.92,.99],
];

function flow(ctx: Context, width: number, height: number, time: number, compact: boolean) {
  ctx.clearRect(0,0,width,height);
  ctx.lineCap = 'round';
  for (const [x,y,endX,endY] of compact ? portraitCurrents : currents) {
    for (let i=0; i<24; i++) {
      const phase = (time * (.00032 + i*.000009) + i*.618) % 1;
      const px = width * (x + (endX-x)*phase + Math.sin(i*67)*.029);
      const py = height * (y + (endY-y)*phase + Math.cos(i*19)*.009);
      ctx.strokeStyle = `rgba(231,255,255,${.54*Math.sin(Math.PI*phase)})`;
      ctx.lineWidth = Math.max(.7,height*.002*y);
      ctx.beginPath();
      ctx.moveTo(px,py);
      ctx.lineTo(px + width*.015*y,py - height*.002);
      ctx.stroke();
    }
  }
}

export default function Ride() {
  const { state, toggle, updateSound } = useValleySound();
  const rider = useRef<HTMLDivElement>(null);
  const water = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = water.current!;
    const bike = rider.current!;
    const ground = node.parentElement!;
    const stream = node.getContext('2d');
    if (!stream) return;
    const home = document.getElementById('home')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 899px)');
    let frame = 0;
    let waterFrame = 0;
    let lastTime = 0;
    function animateWater(time: number) {
      if (time - lastTime >= 40) {
        flow(stream!,width,height,time,compact.matches);
        lastTime = time;
      }
      waterFrame = requestAnimationFrame(animateWater);
    }
    let width = 0;
    let height = 0;
    let previous = 0;
    let current = Math.max(0, window.scrollY);
    let velocity = 0;
    let end = 1;

    function paint(time: number) {
      frame = 0;
      const target = Math.min(end, Math.max(0, window.scrollY));
      const paused = home.dataset.paused === 'true' || reduced.matches;
      const dt = previous ? Math.min(50, time-previous) / 1000 : 1/60;
      const delta = target - current;
      if (paused || (Math.abs(delta) < .1 && Math.abs(velocity) < 1)) {
        current = target;
        velocity = 0;
        previous = 0;
      } else {
        // Exact critically damped spring step, independent of display refresh rate.
        const frequency = 16;
        const decay = Math.exp(-frequency*dt);
        const change = (velocity-frequency*delta)*dt;
        current = target + (change-delta)*decay;
        velocity = (velocity-frequency*change)*decay;
        previous = time;
        refresh();
      }
      // Blend the intro into the rest of the ride without a stop at Projects.
      const progress = Math.min(1, Math.max(0, current/end));
      const journey = paused ? .35 : progress + .12*(1-progress)*(1-Math.exp(-12*progress));
      positionRide(ground,bike,width,height,compact.matches,journey);
      updateSound(journey, paused ? 0 : Math.min(1, Math.max(0, delta) / 240));
      if (paused) {
        cancelAnimationFrame(waterFrame);
        waterFrame = 0;
        stream!.clearRect(0,0,width,height);
      } else if (!waterFrame) {
        waterFrame = requestAnimationFrame(animateWater);
      }
    }
    function refresh() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function resize() {
      end = Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      if (width !== node.clientWidth || height !== node.clientHeight) {
        width = node.clientWidth;
        height = node.clientHeight;
        const ratio = Math.min(window.devicePixelRatio, 2);
        node.width = Math.round(width*ratio);
        node.height = Math.round(height*ratio);
        stream!.setTransform(ratio,0,0,ratio,0,0);
      }
      refresh();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    observer.observe(home);
    observer.observe(document.body);
    const toggle = new MutationObserver(refresh);
    toggle.observe(home, { attributes:true, attributeFilter:['data-paused'] });
    window.addEventListener('resize',resize);
    window.addEventListener('scroll',refresh,{ passive:true });
    reduced.addEventListener('change',refresh);
    resize();
    return () => {
      window.removeEventListener('scroll',refresh);
      reduced.removeEventListener('change',refresh);
      observer.disconnect();
      toggle.disconnect();
      window.removeEventListener('resize',resize);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(waterFrame);
    };
  }, [updateSound]);

  const label = {
    off: 'Play river and motorcycle sounds',
    loading: 'Cancel loading sounds',
    ready: 'Enable river and motorcycle sounds',
    on: 'Mute river and motorcycle sounds',
    error: 'Sound unavailable. Retry playback',
  }[state];

  return (
    <>
      <button className="glass sound-toggle" onClick={toggle} aria-label={label} title={label}>
        {state === 'loading' ? <FiLoader className="animate-spin" /> :
          state === 'on' ? <FiVolume2 /> : <FiVolumeX />}
        <span>{state === 'on' ? 'Sound on' : state === 'loading' ? 'Loading' :
          state === 'ready' ? 'Enable sound' : state === 'error' ? 'Retry sound' : 'Sound off'}</span>
      </button>
      <div className="ride" aria-hidden="true">
        <AlpineMotion />
        <div className="valley-floor">
          <canvas ref={water} />
          <GrazingDeer />
        </div>
        <div ref={rider} className="tourer" />
      </div>
    </>
  );
}
