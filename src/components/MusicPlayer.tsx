import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: 'Cyber Drift',
    artist: 'AI.Gen',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: 'text-neon-pink',
  },
  {
    id: 2,
    title: 'Neon Nights',
    artist: 'Neural Vibes',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: 'text-neon-blue',
  },
  {
    id: 3,
    title: 'Digital Horizon',
    artist: 'Syntax Error',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: 'text-neon-green',
  },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.url);
      audioRef.current.loop = true;
    } else {
      const wasPlaying = !audioRef.current.paused;
      audioRef.current.src = currentTrack.url;
      if (wasPlaying || isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Clean up
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const skipNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const skipPrev = () => {
    setCurrentTrackIndex((prev) => (prev === 0 ? TRACKS.length - 1 : prev - 1));
    setIsPlaying(true);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="flex flex-col h-full justify-center space-y-6 w-full">
      
      {/* Queue Section */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-l-2 border-cyan-500 pl-3">Queue</h3>
        <div className="space-y-2">
          {TRACKS.map((t, idx) => {
            const isActive = idx === currentTrackIndex;
            return (
              <div 
                key={t.id} 
                className={`p-3 border rounded flex items-center gap-3 transition-colors ${
                  isActive 
                    ? 'bg-cyan-500/10 border-cyan-500/30' 
                    : 'bg-zinc-900/50 border-zinc-800 opacity-60'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isActive && isPlaying ? 'bg-cyan-500 animate-pulse' : 'bg-zinc-700'}`}></div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-xs font-bold truncate text-white">{t.title}</p>
                  <p className="text-[10px] text-zinc-500">{t.artist}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-800 hidden xl:block">
        <div className="flex justify-between text-[10px] text-zinc-500 uppercase tracking-tighter mb-2">
          <span>Complexity</span>
          <span className="text-cyan-400">Hard</span>
        </div>
        <div className="w-full h-1 bg-zinc-800 rounded-full">
          <div className="w-[75%] h-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]"></div>
        </div>
      </div>

      {/* Dock Controller */}
      <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-2xl p-4 flex flex-col items-center shadow-2xl mt-4">
        <div className="flex items-center justify-between w-full mb-4">
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate tracking-tight text-white">{currentTrack.title}</p>
            <p className="text-xs text-zinc-400 uppercase">{currentTrack.artist}</p>
          </div>
          <button onClick={toggleMute} className="text-zinc-500 hover:text-white transition-colors">
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-6 mb-4">
          <button onClick={skipPrev} className="text-zinc-500 hover:text-white transition-colors"><SkipBack size={20} /></button>
          <button 
            onClick={togglePlay} 
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="translate-x-[1px]" />}
          </button>
          <button onClick={skipNext} className="text-zinc-500 hover:text-white transition-colors"><SkipForward size={20} /></button>
        </div>

        <div className="w-full flex items-center gap-3">
          <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden relative">
            <div 
              className={`absolute left-0 top-0 h-full bg-cyan-400 w-[50%] ${isPlaying ? 'animate-[pulse_2s_ease-in-out_infinite]' : ''}`} 
            ></div>
          </div>
        </div>
      </div>

    </div>
  );
}
