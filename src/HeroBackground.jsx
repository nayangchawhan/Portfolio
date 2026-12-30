import React, { useEffect, useRef } from 'react';
import './hero-background.css';

/** Decorative pointer-responsive layers; updates only while the pointer settles. */
export default function HeroBackground() {
  const background = useRef(null);

  useEffect(() => {
    const layer = background.current;
    const hero = layer?.closest('.hero');
    if (!hero) return;

    const preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let visible = true;
    let current = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };

    function paint() {
      frame = 0;
      if (!visible || !preference.matches) return;
      current.x += (target.x - current.x) * 0.095;
      current.y += (target.y - current.y) * 0.095;
      layer.style.setProperty('--hero-shift-x', `${current.x * 25}px`);
      layer.style.setProperty('--hero-shift-y', `${current.y * 18}px`);
      layer.style.setProperty('--hero-pointer-x', `${50 + current.x * 50}%`);
      layer.style.setProperty('--hero-pointer-y', `${50 + current.y * 50}%`);
      if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.002) {
        frame = requestAnimationFrame(paint);
      }
    }

    function schedule() {
      if (!frame && visible && preference.matches) frame = requestAnimationFrame(paint);
    }

    function move(event) {
      if (!preference.matches || event.pointerType === 'touch') return;
      const bounds = hero.getBoundingClientRect();
      target = {
        x: Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1)),
        y: Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1)),
      };
      layer.classList.add('is-exploring');
      schedule();
    }

    function leave() {
      target = { x: 0, y: 0 };
      layer.classList.remove('is-exploring');
      schedule();
    }

    function preferenceChanged() {
      cancelAnimationFrame(frame);
      frame = 0;
      current = { x: 0, y: 0 };
      target = { x: 0, y: 0 };
      layer.removeAttribute('style');
      layer.classList.remove('is-exploring');
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else { cancelAnimationFrame(frame); frame = 0; }
    });
    observer.observe(hero);
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', leave);
    preference.addEventListener('change', preferenceChanged);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
      preference.removeEventListener('change', preferenceChanged);
    };
  }, []);

  return <div ref={background} className="hero-reactive-background" aria-hidden="true">
    <div className="hero-pointer-bloom"/>
    <div className="hero-reactive-mesh"/>
    <svg className="hero-constellation" viewBox="0 0 1440 735" fill="none" preserveAspectRatio="xMidYMid slice">
      <g className="constellation-lines">
        <path d="M30 165 150 98 290 170 214 306 63 354 150 98M214 306 325 405 239 559 90 610 63 354M325 405 290 170"/>
        <path d="M1410 145 1275 97 1156 194 1236 320 1398 365 1275 97M1236 320 1120 441 1220 567 1371 616 1398 365M1120 441 1156 194"/>
        <path d="M90 610 239 559 391 650M1371 616 1220 567 1060 652" strokeDasharray="3 9"/>
      </g>
      <g className="constellation-nodes">
        {[[30,165],[150,98],[290,170],[214,306],[63,354],[325,405],[239,559],[90,610],[391,650],[1410,145],[1275,97],[1156,194],[1236,320],[1398,365],[1120,441],[1220,567],[1371,616],[1060,652]].map(([x,y], index) => <g key={index}><circle cx={x} cy={y} r={index % 3 === 0 ? 10 : 6} className="node-halo"/><circle cx={x} cy={y} r={index % 3 === 0 ? 3 : 2}/></g>)}
      </g>
      <g className="constellation-crosses"><path d="M361 106v12m-6-6h12M1063 250v14m-7-7h14M167 460v10m-5-5h10M1322 468v10m-5-5h10"/></g>
    </svg>
    <div className="hero-orbit-outline hero-orbit-left"/>
    <div className="hero-orbit-outline hero-orbit-right"/>
  </div>;
}
