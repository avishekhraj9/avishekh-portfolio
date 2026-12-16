'use client';

import GrazingDeer from './GrazingDeer';
import AlpineMotion from './AlpineMotion';
import { useEffect, useRef } from 'react';

type Context = CanvasRenderingContext2D;

// Lane positions measured at regular vertical intervals in each photograph.
const lanes = {
  wide: { top: .48, step: .04, x: [.307,.401,.42,.349,.326,.344,.378,.41,.44,.46,.476,.483,.492] },
  portrait: { top: .515, step: .035, x: [.793,.746,.764,.75,.733,.72,.718,.716,.713,.712,.712,.715,.719] },
};

function positionBike(bike: HTMLDivElement, width: number, height: number, compact: boolean, progress: number) {
  const { top, step, x } = compact ? lanes.portrait : lanes.wide;
  const index = progress * (x.length - 1);
  const i = Math.min(Math.floor(index), x.length - 2);
  const t = index - i;
  // Cubic interpolation keeps the velocity continuous at each bend.
  const a = x[i-1] ?? x[i];
  const b = x[i];
  const c = x[i+1];
  const d = x[i+2] ?? c;
  const u = (c-a)/2;
  const v = 2*a - 5*b + 4*c - d;
  const w = (3*(b-c) + d-a)/2;
  const wheelX = width * (b + t*(u + t*(v/2 + t*w)));
  const wheelY = height * (top + step*index);
  const lean = Math.atan((u+t*(v+3*t*w)) * width/(step*height)) * .16;
  const size = Math.min(height*.29, width*(compact ? .18 : .36)) * (.35+.65*progress);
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
  const rider = useRef<HTMLDivElement>(null);
  const water = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = water.current!;
    const bike = rider.current!;
    const scene = node.parentElement!;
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
    let current = window.scrollY;
    let end = 1;

    function paint(time: number) {
      frame = 0;
      const target = Math.max(0, window.scrollY);
      const paused = home.dataset.paused === 'true' || reduced.matches;
      // Frame-rate independent damping smooths wheel steps without taking over native scroll.
      const dt = previous ? Math.min(50, time-previous) : 16;
      const delta = target - current;
      if (paused || Math.abs(delta) < .25) {
        current = target;
        previous = 0;
      } else {
        current += delta * (1 - Math.exp(-dt / 105));
        previous = time;
        refresh();
      }
      const entry = Math.min(1,current / home.offsetHeight);
      const ease = entry*entry*(3-2*entry);
      const journey = paused ? .35 : Math.min(1, .15*ease +
        .85*Math.max(0,current-home.offsetHeight)/end);
      const zoom = paused ? 1 : 1 + .045*(1-journey);
      scene.style.transform = `scale(${zoom})`;
      positionBike(bike,width,height,compact.matches,journey);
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
      end = Math.max(1,document.documentElement.scrollHeight-window.innerHeight-home.offsetHeight);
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
  }, []);

  return (
    <div className="ride" aria-hidden="true">
      <AlpineMotion />
      <GrazingDeer />
      <canvas ref={water} />
      <div ref={rider} className="tourer" />
    </div>
  );
}
