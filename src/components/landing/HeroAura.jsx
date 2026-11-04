import React from 'react';
import { motion } from 'framer-motion';

export default function HeroAura() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">

      {/* Outer slow rotating ring */}
      <motion.div
        className="absolute rounded-full border border-[#f7b7d6]/20"
        style={{ width: 520, height: 520 }}
        animate={{ rotate: 360, scale: [1, 1.04, 1] }}
        transition={{ rotate: { duration: 30, repeat: Infinity, ease: 'linear' }, scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' } }}
      />

      {/* Second rotating ring — opposite direction */}
      <motion.div
        className="absolute rounded-full border border-[#f46da0]/15"
        style={{ width: 400, height: 400 }}
        animate={{ rotate: -360, scale: [1, 1.06, 1] }}
        transition={{ rotate: { duration: 22, repeat: Infinity, ease: 'linear' }, scale: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}
      />

      {/* Dashed inner ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 300,
          height: 300,
          border: '1px dashed rgba(244,109,160,0.18)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />

      {/* Large ambient glow — layer 1 */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 480,
          height: 480,
          background: 'radial-gradient(circle, rgba(247,183,214,0.22) 0%, rgba(247,183,214,0.08) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Mid glow — layer 2 */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(244,109,160,0.28) 0%, rgba(244,109,160,0.06) 50%, transparent 75%)',
          filter: 'blur(24px)',
        }}
        animate={{ scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Inner bright core */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 140,
          height: 140,
          background: 'radial-gradient(circle, rgba(244,109,160,0.45) 0%, rgba(247,183,214,0.15) 60%, transparent 80%)',
          filter: 'blur(12px)',
        }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* Orbiting dot 1 */}
      <motion.div
        className="absolute"
        style={{ width: 520, height: 520 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-[#f46da0]/70"
          style={{ top: 0, left: '50%', translateX: '-50%' }}
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Orbiting dot 2 — opposite */}
      <motion.div
        className="absolute"
        style={{ width: 400, height: 400 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        <motion.div
          className="absolute w-1.5 h-1.5 rounded-full bg-[#f7b7d6]"
          style={{ top: 0, left: '50%', translateX: '-50%' }}
          animate={{ scale: [1, 2, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        />
      </motion.div>

      {/* Orbiting dot 3 */}
      <motion.div
        className="absolute"
        style={{ width: 300, height: 300 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear', delay: 2 }}
      >
        <motion.div
          className="absolute w-1 h-1 rounded-full bg-[#f46da0]/50"
          style={{ top: 0, left: '50%', translateX: '-50%' }}
        />
      </motion.div>

      {/* Center pulse */}
      <motion.div
        className="relative z-10 w-5 h-5 rounded-full bg-[#f46da0]/60"
        style={{ boxShadow: '0 0 20px 6px rgba(244,109,160,0.3)' }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}