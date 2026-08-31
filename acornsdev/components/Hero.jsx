'use client';

import { motion } from 'framer-motion';

// A staggered page-load sequence: each line/element animates in with a delay
// based on its index. This is the core Framer Motion pattern you'll reuse
// everywhere — a "container" variant that staggers its "child" variants.
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <motion.section
      className="min-h-screen flex flex-col justify-center px-8 md:px-16"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.p variants={item} className="uppercase tracking-widest text-sm text-accent mb-4">
        Character Design · Storyboards · Illustration
      </motion.p>
      <motion.h1 variants={item} className="font-display text-5xl md:text-8xl leading-[0.95] mb-6">
        Your Name
      </motion.h1>
      <motion.p variants={item} className="max-w-xl text-lg text-ink/70">
        Portfolio of character design, storyboard art, portraits, and landscape
        illustration for film, games, and publishing.
      </motion.p>
    </motion.section>
  );
}
