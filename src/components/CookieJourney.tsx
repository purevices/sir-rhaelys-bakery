import { useEffect, useRef } from 'react';
import { Cookie } from './Artwork';

/** A single cookie travels from the hero through each measured scene. */
export function CookieJourney({ enabled }: { enabled: boolean }) {
  const cookie = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!enabled || !cookie.current) return;
    const track = document.querySelector<HTMLElement>('.cover-track');
    if (!track) return;
    let frame = 0;
    const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
    const update = () => {
      frame = 0;
      const hero = track.getBoundingClientRect();
      const stops = Array.from(document.querySelectorAll<HTMLElement>('[data-cookie-stop]'));
      const heroHeight = innerHeight;
      const sourceSize = innerWidth <= 700 ? 320 : innerHeight <= 760 ? 330 : 400;
      const startY = hero.top + scrollY + heroHeight * .47;
      const startX = innerWidth / 2;
      const points = [
        { x:startX, y:startY, size:sourceSize, at:0 },
        ...stops.map((el) => {
          const rect = el.getBoundingClientRect();
          const x = rect.left + rect.width / 2;
          const y = rect.top + scrollY + rect.height / 2;
          const size = el.hasAttribute('data-cookie-small')
            ? clamp(Math.min(rect.width, rect.height) * .72, innerWidth <= 700 ? 68 : 78, 98)
            : clamp(Math.min(rect.width, rect.height) * .55, innerWidth <= 700 ? 86 : 92, 165);
          const landingY = Number(el.dataset.cookieY) || .52;
          return { x, y, size, at:Math.max(0, y - heroHeight * landingY) };
        }),
      ];
      let from = points[0];
      let to = points[1] ?? from;
      for (let i=0;i<points.length-1;i++) {
        if (scrollY >= points[i].at) { from=points[i]; to=points[i+1]; }
      }
      const amount = to.at === from.at ? 1 : clamp((scrollY-from.at)/(to.at-from.at),0,1);
      const ease = amount*amount*(3-2*amount);
      const x = from.x+(to.x-from.x)*ease;
      const y = from.y+(to.y-from.y)*ease-scrollY;
      const size = from.size+(to.size-from.size)*ease;
      const angle = (from===points[0] ? 0 : -7)+(to===points[0] ? 0 : 7)*ease;
      cookie.current!.style.transform=`translate3d(${x-size/2}px,${y-size/2}px,0) rotate(${angle}deg)`;
      cookie.current!.style.width=`${size}px`;
      cookie.current!.style.height=`${size}px`;
      cookie.current!.dataset.progress=amount.toFixed(4);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    document.documentElement.classList.add('cookie-journey-ready');
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',schedule);
    const observer=new ResizeObserver(schedule);
    observer.observe(track);
    document.querySelectorAll('[data-cookie-stop]').forEach(el=>observer.observe(el));
    update();
    return ()=>{
      removeEventListener('scroll',schedule);removeEventListener('resize',schedule);
      observer.disconnect();cancelAnimationFrame(frame);
      document.documentElement.classList.remove('cookie-journey-ready');
    };
  },[enabled]);
  return enabled?<div ref={cookie} className="journey-cookie" aria-hidden="true"><Cookie/></div>:null;
}
