import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 py-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Samudra Luxury Pools. All rights reserved.</p>
        <p className="mt-2 text-xs">Designed with <span className="text-red-500">♥</span> and Gemini AI.</p>
      </div>
    </footer>
  );
};

export default Footer;