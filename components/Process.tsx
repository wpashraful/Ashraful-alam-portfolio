import React from 'react';
import { Search, Map, Code, Rocket, TrendingUp } from 'lucide-react';

const steps = [
  { 
    id: 1, 
    title: 'Discovery', 
    description: 'We align on business goals, user needs, and technical requirements to define success.', 
    icon: Search,
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  { 
    id: 2, 
    title: 'Strategy', 
    description: 'Architecting the database schema, selecting the tech stack, and planning the roadmap.', 
    icon: Map,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
  },
  { 
    id: 3, 
    title: 'Development', 
    description: 'Building the MVP with clean, testable code. Agile sprints with regular updates.', 
    icon: Code,
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
  },
  { 
    id: 4, 
    title: 'Launch', 
    description: 'Setting up CI/CD pipelines, production environments, and executing a smooth deployment.', 
    icon: Rocket,
    color: 'text-pink-500',
    bg: 'bg-pink-50 dark:bg-pink-900/20',
  },
  { 
    id: 5, 
    title: 'Scale', 
    description: 'Monitoring performance, optimizing queries, and expanding features based on user feedback.', 
    icon: TrendingUp,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
];

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold tracking-wider uppercase">
            Workflow
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">From Concept to Scale</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            A transparent, agile process designed to minimize risk and maximize value at every stage.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Connecting Line: Gradient bar behind icons */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-blue-100 via-purple-100 to-emerald-100 dark:from-blue-900/30 dark:via-purple-900/30 dark:to-emerald-900/30 -z-10 rounded-full"></div>

          {/* Grid: 1 col on mobile for linear flow, 5 cols on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="relative flex flex-col items-center text-center group">
                  
                  {/* Step Icon Wrapper */}
                  <div className="relative">
                     {/* 
                         border-[6px] matches the background color (white/dark:bg-slate-900) 
                         to create a "cut-out" effect for the line passing behind 
                     */}
                     <div className={`w-24 h-24 rounded-2xl ${step.bg} flex items-center justify-center mb-6 relative z-10 border-[6px] border-white dark:border-slate-900 transition-all duration-300 group-hover:scale-110 shadow-sm group-hover:shadow-md`}>
                        <Icon className={`w-10 h-10 ${step.color}`} />
                        {/* Number Badge */}
                        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm shadow-md ring-4 ring-white dark:ring-slate-900 z-20">
                            {step.id}
                        </div>
                     </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed px-2">
                    {step.description}
                  </p>

                  {/* Mobile Connecting Line (Vertical) */}
                  {/* Spans the gap between items in the single column layout */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute left-1/2 -translate-x-1/2 -bottom-12 w-0.5 h-12 bg-slate-200 dark:bg-slate-800" aria-hidden="true"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;