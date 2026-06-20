// src/App.jsx
import React, { useState } from 'react';
import MusicPlayer from './sections/MusicPlayer'; // Sesuaikan path folder projekmu
import { trackList } from "./components/tracks";
function App() {
  // State utama ditaruh di sini agar bisa dipakai bareng-bareng
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Fungsi pas kartu lagu diklik di halaman utama
  const handleSelectTrack = (index) => {
    setCurrentIndex(index);
    setIsPlaying(true); // Otomatis langsung play pas diklik
  };

  return (
    <div className="h-screen bg-black text-white font-sans flex flex-col overflow-hidden">
      
      {/* BAGIAN ATAS: SIDEBAR + MAIN CONTENT */}
      <div className="flex flex-1 overflow-hidden p-2 gap-2">
        
        {/* 1. SIDEBAR (Kiri) */}
        <aside className="w-64 bg-[#121212] rounded-lg p-5 flex flex-col gap-6 hidden md:flex">
          <div className="flex flex-col gap-4 text-gray-400 font-bold text-sm">
            <button className="flex items-center gap-4 hover:text-white transition duration-200">
              <span className="text-xl">🏠</span> Home
            </button>
            <button className="flex items-center gap-4 hover:text-white transition duration-200">
              <span className="text-xl">🔍</span> Search
            </button>
          </div>
          <div className="flex-1 bg-[#121212] rounded-lg text-gray-400 font-bold text-sm">
            <button className="flex items-center gap-4 hover:text-white transition duration-200 mb-4">
              <span className="text-xl">📚</span> Your Library
            </button>
            <div className="bg-[#242424] p-4 rounded-xl text-white font-normal flex flex-col gap-2">
              <p className="font-semibold text-sm">Create your first playlist</p>
              <p className="text-xs text-gray-400">It's easy, we'll help you</p>
              <button className="bg-white text-black font-bold text-xs rounded-full px-4 py-2 mt-2 w-max hover:scale-105 transition">Create playlist</button>
            </div>
          </div>
        </aside>

        {/* 2. MAIN CONTENT (Tengah) */}
        <main className="flex-1 bg-gradient-to-b from-[#222] to-[#121212] rounded-lg p-6 overflow-y-auto pb-32">
          <header className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">My Playlist Gwe</h1>
          </header>

          <h2 className="text-xl font-bold mb-4 hover:underline cursor-pointer">My</h2>
          
          {/* GRID KARTU LAGU */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {trackList.map((track, index) => {
              const isCurrent = index === currentIndex;
              return (
                <div 
                  key={track.id}
                  onClick={() => handleSelectTrack(index)}
                  className={`bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition duration-300 cursor-pointer group relative shadow-lg ${isCurrent ? 'border border-green-500 bg-[#202020]' : ''}`}
                >
                  <div className="relative mb-4">
                    <img src={track.coverUrl} alt={track.title} className="w-full aspect-square object-cover rounded-md shadow-md" />
                    
                    {/* Tombol Play Melayang ala Spotify asli (muncul pas di-hover) */}
                    <button className="absolute bottom-2 right-2 bg-[#1db954] text-white p-3 rounded-full shadow-xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-105">
                      {isCurrent && isPlaying ? "⏸" : "▶"}
                    </button>
                  </div>
                  
                  <h3 className={`font-bold text-sm truncate ${isCurrent ? 'text-[#1db954]' : 'text-white'}`}>{track.title}</h3>
                  <p className="text-xs text-gray-400 truncate mt-1">{track.artist}</p>
                </div>
              );
            })}
          </div>
        </main>

      </div>

      {/* 3. MUSIC PLAYER (Bawah) */}
      {/* Kita oper state ke komponen MusicPlayer biar sinkron */}
      <MusicPlayer 
        currentIndex={currentIndex} 
        setCurrentIndex={setCurrentIndex} 
        isPlaying={isPlaying} 
        setIsPlaying={setIsPlaying} 
      />
      
    </div>
  );
}

export default App;