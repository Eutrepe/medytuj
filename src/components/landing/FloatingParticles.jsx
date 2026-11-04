import React from 'react';
import { motion } from 'framer-motion';

const particles = [
  { size: 4, x: '15%', y: '20%', duration: 6, delay: 0 },
  { size: 3, x: '80%', y: '15%', duration: 8, delay: 1 },
  { size: 5, x: '65%', y: '70%', duration: 7, delay: 2 },
  { size: 3, x: '25%', y: '75%', duration: 9, delay: 0.5 },
  { size: 4, x: '50%', y: '10%', duration: 6.5, delay: 1.5 },
  { size: 2, x: '90%', y: '50%', duration: 8, delay: 3 },
  { size: 3, x: '10%', y: '55%', duration: 7.5, delay: 2.5 },
  { size: 5, x: '70%', y: '35%', duration: 6, delay: 4 },
  { size: 2, x: '40%', y: '85%', duration: 9, delay: 1 },
  { size: 4, x: '55%', y: '45%', duration: 7, delay: 3.5 },
];

export default function FloatingParticles({ color = "#f46da0", count = 10 }) {
  return (
    <>
      {particles.slice(0, count).map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: p.x,
            top: p.y,
            backgroundColor: color,
            boxShadow: `0 0 ${p.size * 3}px ${color}`,
          }}
          animate={{
            y: [0, -20, 10, -15, 0],
            x: [0, 10, -8, 5, 0],
            opacity: [0.3, 0.8, 0.4, 0.9, 0.3],
            scale: [1, 1.3, 0.8, 1.2, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </>
  );
}