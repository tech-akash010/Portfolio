import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const isScrollableAncestor = (target: EventTarget | null, deltaY: number): boolean => {
  let el = target as HTMLElement | null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const canScroll = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
    if (canScroll && el.scrollHeight > el.clientHeight + 1) {
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
};

/**
 * Silky frame-rate-independent inertial wheel & trackpad smoother (Lenis-style).
 * Preserves native 120Hz touch inertia on mobile/tablet and respects reduced-motion.
 */
export const SmoothScroll: React.FC = () => {
  const { pathname } = useLocation();
  const rafIdRef = useRef<number | null>(null);
  const currentYRef = useRef<number>(0);
  const targetYRef = useRef<number>(0);
  const isAnimatingRef = useRef<boolean>(false);

  const stopAnimation = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    isAnimatingRef.current = false;
  };

  useEffect(() => {
    stopAnimation();
    currentYRef.current = 0;
    targetYRef.current = 0;
  }, [pathname]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    currentYRef.current = window.scrollY;
    targetYRef.current = window.scrollY;

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;

      const diff = targetYRef.current - currentYRef.current;

      if (Math.abs(diff) < 0.15) {
        currentYRef.current = targetYRef.current;
        window.scrollTo(0, targetYRef.current);
        stopAnimation();
        return;
      }

      // Silky long-tail exponential damping (~0.085 per 60fps frame)
      const factor = 1 - Math.exp(-5.4 * dt);
      currentYRef.current += diff * factor;
      window.scrollTo(0, currentYRef.current);

      rafIdRef.current = requestAnimationFrame(tick);
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (
        document.body.style.overflow === 'hidden' ||
        document.documentElement.style.overflow === 'hidden'
      ) {
        return;
      }

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      if (delta === 0) return;
      if (isScrollableAncestor(e.target, delta)) return;

      e.preventDefault();

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      if (!isAnimatingRef.current) {
        currentYRef.current = window.scrollY;
        targetYRef.current = window.scrollY;
      }

      targetYRef.current = Math.max(0, Math.min(maxScroll, targetYRef.current + delta * 1.15));

      if (!isAnimatingRef.current) {
        isAnimatingRef.current = true;
        lastTime = performance.now();
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    const syncNativeControl = () => {
      if (isAnimatingRef.current) {
        stopAnimation();
      }
      currentYRef.current = window.scrollY;
      targetYRef.current = window.scrollY;
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Only stop inertia if dragging the native browser scrollbar on the viewport edge
      if (e.target === document.documentElement && e.clientX >= document.documentElement.clientWidth) {
        syncNativeControl();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.code === 'Space'
      ) {
        syncNativeControl();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    window.addEventListener('resize', syncNativeControl, { passive: true });

    return () => {
      stopAnimation();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', syncNativeControl);
    };
  }, []);

  return null;
};
