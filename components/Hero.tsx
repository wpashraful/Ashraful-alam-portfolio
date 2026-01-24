import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, Code, TrendingUp, ShieldCheck } from 'lucide-react';

const slides = [
  {
    id: 0,
    type: 'portrait',
    // Using a local path for the user's provided image
    src: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?auto=format&fit=crop&w=800&q=80", 
    alt: "Lead SaaS Developer",
    badgeTitle: "SaaS Architect",
    badgeSubtitle: "Verified Expert"
  },
  {
    id: 1,
    type: 'code',
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    alt: "Code Editor",
    badgeTitle: "Clean Architecture",
    badgeSubtitle: "Enterprise-ready code"
  },
  {
    id: 2,
    type: 'dashboard',
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    alt: "Analytics Dashboard",
    badgeTitle: "ROI Focused",
    badgeSubtitle: "Data-driven development"
  }
];

const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000); // 5 seconds per slide for better readability
    return () => clearInterval(interval);
  }, [isPaused]);

  const getSlideClass = (index: number) => {
    if (index === activeIndex) {
      return "z-30 scale-100 opacity-100 translate-x-0 rotate-0 shadow-2xl border-white dark:border-slate-700 ring-4 ring-primary-500/20";
    }
    
    const prevIndex = (activeIndex - 1 + slides.length) % slides.length;
    if (index === prevIndex) {
      return "z-10 scale-90 opacity-40 -translate-x-16 -rotate-6 cursor-pointer hover:opacity-60 border-slate-200 dark:border-slate-800";
    }

    const nextIndex = (activeIndex + 1) % slides.length;
    if (index === nextIndex) {
      return "z-10 scale-90 opacity-40 translate-x-16 rotate-6 cursor-pointer hover:opacity-60 border-slate-200 dark:border-slate-800";
    }

    return "hidden";
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          
          {/* Left Column: Content */}
          <div className="w-full lg:w-1/2 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold tracking-wide border border-blue-100 dark:border-blue-800/50">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              Available for new SaaS projects
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 leading-tight">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">High-Performance</span> SaaS
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-lg">
              I specialize in building complex, multi-tenant applications using the TALL stack. From database architecture to seamless Stripe integrations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#projects" 
                className="group px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-200 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl w-full sm:w-auto hover:-translate-y-1"
              >
                Explore Projects
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-white font-bold rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2 w-full sm:w-auto shadow-sm hover:shadow-md hover:-translate-y-1"
              >
                <Calendar size={20} />
                Get a Quote
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Slider */}
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-20 lg:mt-0 lg:pr-16">
             <div 
                className="relative w-full max-w-md aspect-[3/4]"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
             >
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl -z-20 pointer-events-none"></div>

                {slides.map((slide, index) => (
                    <div 
                        key={slide.id}
                        onClick={() => setActiveIndex(index)}
                        className={`absolute inset-0 rounded-3xl overflow-hidden border-2 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] bg-white dark:bg-slate-900 ${getSlideClass(index)}`}
                    >
                        <img 
                            src={slide.src} 
                            alt={slide.alt} 
                            className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                        />
                        
                        {/* Overlay Gradient for readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80"></div>

                        {/* Slide Badge Info */}
                        <div className={`absolute bottom-6 left-6 right-6 transition-all duration-500 delay-100 transform ${index === activeIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                            <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-white/20 dark:border-slate-700/50 shadow-xl">
                                <div className="flex items-center gap-4">
                                    <div className="flex-shrink-0">
                                        {slide.type === 'portrait' && (
                                            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                                <ShieldCheck size={24} />
                                            </div>
                                        )}
                                        {slide.type === 'code' && (
                                            <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                                <Code size={24} />
                                            </div>
                                        )}
                                        {slide.type === 'dashboard' && (
                                            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                                                <TrendingUp size={24} />
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div>
                                        <div className="text-base font-bold text-slate-900 dark:text-white leading-tight">{slide.badgeTitle}</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{slide.badgeSubtitle}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* Navigation Dots */}
                 <div className="absolute -bottom-12 left-0 right-0 flex justify-center gap-3 z-40">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={`h-2.5 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-10 bg-primary-600 dark:bg-primary-500' : 'w-2.5 bg-slate-300 dark:bg-slate-800 hover:bg-slate-400'}`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>
             </div>
          </div>

        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-40 dark:opacity-20 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-100 dark:bg-blue-900/40 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-indigo-100 dark:bg-indigo-900/40 rounded-full blur-[120px]"></div>
      </div>
    </section>
  );
};

export default Hero;