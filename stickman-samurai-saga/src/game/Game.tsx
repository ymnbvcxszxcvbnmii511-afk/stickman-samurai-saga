import React, { useState, useEffect, useRef } from 'react';
import { Stage, Graphics, Container, Text } from '@pixi/react';
import { LEVELS } from './levels';
import { drawStickman, StickmanState } from './Stickman';
import { motion, AnimatePresence } from 'framer-motion';

const GAME_WIDTH = 800;
const GAME_HEIGHT = 450;

export const Game = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [player, setPlayer] = useState<StickmanState>({
    x: 100,
    y: 350,
    vx: 0,
    vy: 0,
    facing: 1,
    animationFrame: 0,
    action: 'idle',
  });

  const level = LEVELS[currentLevel];
  const keys = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => keys.current[e.code] = true;
    const handleKeyUp = (e: KeyboardEvent) => keys.current[e.code] = false;
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Game Loop
  useEffect(() => {
    let frameId: number;
    const update = () => {
      setPlayer(prev => {
        let { x, y, vx, vy, facing, animationFrame, action } = prev;
        
        // Horizontal movement
        if (keys.current['ArrowRight'] || keys.current['KeyD']) {
          vx = 5;
          facing = 1;
          action = 'run';
        } else if (keys.current['ArrowLeft'] || keys.current['KeyA']) {
          vx = -5;
          facing = -1;
          action = 'run';
        } else {
          vx *= 0.8;
          if (Math.abs(vx) < 0.1) {
            vx = 0;
            action = 'idle';
          }
        }

        // Jump
        if ((keys.current['ArrowUp'] || keys.current['Space'] || keys.current['KeyW']) && y >= 350) {
          vy = -15;
          action = 'jump';
        }

        // Attack
        if (keys.current['KeyK'] || keys.current['KeyF']) {
          action = 'attack';
        }

        // Physics
        vy += level.gravity;
        x += vx;
        y += vy;

        // Ground constraint
        if (y > 350) {
          y = 350;
          vy = 0;
        }

        // Level boundary
        if (x > GAME_WIDTH) {
          if (currentLevel < LEVELS.length - 1) {
            setCurrentLevel(l => l + 1);
            x = 20;
          } else {
            x = GAME_WIDTH;
          }
        }
        if (x < 0) x = 0;

        return { x, y, vx, vy, facing, animationFrame: animationFrame + 1, action };
      });
      frameId = requestAnimationFrame(update);
    };
    update();
    return () => cancelAnimationFrame(frameId);
  }, [currentLevel, level.gravity]);

  return (
    <div className="relative group">
      <Stage width={GAME_WIDTH} height={GAME_HEIGHT} options={{ backgroundColor: parseInt(level.colors.sky.replace('#', '0x')) }}>
        <Container>
          {/* Background / Environment */}
          <Graphics
            draw={g => {
              g.clear();
              // Ground
              g.beginFill(parseInt(level.colors.ground.replace('#', '0x')));
              g.drawRect(0, 350, GAME_WIDTH, 100);
              g.endFill();

              // Level Specific Decorations
              g.lineStyle(1, 0xFFFFFF, 0.1);
              if (level.theme === 'Morning') {
                for(let i=0; i<10; i++) {
                  g.drawRect(i*100, 100, 5, 250); // Bamboo
                }
              } else if (level.theme === 'Night') {
                for(let i=0; i<5; i++) {
                  g.beginFill(0xEB0028, 0.3);
                  g.drawRect(i*200 + 50, 200, 20, 30); // Lanterns
                  g.endFill();
                }
              } else if (level.theme === 'Lava') {
                g.beginFill(0xFF4500, 0.2);
                g.drawRect(0, 340, GAME_WIDTH, 10);
                g.endFill();
              }

              // Atmosphere / Fog
              g.beginFill(parseInt(level.colors.fog.replace('#', '0x')), 0.2);
              g.drawRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
              g.endFill();
            }}
          />
          
          {/* Stickman */}
          <Graphics draw={g => drawStickman(g, player)} />
        </Container>
      </Stage>

      {/* Cinematic UI Overlay */}
      <div className="absolute inset-0 pointer-events-none p-8 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <motion.div 
            key={level.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="border-l-2 border-primary pl-4"
          >
            <div className="text-[10px] tracking-[0.4em] uppercase text-white/40 mb-1">Sector {level.id}</div>
            <div className="text-xl font-bold tracking-monumental text-white uppercase italic">{level.name}</div>
          </motion.div>
          
          <div className="flex flex-col items-end gap-2">
            <div className="h-1 w-48 bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-primary shadow-[0_0_10px_rgba(235,0,40,0.8)]"
                animate={{ width: `${(currentLevel + 1) * 10}%` }}
              />
            </div>
            <div className="text-[10px] tracking-widest text-white/20 uppercase">Sync Status: Stable</div>
          </div>
        </div>

        <div className="flex justify-between items-end">
          <div className="flex gap-4">
            <div className="w-12 h-12 border border-white/10 flex items-center justify-center backdrop-blur-sm">
              <div className="text-white font-bold italic">A</div>
            </div>
            <div className="w-12 h-12 border border-white/10 flex items-center justify-center backdrop-blur-sm">
              <div className="text-white font-bold italic">B</div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-primary font-bold text-4xl italic tracking-monumental drop-shadow-[0_0_10px_rgba(235,0,40,0.5)]">
              SHADOW-MODE
            </div>
            <div className="text-[10px] tracking-[0.2em] text-white/40 uppercase mt-1">Ready for Execution</div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {player.action === 'attack' && (
          <motion.div 
            initial={{ opacity: 0, scale: 2 }}
            animate={{ opacity: 0.1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  );
};
