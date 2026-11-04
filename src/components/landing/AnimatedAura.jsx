import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedAura({ 
  className = "", 
  color = "#f7b7d6", 
  size = 400,
  opacity = 0.08,
  duration = 7,
  delay = 0
}) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 40% 40%, ${color} 0%, ${color}88 30%, transparent 70%)`,
        opacity: opacity,
        filter: `blur(${Math.round(size * 0.12)}px)`,
      }}
      animate={{
        scale: [1, 1.18, 0.95, 1.12, 1],
        opacity: [opacity, opacity * 1.4, opacity * 0.8, opacity * 1.2, opacity],
        x: [0, 20, -15, 10, 0],
        y: [0, -15, 20, -10, 0],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
    />
  );
}