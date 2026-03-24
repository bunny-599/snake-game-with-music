import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, AlertTriangle, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      {/* Glitch Overlays */}
      <div className="scanline" />
      <div className="static-noise" />
      
      <header className="mb-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-4 mb-4">
            <AlertTriangle className="text-glitch-magenta animate-pulse" size={40} />
            <h1 className="font-pixel text-3xl md:text-5xl tracking-tighter glitch-text">
              VOID_RUNNER
            </h1>
            <AlertTriangle className="text-glitch-magenta animate-pulse" size={40} />
          </div>
          <div className="bg-glitch-cyan text-black font-pixel text-[10px] px-4 py-1 mb-2">
            STATUS: UNSTABLE // SECTOR_7
          </div>
          <p className="font-terminal text-glitch-cyan text-sm uppercase tracking-[0.5em] opacity-50">
            Neural Interface Protocol v.0.9.2
          </p>
        </motion.div>
      </header>

      <main className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-12 max-w-7xl w-full">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="order-2 lg:order-1"
        >
          <div className="mb-2 font-pixel text-[8px] text-glitch-magenta flex items-center gap-2">
            <Activity size={12} /> AUDIO_BUFFER_STREAM
          </div>
          <MusicPlayer />
        </motion.div>

        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="order-1 lg:order-2"
        >
          <div className="mb-2 font-pixel text-[8px] text-glitch-cyan flex items-center gap-2">
            <Cpu size={12} /> LOGIC_CORE_INTERFACE
          </div>
          <SnakeGame />
        </motion.div>

        <aside className="order-3 hidden xl:block w-72 p-6 bg-black border-2 border-glitch-cyan/30 font-terminal">
          <h4 className="font-pixel text-[8px] text-glitch-cyan mb-6">TERMINAL_OUTPUT</h4>
          <div className="space-y-6 text-[12px]">
            <div className="space-y-1">
              <div className="flex justify-between text-glitch-magenta">
                <span>MEM_USAGE</span>
                <span>88.4%</span>
              </div>
              <div className="w-full h-2 bg-glitch-magenta/10 border border-glitch-magenta">
                <motion.div 
                  animate={{ width: ["10%", "90%", "85%"] }} 
                  transition={{ repeat: Infinity, duration: 5 }}
                  className="h-full bg-glitch-magenta" 
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-glitch-cyan flex items-center gap-2">
                <span className="w-2 h-2 bg-glitch-cyan animate-ping" />
                UPLINK_ESTABLISHED
              </div>
              <p className="text-white/30 text-[10px] leading-tight">
                {">"} TRACING_HOPS...<br/>
                {">"} ENCRYPTING_PACKETS...<br/>
                {">"} BYPASSING_FIREWALL...<br/>
                {">"} ACCESS_GRANTED.
              </p>
            </div>

            <div className="pt-4 border-t border-glitch-cyan/20">
              <div className="text-glitch-magenta mb-2">THREAT_LEVEL: CRITICAL</div>
              <div className="grid grid-cols-4 gap-1">
                {[...Array(16)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      backgroundColor: Math.random() > 0.5 ? "#ff00ff" : "#00ffff",
                      opacity: [0.1, 0.8, 0.1]
                    }}
                    transition={{ delay: i * 0.05, repeat: Infinity, duration: 0.5 }}
                    className="h-4 w-full"
                  />
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>

      <footer className="mt-16 font-terminal text-[12px] text-white/20 uppercase tracking-[0.3em] relative z-10">
        [SYSTEM_ID: 0xDEADBEEF] // [LOC: UNKNOWN] // [TIME: {new Date().toLocaleTimeString()}]
      </footer>
    </div>
  );
}
