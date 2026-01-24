import React from 'react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-black text-slate-300 py-16 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Let's build something great.</h2>
            <p className="text-slate-400">Open for freelance and contract work.</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="p-2 bg-slate-800 dark:bg-slate-900 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="p-2 bg-slate-800 dark:bg-slate-900 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-2 bg-slate-800 dark:bg-slate-900 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:hello@example.com" className="p-2 bg-slate-800 dark:bg-slate-900 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-slate-800 dark:border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-600">
          <p>&copy; {year} Ashraful Alam. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;