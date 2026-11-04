import React from 'react';
import { motion } from 'framer-motion';

export default function SectionDivider() {
  return (
    <div className="h-14 flex items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        viewport={{ once: true, margin: '-50px 0px -50px 0px' }}
        className="flex items-center gap-2"
      >
        <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#f7b7d6]/40" />
        <div className="text-[#f7b7d6] text-base">✦</div>
        <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#f7b7d6]/40" />
      </motion.div>
    </div>
  );
}