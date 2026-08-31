'use client';
import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const move = (e) => { x.set(e.clientX - 12); y.set(e.clientY - 12); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <motion.img
        src="/public/work/wand.png"
        alt=""
        style={{ translateX: springX, translateY: springY }}
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] select-none"
    />
  );
}