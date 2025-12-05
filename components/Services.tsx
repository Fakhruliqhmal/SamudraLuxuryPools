import React from 'react';
import { Pickaxe, Droplets, Ruler, Trees } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 1,
    title: 'Custom Construction',
    description: 'From infinity pools to plunge pools, we build bespoke concrete structures tailored to your land.',
    icon: 'construction'
  },
  {
    id: 2,
    title: 'Smart Filtration',
    description: 'Eco-friendly saltwater systems and smart-phone controlled pumps for crystal clear water.',
    icon: 'water'
  },
  {
    id: 3,
    title: 'Pool Renovation',
    description: 'Transform your old, tired pool into a modern masterpiece with new tiling and resurfacing.',
    icon: 'renovation'
  },
  {
    id: 4,
    title: 'Landscape Design',
    description: 'Complete the look with curated decking, gazebos, and tropical planting.',
    icon: 'landscape'
  }
];

const Services: React.FC = () => {
  const getIcon = (type: string) => {
    switch(type) {
      case 'construction': return <Pickaxe className="w-8 h-8 text-samudra-blue" />;
      case 'water': return <Droplets className="w-8 h-8 text-cyan-400" />;
      case 'renovation': return <Ruler className="w-8 h-8 text-purple-400" />;
      case 'landscape': return <Trees className="w-8 h-8 text-emerald-400" />;
      default: return <Pickaxe />;
    }
  };

  return (
    <section id="services" className="py-24 bg-samudra-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Our Expertise</h2>
          <div className="h-1 w-20 bg-samudra-blue mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 group cursor-default"
            >
              <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;