import React from 'react';
import { motion } from 'framer-motion';

const blobs = [
  { color: '#f7b7d6', size: 340, x: '5%', y: '10%', duration: 14, delay: 0, opacity: 0.18 },
  { color: '#e8b4f8', size: 260, x: '80%', y: '5%', duration: 11, delay: 2, opacity: 0.14 },
  { color: '#ffd6e7', size: 200, x: '60%', y: '70%', duration: 16, delay: 4, opacity: 0.12 },
  { color: '#f9c6df', size: 150, x: '20%', y: '80%', duration: 12, delay: 6, opacity: 0.16 },
];

export default function FloatingBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: b.x,
            top: b.y,
            background: `radial-gradient(circle at 40% 40%, ${b.color}, transparent 70%)`,
            opacity: b.opacity,
            filter: `blur(${b.size * 0.15}px)`,
          }}
          animate={{
            x: [0, 30, -20, 15, 0],
            y: [0, -25, 18, -12, 0],
            scale: [1, 1.15, 0.9, 1.1, 1],
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: b.delay,
          }}
        />
      ))}
    </div>
  );
}