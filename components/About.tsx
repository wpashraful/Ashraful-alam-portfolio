import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">About Me</h2>
          <div className="prose prose-lg text-slate-600 dark:text-slate-400 mx-auto">
            <p className="mb-6">
              Hi, I'm a passionate Laravel Developer and SaaS builder based in the cloud. My journey began 
              with simple PHP scripts and evolved into architecting complex multi-tenant applications.
            </p>
            <p className="mb-6">
              I don't just write code; I build products. Having launched multiple micro-SaaS projects myself, 
              I understand the unique challenges founders face—from rapid prototyping to scalable database design 
              and optimizing for conversion.
            </p>
            <p>
              Whether you need an MVP in weeks or are looking to refactor a legacy monolith into a modern 
              API-driven architecture, I bring both technical expertise and product-focused thinking to the table.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-500 mb-1">5+</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Years Exp.</div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-500 mb-1">12+</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">SaaS Built</div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-500 mb-1">20+</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Happy Clients</div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-500 mb-1">100%</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Delivered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;