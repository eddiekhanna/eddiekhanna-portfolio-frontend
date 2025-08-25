import React, { useState, useRef } from 'react';
import { Music, VolumeX } from 'lucide-react';

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <>
      {/* Hidden audio element */}
      <audio 
        ref={audioRef}
        src="/music/background-music.mp3" 
        loop
        onEnded={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />
      
      {/* Toggle button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-20 right-6 z-50 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        title={isPlaying ? "Stop Music" : "Play Music"}
      >
        {isPlaying ? (
          <VolumeX size={24} className="text-gray-800" />
        ) : (
          <Music size={24} className="text-gray-800" />
        )}
      </button>
    </>
  );
};

export default MusicToggle; 