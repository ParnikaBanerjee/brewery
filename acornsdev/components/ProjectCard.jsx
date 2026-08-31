'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

// whileInView animates an element the first time it scrolls into the
// viewport — this is what gives a portfolio grid that "reveals as you
// scroll" feel without wiring up your own IntersectionObserver.
export default function ProjectCard({ title, category, imageSrc }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl bg-ink/5"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <motion.div
        className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-ink/80 to-transparent text-paper"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <p className="text-xs uppercase tracking-widest text-accent">{category}</p>
        <h3 className="font-display text-xl">{title}</h3>
      </motion.div>
    </motion.div>
  );
}
