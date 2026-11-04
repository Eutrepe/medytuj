import React from 'react';
import { motion } from 'framer-motion';

const auras = [
  { x: '20%', y: '15%', size: 500, color: '#f7b7d6', duration: 12, delay: 0 },
  { x: '65%', y: '10%', size: 420, color: '#e8b4f8', duration: 16, delay: 3 },
  { x: '10%', y: '60%', size: 380, color: '#ffd6e7', duration: 14, delay: 6 },
  { x: '70%', y: '60%', size: 460, color: '#f7b7d6', duration: 18, delay: 2 },
  { x: '40%', y: '40%', size: 600, color: '#fce4f3', duration: 20, delay: 4 },
];

export default function PulsingBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {auras.map((a, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: a.x,
            top: a.y,
            width: a.size,
            height: a.size,
            background: `radial-gradient(circle, ${a.color} 0%, transparent 70%)`,
            filter: 'blur(80px)',
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.2, 0.95, 1.15, 1],
            opacity: [0.06, 0.1, 0.05, 0.09, 0.06],
          }}
          transition={{
            duration: a.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: a.delay,
          }}
        />
      ))}
    </div>
  );
}