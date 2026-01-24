import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Multi-Vendor E-Commerce Marketplace",
    description: "A scalable multi-vendor e-commerce marketplace where multiple vendors can register and sell their products. The platform features a centralized order management system that synchronizes order statuses across different vendor panels. It is designed to handle high traffic and complex transactions securely.",
    tags: ["Laravel", "Vue.js", "Multi-Vendor", "Order Management"],
    imageUrl: "/images/project-image/multivendor.png",
    demoUrl: "https://github.com/wpashraful/multivendormvp"
  },
  {
    id: 2,
    title: "Learning Management System (LMS)",
    description: "A comprehensive Learning Management System (LMS) designed to facilitate online education and course management. The platform allows instructors to create and structure courses with video and text content, while offering students an interactive dashboard to track their learning progress. Built with Laravel for a secure backend and Vue.js for a dynamic user interface.",
    tags: ["Laravel", "Vue.js", "Course Management", "Progress Tracking"],
    imageUrl: "/images/project-image/lms.jfif",
    demoUrl: "https://github.com/wpashraful/lms"
  },
  {
    id: 3,
    title: "TenantBox",
    description: "TenantBox is a modern SaaS platform designed to streamline property rental management. It allows landlords to manage tenants, automate rent reminders, and track payments efficiently. Built with a robust Laravel backend and a reactive Vue.js frontend, the system ensures a seamless user experience for both property owners and tenants.",
    tags: ["Laravel", "Vue.js", "Rent Automation", "Payment Tracking"],
    imageUrl: "/images/project-image/tenantbox.png",
    demoUrl: "https://github.com/wpashraful/tenantbox"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              A selection of SaaS products and tools I've engineered.
            </p>
          </div>
          <a href="#" className="hidden md:flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 mt-4 md:mt-0">
            View Github <ExternalLink size={16} className="ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
              <div className="relative overflow-hidden h-48 bg-slate-100 dark:bg-slate-700">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <a
                    href={project.demoUrl}
                    className="px-6 py-2 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                  >
                    Live Demo
                  </a>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3 flex-grow">{project.description}</p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-full transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <a href="#" className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300">
            View Github <ExternalLink size={16} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;