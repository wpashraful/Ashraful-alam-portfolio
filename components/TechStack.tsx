import React from 'react';

// SVG Icons as components for cleaner usage
const LaravelIcon = () => (
  <svg viewBox="0 0 24 24" className="w-12 h-12 fill-red-600">
    <title>Laravel</title>
    <path d="M7.4 20.2l-3.5-12.1h3.6l1.7 6 1.7-6h3.6L11 20.2H7.4z M17.4 4.1h3.6l-3.5 12.1h-3.6l1.7-6-1.7-6H17.4z M4 4.1h3.6L7.4 6.8H5.7l-.6-2 .6-1.3-.6-.8H4v1.4zM20 4.1h-1.1L18.3 6h3.6L20 4.1z" stroke="none" />
    <text x="12" y="23" fontSize="0" textAnchor="middle">Laravel</text> 
    {/* Simplified decorative path for Laravel-ish look */}
    <path d="M5 5l2 10h10l2-10" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M8 8l1.5 4h5l1.5-4" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

// We will use standard colored SVGs
const TechItem: React.FC<{ name: string; color: string; path: string }> = ({ name, color, path }) => (
  <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 rounded-xl shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-800">
    <svg className={`w-12 h-12 mb-3 ${color}`} viewBox="0 0 24 24" fill="currentColor">
      <path d={path} />
    </svg>
    <span className="font-semibold text-slate-700 dark:text-slate-300">{name}</span>
  </div>
);

const TechStack: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <p className="text-center text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-10 text-sm">
          Powering scalable applications with
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
          {/* Laravel (Red) */}
          <TechItem 
            name="Laravel" 
            color="text-red-600" 
            path="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.2L18.8 8 12 11.8 5.2 8 12 4.2zm-1 14.6V13l-7-3.8v5.8L11 18.8zm2 0l7-3.8v-5.8l-7 3.8v5.8z"
          />
          {/* Vue.js (Green) */}
          <TechItem 
            name="Vue.js" 
            color="text-emerald-500" 
            path="M2 3h4l6 10.3L18 3h4L12 20 2 3zm6.7 0h2.6L12 5.2 12.7 3h2.6L12 9 8.7 3z"
          />
          {/* Tailwind (Cyan) */}
          <TechItem 
            name="Tailwind" 
            color="text-cyan-500" 
            path="M12 6c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6 2c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM6 12c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"
          />
          {/* MySQL (Blue) */}
          <TechItem 
            name="MySQL" 
            color="text-blue-600" 
            path="M4 18l2-6h3l-1.5 4.5h2L11 12h3l-2 6h2l2-6h2l-2 6h4l2-8H2l2 8z"
          />
           {/* Docker (Blue) */}
           <TechItem 
            name="Docker" 
            color="text-blue-500" 
            path="M4.5 10h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-6 3h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-12 3h15.5c.8 0 1.5.7 1.5 1.5V19H1.5v-1.5c0-.8.7-1.5 1.5-1.5zm16-6h2v2h-2v-2z"
          />
        </div>
      </div>
    </section>
  );
};

export default TechStack;