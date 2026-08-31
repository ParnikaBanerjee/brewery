'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// GSAP + ScrollTrigger is the go-to combo when you want an animation whose
// progress is literally tied to scroll position (a headline that scales up
// as you scroll past it, an image that pins and pans, etc.) — things
// Framer Motion's whileInView can't easily scrub frame-by-frame.
gsap.registerPlugin(ScrollTrigger);

export default function GsapReveal({ children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 0.85, opacity: 0.3 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert(); // cleanup on unmount
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
