import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "We were struggling to scale our MVP, but [Name] refactored our entire architecture. We can now handle 10x the traffic with zero downtime. Truly an expert in Laravel multi-tenancy.",
    author: "Sarah Jenkins",
    role: "CTO at SaaSify",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    content: "The best developer I've worked with. The attention to detail on the subscription billing implementation saved us months of headaches. Highly recommended.",
    author: "Michael Chen",
    role: "Founder of TechStart",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    content: "Delivered our complex B2B dashboard ahead of schedule. The code quality is immaculate, making it easy for our internal team to take over.",
    author: "Emily Davis",
    role: "Product Manager at EnterpriseCo",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 text-xs font-bold tracking-wider uppercase">
            Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Trusted by Founders
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Don't just take my word for it. Here's what clients have to say about our collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="relative p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all duration-300 group hover:-translate-y-1">
              {/* Quote Icon Background */}
              <div className="absolute top-6 right-8 text-slate-100 dark:text-slate-800 -z-0">
                <Quote size={80} className="opacity-40 transform rotate-12" />
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex-grow">
                   {/* Star ratings */}
                   <div className="flex gap-1 mb-4">
                      {[1,2,3,4,5].map(i => (
                        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                   </div>
                   <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-base italic">
                    "{testimonial.content}"
                   </p>
                </div>
                
                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author} 
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700"
                  />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-sm">{testimonial.author}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-500 font-medium">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;