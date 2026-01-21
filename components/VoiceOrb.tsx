
import React from 'react';

interface VoiceOrbProps {
  isListening: boolean;
  isSpeaking: boolean;
}

const VoiceOrb: React.FC<VoiceOrbProps> = ({ isListening, isSpeaking }) => {
  return (
    <div className="relative flex items-center justify-center w-48 h-48">
      {/* Background Glow */}
      <div className={`absolute inset-0 rounded-full blur-3xl transition-all duration-1000 ${
        isListening ? 'bg-green-400 opacity-40 scale-125' : 
        isSpeaking ? 'bg-blue-400 opacity-40 scale-110' : 'bg-pink-200 opacity-20 scale-100'
      }`} />
      
      {/* Animated Rings */}
      <div className={`absolute w-full h-full border-4 border-green-200 rounded-full animate-ping opacity-20 ${!isListening && 'hidden'}`} />
      
      {/* Main Orb */}
      <div className={`relative w-32 h-32 rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 overflow-hidden ${
        isListening ? 'bg-gradient-to-tr from-green-400 to-emerald-500 scale-110' :
        isSpeaking ? 'bg-gradient-to-tr from-blue-400 to-indigo-500 scale-105' :
        'bg-gradient-to-tr from-pink-300 to-rose-400'
      }`}>
        <i className={`fas text-4xl text-white ${
          isListening ? 'fa-microphone animate-pulse' : 
          isSpeaking ? 'fa-volume-up' : 'fa-seedling'
        }`} />
        
        {/* Fairy Sparkles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-ping"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VoiceOrb;
