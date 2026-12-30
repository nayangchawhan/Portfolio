import React, { useEffect, useRef } from 'react';
import './cursor-effects.css';

/** A progressive enhancement: native cursors remain on touch and reduced-motion devices. */
export default function CursorEffects() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    let frame = 0;
    let x = 0, y = 0, ringX = 0, ringY = 0;
    let visible = false;
    let spotlightCard = null;
    const enabled = () => finePointer.matches && !reducedMotion.matches;

    function clearSpotlight() {
      spotlightCard?.classList.remove('pointer-lit');
      spotlightCard = null;
    }

    function hide() {
      visible = false;
      cursor.classList.remove('is-visible', 'is-pressed');
      root.classList.remove('has-custom-cursor');
      clearSpotlight();
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function draw() {
      ringX += (x - ringX) * 0.19;
      ringY += (y - ringY) * 0.19;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (visible && (Math.abs(x - ringX) > 0.1 || Math.abs(y - ringY) > 0.1)) {
        frame = requestAnimationFrame(draw);
      } else frame = 0;
    }

    function move(event) {
      if (!enabled() || event.pointerType !== 'mouse') { hide(); return; }
      const target = event.target instanceof Element ? event.target : null;
      if (!target || target.closest('input, textarea, select, [contenteditable="true"], iframe')) { hide(); return; }
      x = event.clientX;
      y = event.clientY;
      if (!visible) { ringX = x; ringY = y; }
      visible = true;
      root.classList.add('has-custom-cursor');
      cursor.classList.add('is-visible');
      const actionable = target.closest('a, button, [role="button"]');
      const unavailable = actionable?.matches(':disabled, [aria-disabled="true"]');
      const project = !unavailable && target.closest('.project-card');
      cursor.classList.toggle('is-actionable', !!actionable && !unavailable);
      cursor.classList.toggle('is-project', !!project);
      const card = target.closest('.project-card, .stack-card');
      if (card !== spotlightCard) { clearSpotlight(); spotlightCard = card; }
      if (card) {
        const surface = card.querySelector('.project-preview') || card;
        const rect = surface.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${x - rect.left}px`);
        card.style.setProperty('--pointer-y', `${y - rect.top}px`);
        card.classList.add('pointer-lit');
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function down(event) {
      if (visible && event.pointerType === 'mouse') cursor.classList.add('is-pressed');
    }
    function up() { cursor.classList.remove('is-pressed'); }
    function leave(event) { if (!event.relatedTarget) hide(); }
    function visibility() { if (document.hidden) hide(); }

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', hide, { passive: true });
    document.addEventListener('pointerout', leave);
    document.addEventListener('visibilitychange', visibility);
    finePointer.addEventListener('change', hide);
    reducedMotion.addEventListener('change', hide);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', hide);
      document.removeEventListener('pointerout', leave);
      document.removeEventListener('visibilitychange', visibility);
      finePointer.removeEventListener('change', hide);
      reducedMotion.removeEventListener('change', hide);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
    <div ref={ringRef} className="cursor-ring-anchor"><span className="cursor-ring"><span>VIEW ↗</span></span></div>
    <div ref={dotRef} className="cursor-dot-anchor"><span className="cursor-dot"/></div>
  </div>;
}
