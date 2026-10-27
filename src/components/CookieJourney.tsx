import { useEffect, useRef } from 'react';
import { Cookie } from './Artwork';

/** One persistent cookie travels between measured layout anchors. */
export function CookieJourney({ enabled }: { enabled: boolean }) {
  const cookie = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!enabled) return;
    const source = document.querySelector<HTMLElement>('.main-cookie');
    const target = document.querySelector<HTMLElement>('.cookie-landing');
    const track = document.querySelector<HTMLElement>('.cover-track');
    if (!source || !target || !track || !cookie.current) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const start = source.getBoundingClientRect();
      const end = target.getBoundingClientRect();
      const hero = track.getBoundingClientRect();
      // Start before the sticky hero releases; finish with the recipe in view.
      const remaining = hero.bottom - innerHeight;
      const distance = end.top + end.height / 2 - remaining - innerHeight * .52;
      const progress = Math.max(0, Math.min(1, (.25 * innerHeight - remaining) / Math.max(1, distance + .25 * innerHeight)));
      const eased = progress * progress * (3 - 2 * progress);
      const heroProgress = Math.max(0, Math.min(1, -hero.top / Math.max(1, hero.height - innerHeight)));
      const travel = innerHeight <= 740 ? 80 : innerWidth <= 700 ? 100 : Math.min(innerHeight * .17, 140);
      const sourceY = start.top + start.height / 2 + Math.max(0, -remaining) + (heroProgress - .4) * travel;
      // Move sideways early so the downward path clears the centered caption.
      const x = start.left + start.width / 2 + (end.left + end.width / 2 - start.left - start.width / 2) * Math.sin(eased * Math.PI / 2);
      const y = sourceY + (end.top + end.height / 2 - sourceY) * eased;
      const size = start.width + (end.width - start.width) * eased;
      cookie.current!.style.transform = `translate3d(${x - 170}px,${y - 170}px,0) rotate(${-10 * eased}deg) scale(${size / 340})`;
      cookie.current!.dataset.progress = progress.toFixed(4);
      document.documentElement.classList.add('cookie-journey-ready');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(track); observer.observe(target);
    document.documentElement.classList.add('cookie-journey-ready');
    update();
    return () => {
      removeEventListener('scroll', schedule); removeEventListener('resize', schedule);
      observer.disconnect(); cancelAnimationFrame(frame);
      document.documentElement.classList.remove('cookie-journey-ready');
    };
  }, [enabled]);
  return enabled ? <div ref={cookie} className="journey-cookie" aria-hidden="true"><Cookie /></div> : null;
}
