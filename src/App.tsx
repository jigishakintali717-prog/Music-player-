/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col items-center justify-between p-4 xl:p-8 relative selection:bg-cyan-500/30">
      
      {/* Header Section */}
      <header className="w-full max-w-[1024px] flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-800 pb-4 gap-4 md:gap-0">
        <div className="flex flex-col">
          <span className="text-cyan-500 font-mono text-xs tracking-[0.3em] uppercase mb-1">System Active</span>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            Synth<span className="text-cyan-500">Tracker</span>
          </h1>
        </div>
        <div id="score-portal" className="flex items-center justify-end min-h-[60px]" />
      </header>

      {/* Main Layout */}
      <main className="flex-1 w-full max-w-[1024px] grid grid-cols-1 xl:grid-cols-[240px_1fr_240px] gap-8 py-8 items-center">
        
        {/* Left Sidebar: Playlist */}
        <section className="flex flex-col h-full justify-center space-y-6">
          <MusicPlayer />
        </section>

        {/* Center: Snake Game Canvas */}
        <section className="relative flex items-center justify-center">
          <SnakeGame />
        </section>

        {/* Right Sidebar: Stats & Controls (Static Aesthetic) */}
        <section className="hidden xl:flex flex-col h-full justify-center space-y-8">
          <div className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-xl">
            <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4">Visualizer</h4>
            <div className="flex items-end gap-1 h-12">
              <div className="w-1 h-[40%] bg-cyan-500"></div>
              <div className="w-1 h-[70%] bg-cyan-400"></div>
              <div className="w-1 h-[90%] bg-pink-500"></div>
              <div className="w-1 h-[60%] bg-pink-400"></div>
              <div className="w-1 h-[30%] bg-zinc-700"></div>
              <div className="w-1 h-[50%] bg-cyan-500"></div>
              <div className="w-1 h-[80%] bg-cyan-400"></div>
              <div className="w-1 h-[100%] bg-pink-500"></div>
              <div className="w-1 h-[70%] bg-pink-400"></div>
              <div className="w-1 h-[40%] bg-zinc-700"></div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4">Instructions</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-zinc-900 p-2 text-center rounded border border-zinc-800">
                <p className="text-[10px] text-zinc-500 mb-1 uppercase">Move</p>
                <p className="text-xs font-mono">WASD</p>
              </div>
              <div className="bg-zinc-900 p-2 text-center rounded border border-zinc-800">
                <p className="text-[10px] text-zinc-500 mb-1 uppercase">Pause</p>
                <p className="text-xs font-mono">SPACE</p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
