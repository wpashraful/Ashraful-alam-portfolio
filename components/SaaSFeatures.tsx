import React from 'react';
import { Database, CreditCard, ShieldCheck, Zap } from 'lucide-react';

const SaaSFeatures: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300 border-b border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
                <div className="inline-block px-3 py-1 mb-4 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold tracking-wider uppercase">
                    Core Capabilities
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                    Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">SaaS Scale</span>
                </h2>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                    I don't just write code; I implement the critical infrastructure every modern SaaS needs to survive and thrive.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1: Multi-tenancy */}
            <div className="group p-6 bg-gradient-to-br from-indigo-50/50 via-white to-white dark:from-indigo-900/20 dark:via-slate-800/50 dark:to-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm mb-4 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Database size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Multi-tenancy</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    Secure data isolation strategies (Single DB or Database-per-tenant) ensuring customer data never leaks.
                </p>
            </div>

            {/* Feature 2: Billing */}
            <div className="group p-6 bg-gradient-to-br from-purple-50/50 via-white to-white dark:from-purple-900/20 dark:via-slate-800/50 dark:to-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400 shadow-sm mb-4 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all">
                    <CreditCard size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Billing Infrastructure</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    Complete integration with Stripe/LemonSqueezy. Handling subscriptions, invoices, and proration logic.
                </p>
            </div>

            {/* Feature 3: RBAC */}
            <div className="group p-6 bg-gradient-to-br from-emerald-50/50 via-white to-white dark:from-emerald-900/20 dark:via-slate-800/50 dark:to-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm mb-4 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">RBAC & Teams</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    Granular permission systems (Roles & Abilities) allowing your B2B customers to manage their own teams securely.
                </p>
            </div>

            {/* Feature 4: Real-time */}
            <div className="group p-6 bg-gradient-to-br from-blue-50/50 via-white to-white dark:from-blue-900/20 dark:via-slate-800/50 dark:to-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Zap size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Real-time Events</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    WebSocket integration via Laravel Reverb or Pusher for live notifications, chat, and collaborative features.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default SaaSFeatures;