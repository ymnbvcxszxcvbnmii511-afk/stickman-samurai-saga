import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sword, Play, Settings, Trophy, Shield } from 'lucide-react';
import { Game } from './game/Game';
import { LoadingScreen } from './components/LoadingScreen';

const MainMenu = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="relative h-screen w-full bg-background overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(235,0,40,0.05),transparent_70%)]" />
        <div className="absolute inset-0 bg-vignette opacity-80" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <Sword className="w-16 h-16 text-primary filter drop-shadow-[0_0_20px_rgba(235,0,40,0.5)]" />
        </motion.div>

        <h1 className="text-7xl md:text-9xl font-bold tracking-monumental text-foreground mb-4 uppercase italic">
          Stickman<span className="text-primary">Samurai</span>
        </h1>
        <p className="text-foreground/40 tracking-[0.4em] uppercase text-sm mb-12">
          The Shadow Saga • Act I
        </p>

        <div className="flex flex-col gap-4 w-full max-w-[280px]">
          <MenuButton onClick={onStart} icon={<Play size={20} />} label="Enter the Abyss" primary />
          <MenuButton icon={<Shield size={20} />} label="Dojo" />
          <MenuButton icon={<Trophy size={20} />} label="Legendary Feats" />
          <MenuButton icon={<Settings size={20} />} label="Codex" />
        </div>
      </motion.div>

      <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end z-10">
        <div className="text-foreground/20 text-[10px] tracking-widest uppercase">
          Build v0.4.2 // Monzed Labs
        </div>
        <div className="flex gap-8 text-foreground/40 text-[10px] tracking-widest uppercase">
          <span>Terms of Bushido</span>
          <span>Privacy</span>
        </div>
      </div>
    </div>
  );
};

const MenuButton = ({ label, icon, onClick, primary = false }: any) => (
  <motion.button
    whileHover={{ scale: 1.02, backgroundColor: primary ? "rgb(235,0,40)" : "rgba(255,255,255,0.05)" }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`
      flex items-center justify-center gap-3 py-4 px-8 rounded-sm transition-colors duration-300
      tracking-[0.2em] uppercase text-xs font-semibold
      ${primary ? 'bg-primary text-foreground' : 'bg-transparent text-foreground/60 border border-foreground/10'}
    `}
  >
    {icon}
    {label}
  </motion.button>
);

export default function App() {
  const [gameState, setGameState] = useState<'menu' | 'loading' | 'playing'>('menu');

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <AnimatePresence mode="wait">
        {gameState === 'menu' && (
          <MainMenu key="menu" onStart={() => setGameState('loading')} />
        )}
        {gameState === 'loading' && (
          <LoadingScreen key="loading" onComplete={() => setGameState('playing')} />
        )}
        {gameState === 'playing' && (
          <motion.div 
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-screen w-full flex items-center justify-center bg-black"
          >
            <Game />
            <button 
              onClick={() => setGameState('menu')}
              className="absolute top-8 left-8 text-foreground/20 hover:text-foreground/60 transition-colors uppercase text-[10px] tracking-widest z-50"
            >
              Back to Void
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
