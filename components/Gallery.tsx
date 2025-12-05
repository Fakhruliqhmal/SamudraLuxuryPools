import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  { id: 1, title: 'The Azure Infinity', category: 'Infinity Pool', imageUrl: 'https://picsum.photos/id/10/800/600' },
  { id: 2, title: 'Tropical Plunge', category: 'Small Space', imageUrl: 'https://picsum.photos/id/17/600/800' }, // Vertical
  { id: 3, title: 'Midnight Lap Pool', category: 'Modern', imageUrl: 'https://picsum.photos/id/28/800/500' },
  { id: 4, title: 'Resort Style', category: 'Commercial', imageUrl: 'https://picsum.photos/id/29/600/600' },
  { id: 5, title: 'Zen Garden Spa', category: 'Wellness', imageUrl: 'https://picsum.photos/id/54/800/600' },
  { id: 6, title: 'Family Fun', category: 'Residential', imageUrl: 'https://picsum.photos/id/57/600/800' }, // Vertical
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-samudra-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-samudra-blue font-bold tracking-widest uppercase text-sm">Portfolio</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mt-2">Recent Masterpieces</h2>
          </div>
          <button className="hidden md:block text-white border-b border-samudra-blue pb-1 hover:text-samudra-blue transition-colors">
            View All Projects
          </button>
        </div>

        {/* Masonry-like Grid using CSS Columns or simple Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`relative group overflow-hidden rounded-xl cursor-pointer bg-gray-900 ${
                 // Simple logic to vary heights visually if images loaded properly, using aspect ratio classes
                 project.id % 2 === 0 ? 'aspect-[3/4]' : 'aspect-video'
              }`}
            >
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-samudra-blue text-xs font-bold uppercase tracking-wider mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.category}</span>
                <h3 className="text-xl font-serif font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
           <button className="text-white border-b border-samudra-blue pb-1">View All Projects</button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;