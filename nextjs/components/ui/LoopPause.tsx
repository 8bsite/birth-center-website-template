'use client';

import { useEffect } from 'react';

/**
 * Pauses the looping animations of a section while they are off screen.
 * Renders nothing: the loops are marked data-loop and the motion kit owns their markup, so the class is toggled in place.
 */
export default function LoopPause({ scope }: { scope: string }) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-paused', !entry.isIntersecting)));
    document.querySelectorAll(`${scope} [data-loop]`).forEach(loop => observer.observe(loop));
    return () => observer.disconnect();
  }, [scope]);
  return null;
}
