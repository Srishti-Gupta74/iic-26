'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  animationFrom?: { opacity: number; transform: string };
  animationTo?: { opacity: number; transform: string };
  easing?: [number, number, number, number];
  threshold?: number;
  rootMargin?: string;
  textAlign?: 'left' | 'right' | 'center' | 'justify';
}

export function SplitText({
  text,
  className = '',
  delay = 40,
  animationFrom = { opacity: 0, transform: 'translate3d(0,25px,0)' },
  animationTo = { opacity: 1, transform: 'translate3d(0,0,0)' },
  textAlign = 'left',
}: SplitTextProps) {
  const words = text.split(' ');

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: delay / 1000, delayChildren: 0.04 * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: animationTo.opacity,
      y: 0,
      transition: {
        type: 'spring',
        damping: 18,
        stiffness: 220,
      },
    },
    hidden: {
      opacity: animationFrom.opacity,
      y: 25,
    },
  };

  return (
    <motion.div
      style={{ display: 'flex', flexWrap: 'wrap', textAlign }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          key={index}
          style={{ marginRight: '0.28em', display: 'inline-block' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
