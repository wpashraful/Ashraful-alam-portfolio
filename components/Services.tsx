import React from 'react';
import { Rocket, Server, Code } from 'lucide-react';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  borderColor: string;
  iconColor: string;
}

const services: ServiceItem[] = [
  {
    id: 1,
    title: "MVP Development",
    description: "Launch your SaaS idea fast. I build production-ready MVPs with a focus on scalability and clean architecture from day one.",
    icon: <Rocket className="w-8 h-8" />,
    gradient: "from-indigo-50/50 via-white to-white dark:from-indigo-900/20 dark:via-slate-900/50 dark:to-slate-900/50",
    borderColor: "hover:border-indigo-300 dark:hover:border-indigo-700",
    iconColor: "text-indigo-600 dark:text-indigo-400"
  },
  {
    id: 2,
    title: "SaaS Optimization",
    description: "Improving performance and reducing technical debt. I optimize database queries, implement caching, and refactor legacy code.",
    icon: <Server className="w-8 h-8" />,
    gradient: "from-emerald-50/50 via-white to-white dark:from-emerald-900/20 dark:via-slate-900/50 dark:to-slate-900/50",
    borderColor: "hover:border-emerald-300 dark:hover:border-emerald-700",
    iconColor: "text-emerald-600 dark:text-emerald-400"
  },
  {
    id: 3,
    title: "API Integration",
    description: "Seamlessly connect 3rd party services (Stripe, Twilio, AWS) or build robust REST/GraphQL APIs for your mobile applications.",
    icon: <Code className="w-8 h-8" />,
    gradient: "from-blue-50/50 via-white to-white dark:from-blue-900/20 dark:via-slate-900/50 dark:to-slate-900/50",
    borderColor: "hover:border-blue-300 dark:hover:border-blue-700",
    iconColor: "text-blue-600 dark:text-blue-400"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold tracking-wider uppercase">
            Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">How I Can Help</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Specialized services tailored for early-stage startups and established businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className={`group relative bg-gradient-to-br ${service.gradient} p-10 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 ${service.borderColor} hover:shadow-xl hover:-translate-y-2 transition-all duration-500 overflow-hidden`}
            >
              {/* Subtle background glow on hover */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-slate-100 dark:bg-slate-800/50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 opacity-50"></div>
              
              <div className={`relative z-10 w-16 h-16 ${service.iconColor} bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 ring-1 ring-slate-100 dark:ring-slate-700`}>
                {service.icon}
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
                  {service.description}
                </p>
              </div>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;