import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, Disc, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "NEURAL_DREAMS.SYS",
    artist: "VOID_SYNTH",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "CYBER_WASTE.LOG",
    artist: "NULL_POINTER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "DIGITAL_HORIZON.EXE",
    artist: "ROOT_ACCESS",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-md p-4 bg-black border-4 border-glitch-magenta shadow-[8px_8px_0_var(--color-glitch-cyan)]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />
      
      <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <motion.div
            animate={{ 
              rotate: isPlaying ? 360 : 0,
              scale: isPlaying ? [1, 1.05, 1] : 1
            }}
            transition={{ 
              rotate: { duration: 4, repeat: Infinity, ease: "linear" },
              scale: { duration: 0.2, repeat: Infinity }
            }}
            className="w-16 h-16 border-2 border-glitch-cyan flex items-center justify-center bg-black overflow-hidden"
          >
            <Terminal size={32} className="text-glitch-cyan" />
          </motion.div>
        </div>
        
        <div className="flex-1 overflow-hidden">
          <h3 className="font-pixel text-[10px] text-glitch-cyan glitch-text truncate">
            {currentTrack.title}
          </h3>
          <p className="font-terminal text-glitch-magenta text-xs mt-1 uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-4 w-full bg-glitch-cyan/10 border border-glitch-cyan relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-glitch-magenta"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center font-pixel text-[8px] text-white mix-blend-difference">
            {Math.floor(progress)}%_SYNC
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={skipBackward}
              className="pixel-button text-[8px] p-1"
            >
              PREV
            </button>
            
            <button
              onClick={togglePlay}
              className="pixel-button-magenta text-[8px] p-2 text-black font-bold"
            >
              {isPlaying ? 'HALT' : 'EXEC'}
            </button>
            
            <button 
              onClick={skipForward}
              className="pixel-button text-[8px] p-1"
            >
              NEXT
            </button>
          </div>

          <div className="flex items-center gap-2 text-glitch-cyan/60 font-terminal text-[10px]">
            VOL_LVL
            <div className="w-12 h-2 bg-glitch-cyan/20 border border-glitch-cyan">
              <div className="w-3/4 h-full bg-glitch-cyan" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t-2 border-dashed border-glitch-cyan/30">
        <div className="font-pixel text-[8px] text-glitch-magenta mb-2">QUEUE_DATA:</div>
        <div className="space-y-1">
          {TRACKS.map((track, idx) => (
            <div 
              key={track.id}
              className={`font-terminal text-xs flex justify-between items-center p-1 ${idx === currentTrackIndex ? 'bg-glitch-cyan text-black' : 'text-glitch-cyan/40'}`}
            >
              <span>[{idx}] {track.title}</span>
              {idx === currentTrackIndex && isPlaying && (
                <span className="animate-pulse">RUNNING</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
