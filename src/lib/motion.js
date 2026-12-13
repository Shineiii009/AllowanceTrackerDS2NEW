import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = 100;
      let current = ids[0];
      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;
        if (element.getBoundingClientRect().top <= line) current = id;
      });
      setActive((previous) => (previous === current ? previous : current));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', measure);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', measure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids]);
  return active;
}

let scrollTriggerRegistered = false;

export function usePageMotion(rootRef) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return undefined;
    if (!scrollTriggerRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerRegistered = true;
    }

    const cleanups = [];
    const context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element, index) => {
        gsap.from(element, {
          y: 16,
          duration: 0.55,
          delay: (index % 4) * 0.04,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      const parallax = root.querySelector('[data-parallax]');
      if (parallax) {
        gsap.to(parallax, {
          y: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      gsap.utils.toArray('[data-hover]').forEach((element) => {
        const enter = () => gsap.to(element, { y: -3, duration: 0.22, overwrite: 'auto' });
        const leave = () => gsap.to(element, { y: 0, duration: 0.22, overwrite: 'auto' });
        element.addEventListener('mouseenter', enter);
        element.addEventListener('mouseleave', leave);
        cleanups.push(() => {
          element.removeEventListener('mouseenter', enter);
          element.removeEventListener('mouseleave', leave);
        });
      });
    }, root);

    const onClick = (event) => {
      const button = event.target.closest('[data-pulse]');
      if (!button || !root.contains(button)) return;
      gsap.fromTo(button, { scale: 0.98 }, { scale: 1, duration: 0.16, overwrite: 'auto' });
    };
    root.addEventListener('click', onClick);

    return () => {
      root.removeEventListener('click', onClick);
      cleanups.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, [reduced, rootRef]);
}
