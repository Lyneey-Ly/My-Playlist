// src/sections/MusicPlayer.jsx
import React, { useState, useRef, useEffect } from 'react';
import { trackList } from "../components/tracks";


export default function MusicPlayer({ currentIndex, setCurrentIndex, isPlaying, setIsPlaying }) {
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false); // State untuk fitur Acak Lagu
  const [volume, setVolume] = useState(1); // State untuk Volume (0 sampai 1)
  
  const currentTrack = trackList[currentIndex];
  const audioRef = useRef(null);

  // Handle Play/Pause otomatis
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume; // Set volume awal
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Playback interrupted"));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleShuffle = () => setIsShuffle(!isShuffle);

  // Update progress dan waktu
  const handleTimeUpdate = () => {
    const dur = audioRef.current.duration;
    const curr = audioRef.current.currentTime;
    if (dur) {
      setDuration(dur);
      setCurrentTime(curr);
      setProgress((curr / dur) * 100);
    }
  };

  // Logika Next & Shuffle
  const handleNext = () => {
    if (isShuffle) {
      // Pilih lagu acak, tapi pastikan nggak milih lagu yang sama berturut-turut
      let randomIndex = Math.floor(Math.random() * trackList.length);
      while (randomIndex === currentIndex && trackList.length > 1) {
        randomIndex = Math.floor(Math.random() * trackList.length);
      }
      setCurrentIndex(randomIndex);
    } else {
      // Jalan normal berurutan
      setCurrentIndex(currentIndex < trackList.length - 1 ? currentIndex + 1 : 0);
    }
  };

  const handlePrev = () => {
    setCurrentIndex(currentIndex > 0 ? currentIndex - 1 : trackList.length - 1);
  };

  const handleSliderChange = (e) => {
    const newProgress = e.target.value;
    setProgress(newProgress);
    if (duration) {
      audioRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  // Helper untuk mengubah detik jadi format menit (contoh: 1:45)
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#181818] border-t border-[#282828] px-4 py-3 text-white flex items-center justify-between z-50">
      
      <audio 
        ref={audioRef} 
        src={currentTrack.audioUrl} 
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate} // Ambil durasi total pas lagu dimuat
        onEnded={handleNext} 
      />

      {/* KIRI: Info Lagu */}
      <div className="flex items-center gap-4 w-1/4">
        <img src={currentTrack.coverUrl} alt={currentTrack.title} className="w-14 h-14 rounded shadow-md object-cover" />
        <div className="min-w-0">
          <h4 className="text-sm font-semibold hover:underline cursor-pointer truncate text-white">{currentTrack.title}</h4>
          <p className="text-xs text-gray-400 hover:underline cursor-pointer truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* TENGAH: Kontrol Musik */}
      <div className="flex flex-col items-center gap-2 w-2/4 max-w-[700px]">
        <div className="flex items-center gap-6">
          {/* Tombol Shuffle */}
          <button onClick={toggleShuffle} className={`transition ${isShuffle ? 'text-green-500 hover:text-green-400' : 'text-gray-400 hover:text-white'}`} title="Shuffle">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>
          </button>
          
          <button onClick={handlePrev} className="text-gray-400 hover:text-white transition">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          
          <button onClick={togglePlay} className="bg-white text-black rounded-full p-2 w-10 h-10 flex items-center justify-center hover:scale-105 transition">
            {isPlaying ? (
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg> // Pause Icon
            ) : (
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> // Play Icon
            )}
          </button>
          
          <button onClick={handleNext} className="text-gray-400 hover:text-white transition">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>

          {/* Tombol Repeat (Estetika tambahan) */}
          <button className="text-gray-400 hover:text-white transition" title="Repeat">
             <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>
          </button>
        </div>

        {/* Slider Durasi + Angka Waktu */}
        <div className="w-full flex items-center gap-3 text-xs text-gray-400 font-medium">
          <span className="w-8 text-right">{formatTime(currentTime)}</span>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={progress} 
            onChange={handleSliderChange}
            className="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-[#1db954] hover:accent-[#1ed760] transition-all"
          />
          <span className="w-8 text-left">{formatTime(duration)}</span>
        </div>
      </div>

      {/* KANAN: Kontrol Volume */}
      <div className="w-1/4 flex justify-end items-center gap-3 text-gray-400">
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01"
          value={volume} 
          onChange={handleVolumeChange}
          className="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white hover:accent-[#1db954] transition-all"
        />
      </div>

    </div>
  );
}