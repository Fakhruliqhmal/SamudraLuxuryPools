import React, { useState } from 'react';
import { Sparkles, Loader2, CheckCircle2, DollarSign, Wrench, Palette } from 'lucide-react';
import { generatePoolConcept } from '../services/geminiService';
import { PoolConcept } from '../types';

const AIConsultant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [concept, setConcept] = useState<PoolConcept | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError('');
    setConcept(null);

    try {
      const result = await generatePoolConcept(prompt);
      setConcept(result);
    } catch (err) {
      setError("Something went wrong. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-architect" className="py-24 bg-gradient-to-b from-samudra-dark to-slate-900 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Input */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI Powered Architect</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              Design Your Dream <br/>
              <span className="text-indigo-400">In Seconds</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Not sure what you want? Tell our AI about your space (e.g., "Small backyard, tropical vibe, budget conscious") and get an instant professional concept.
            </p>

            <div className="space-y-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your dream pool... (e.g. 20x10ft infinity pool overlooking a jungle, modern minimalist style)"
                className="w-full h-32 bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
              />
              <button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Concept...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Concept
                  </>
                )}
              </button>
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>
          </div>

          {/* Right Column: Result */}
          <div className="relative min-h-[400px]">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-[100px] -z-10"></div>

            {concept ? (
              <div className="glass-panel p-8 rounded-2xl border border-indigo-500/30 animate-fade-in-up">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-white mb-1">{concept.conceptName}</h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wide">
                      {concept.vibe}
                    </span>
                  </div>
                  <div className="bg-white/10 p-2 rounded-full">
                    <CheckCircle2 className="text-green-400 w-6 h-6" />
                  </div>
                </div>

                <p className="text-gray-300 mb-8 leading-relaxed italic border-l-4 border-indigo-500 pl-4">
                  "{concept.description}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-800/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                      <DollarSign className="w-4 h-4" /> Est. Cost
                    </div>
                    <div className="text-white font-bold">{concept.estimatedCostRange}</div>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                      <Wrench className="w-4 h-4" /> Maintenance
                    </div>
                    <div className={`font-bold ${
                      concept.maintenanceLevel === 'High' ? 'text-red-400' : 
                      concept.maintenanceLevel === 'Medium' ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {concept.maintenanceLevel} Level
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <Palette className="w-4 h-4" /> Recommended Materials
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {concept.recommendedMaterials.map((mat, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/5 rounded-lg text-sm text-gray-300 border border-white/10">
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-700 rounded-2xl text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-600">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-gray-500 mb-2">Waiting for inputs...</h4>
                <p className="text-gray-600 max-w-xs">Your personalized pool blueprint will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;