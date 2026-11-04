import React from 'react';
import { motion } from 'framer-motion';

export default function AuraDivider() {
  return (
    <div className="relative flex items-center justify-center h-48 overflow-hidden bg-white">
      {/* Outer ring */}
      <motion.div
        className="absolute rounded-full border border-[#f7b7d6]/25"
        style={{ width: 220, height: 220 }}
        animate={{ rotate: 360, scale: [1, 1.04, 1] }}
        transition={{ rotate: { duration: 28, repeat: Infinity, ease: 'linear' }, scale: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
      />
      {/* Middle ring */}
      <motion.div
        className="absolute rounded-full border border-[#f46da0]/18"
        style={{ width: 160, height: 160 }}
        animate={{ rotate: -360, scale: [1, 1.07, 1] }}
        transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}
      />
      {/* Dashed inner */}
      <motion.div
        className="absolute rounded-full"
        style={{ width: 110, height: 110, border: '1px dashed rgba(244,109,160,0.2)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      />
      {/* Glow layers */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 200,
          height: 200,
          background: 'radial-gradient(circle, rgba(247,183,214,0.22) 0%, transparent 70%)',
          filter: 'blur(28px)',
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 110,
          height: 110,
          background: 'radial-gradient(circle, rgba(244,109,160,0.3) 0%, transparent 70%)',
          filter: 'blur(16px)',
        }}
        animate={{ scale: [1, 1.22, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />
      {/* Orbiting dot */}
      <motion.div
        className="absolute"
        style={{ width: 220, height: 220 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute w-1.5 h-1.5 rounded-full bg-[#f46da0]/70"
          style={{ top: 0, left: '50%', translateX: '-50%' }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
      {/* Center */}
      <motion.div
        className="relative z-10 w-3 h-3 rounded-full bg-[#f46da0]/55"
        style={{ boxShadow: '0 0 14px 4px rgba(244,109,160,0.28)' }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}