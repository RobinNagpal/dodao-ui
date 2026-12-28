'use client';

import { useEffect, useState } from 'react';

/**
 * True while the page is scrolled so far that the element with `elementId` has
 * gone entirely above the top of the viewport; false again once the user
 * scrolls back to it (or while the element isn't on the page).
 *
 * The element is looked up on every check rather than once, so one that
 * renders after this component mounts is still found. One passive scroll
 * listener, throttled to one check per animation frame; React skips the
 * re-render when the answer hasn't changed.
 */
export function useScrolledPast(elementId: string): boolean {
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    let frame = 0;

    const check = () => {
      frame = 0;
      const element = document.getElementById(elementId);
      setScrolledPast(element ? element.getBoundingClientRect().bottom < 0 : false);
    };
    const scheduleCheck = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck);
    return () => {
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [elementId]);

  return scrolledPast;
}
