import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const QUOTES = [
  "The sword should be a weapon of justice.",
  "True victory is victory over oneself.",
  "In the mind of the beginner there are many possibilities.",
  "Fall seven times, stand up eight.",
  "The shadow knows no fear, only the edge."
];

export const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [quote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  useEffect(() => {
    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center p-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="text-center"
      >
        <div className="w-1 bg-primary h-12 mx-auto mb-8 animate-bounce" />
        <p className="text-white text-xs tracking-[0.5em] uppercase mb-4 opacity-40">Loading Level</p>
        <h2 className="text-white italic text-xl tracking-monumental mb-12">"{quote}"</h2>
        
        <div className="flex gap-1 justify-center">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="h-[2px] w-8 bg-primary/20"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
