import React, { useState } from 'react';
import { Mail, MessageCircle, ArrowRight, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    service: 'MVP Development',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a short description of your project';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    
    // Clear error when user starts typing
    if (errors[id as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
      setFormData({ name: '', email: '', service: 'MVP Development', message: '' });
    } catch (error) {
      console.error('Submission failed', error);
    } finally {
      setIsSubmitting(false);
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-start">
          {/* Left Column: Context & Trust */}
          <div className="w-full lg:w-5/12">
            <div className="inline-block px-3 py-1 mb-4 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold tracking-wider uppercase">
              Get In Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
              Ready to ship your <span className="text-primary-600 dark:text-primary-500">next big idea?</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              I specialize in taking SaaS concepts from zero to production. If you have a project in mind, let's discuss the architecture, timeline, and ROI.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/50 transition-all hover:bg-slate-100 dark:hover:bg-slate-800/60">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0 shadow-inner">
                  <Mail size={22} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-500 font-bold uppercase tracking-widest mb-0.5">Direct Email</div>
                  <a href="mailto:hello@ashrafulalam.dev" className="text-base font-bold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    hello@ashrafulalam.dev
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/50 transition-all hover:bg-slate-100 dark:hover:bg-slate-800/60">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0 shadow-inner">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-500 font-bold uppercase tracking-widest mb-0.5">WhatsApp</div>
                  <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-base font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/30 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
               <h4 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                 <CheckCircle size={18} className="text-emerald-500" />
                 Engagement Model
               </h4>
               <div className="grid grid-cols-1 gap-3">
                 {[
                   "Fixed-price MVP contracts",
                   "Weekly dedicated sprint capacity",
                   "Tech audit & Performance consulting"
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                     <div className="w-1.5 h-1.5 rounded-full bg-primary-500/50"></div>
                     {item}
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Right Column: Refactored Form */}
          <div className="w-full lg:w-7/12">
            <form 
              onSubmit={handleSubmit}
              className="bg-white dark:bg-slate-900/50 p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 relative group transition-all duration-500"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-600 to-primary-400 rounded-t-full"></div>

              {isSuccess && (
                <div className="mb-8 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-2xl flex items-center gap-3 text-emerald-700 dark:text-emerald-300 animate-in fade-in slide-in-from-top-4 duration-500">
                  <CheckCircle size={24} className="flex-shrink-0" />
                  <div>
                    <span className="text-sm font-bold block">Transmission Received</span>
                    <span className="text-xs opacity-80">I'll review your project details and reach out within 24 hours.</span>
                  </div>
                </div>
              )}

              <div className="space-y-8">
                {/* Name & Email Row: Two Columns on md+ */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div className="relative">
                    <label htmlFor="name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border transition-all outline-none text-slate-900 dark:text-white shadow-sm font-medium ${
                        errors.name 
                          ? 'border-red-500 focus:ring-4 focus:ring-red-500/10' 
                          : 'border-slate-100 dark:border-slate-700/50 focus:border-primary-500 dark:focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-primary-500/10'
                      }`}
                      placeholder="e.g. Elon Musk"
                    />
                    {errors.name && (
                      <p className="absolute -bottom-6 left-1 text-[11px] text-red-500 flex items-center gap-1 font-bold italic">
                        <AlertCircle size={10} /> {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="relative">
                    <label htmlFor="email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Email Address</label>
                     <input 
                      type="email" 
                      id="email" 
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border transition-all outline-none text-slate-900 dark:text-white shadow-sm font-medium ${
                        errors.email 
                          ? 'border-red-500 focus:ring-4 focus:ring-red-500/10' 
                          : 'border-slate-100 dark:border-slate-700/50 focus:border-primary-500 dark:focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-primary-500/10'
                      }`}
                      placeholder="elon@spacex.com"
                    />
                    {errors.email && (
                      <p className="absolute -bottom-6 left-1 text-[11px] text-red-500 flex items-center gap-1 font-bold italic">
                        <AlertCircle size={10} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="relative">
                   <label htmlFor="service" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Project Category</label>
                   <div className="relative">
                      <select 
                          id="service" 
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-700/50 border focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none text-slate-900 dark:text-white appearance-none cursor-pointer shadow-sm font-medium"
                      >
                          <option>MVP Development</option>
                          <option>SaaS Refactoring</option>
                          <option>API Integration</option>
                          <option>Consultation</option>
                          <option>Other</option>
                      </select>
                      <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                   </div>
                </div>

                <div className="relative">
                  <label htmlFor="message" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Project Brief</label>
                  <textarea 
                    id="message" 
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border transition-all outline-none text-slate-900 dark:text-white resize-none shadow-sm font-medium ${
                      errors.message 
                        ? 'border-red-500 focus:ring-4 focus:ring-red-500/10' 
                        : 'border-slate-100 dark:border-slate-700/50 focus:border-primary-500 dark:focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-primary-500/10'
                    }`}
                    placeholder="Briefly describe your goals, budget, and timeline..."
                  ></textarea>
                  {errors.message && (
                    <p className="absolute -bottom-6 left-1 text-[11px] text-red-500 flex items-center gap-1 font-bold italic">
                      <AlertCircle size={10} /> {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-5 px-8 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold rounded-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all flex items-center justify-center gap-3 group shadow-xl hover:shadow-2xl active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-3">
                        <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Deploying Message...
                      </div>
                    ) : (
                      <>
                        Initiate Project Talk
                        <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-center mt-4 text-[10px] text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest">
                    Guaranteed response within 1 business day
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;