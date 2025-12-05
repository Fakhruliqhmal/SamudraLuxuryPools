import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-[20s] hover:scale-100"
        style={{ backgroundImage: 'url("https://picsum.photos/id/16/2500/1667")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-samudra-dark/70 via-samudra-dark/40 to-samudra-dark"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <h2 className="text-samudra-blue tracking-[0.2em] uppercase text-sm md:text-base font-bold mb-4 animate-pulse">
          Malaysia's Premier Pool Construction
        </h2>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight text-glow">
          Build Your <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            Private Oasis
          </span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
          We combine architectural elegance with engineering precision to create the "gempak" swimming pool of your dreams.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a href="#ai-architect" className="w-full md:w-auto px-8 py-4 bg-white text-samudra-dark font-bold rounded-full hover:bg-gray-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Design with AI
          </a>
          <a href="#gallery" className="w-full md:w-auto px-8 py-4 border border-white/30 backdrop-blur-sm text-white font-medium rounded-full hover:bg-white/10 transition-all">
            View Our Work
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white/50 h-8 w-8" />
      </div>
    </div>
  );
};

export default Hero;