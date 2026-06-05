import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import ProgressBar from '../../components/ui/ProgressBar';
import { CreditCard, History, ArrowUpRight, Zap, CheckCircle } from 'lucide-react';

const BillingPage = () => {
  const [billing, setBilling] = useState(null);

  useEffect(() => {
    loadBilling();
  }, []);

  const loadBilling = () => {
    setBilling(mockDb.getBilling());
  };

  if (!billing) return null;

  return (
    <div className="space-y-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Subscription & Billing</h2>
          <p className="text-xs text-slate-500">Monitor resource utilization, adjust plans and download past invoice histories</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/billing/history"
            className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <History className="w-4 h-4 text-slate-400" />
            Billing History
          </Link>
          <Link
            to="/billing/change"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/15 transition-all flex items-center gap-1.5"
          >
            <Zap className="w-4 h-4" />
            Change Plan
          </Link>
        </div>
      </div>

      {/* Plan Info Card */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Left cell: plan details */}
        <div className="space-y-1 md:col-span-2 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-6">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[9px] font-bold bg-indigo-600 text-white rounded uppercase tracking-wider">
              Current Plan
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <CheckCircle className="w-3 h-3" />
              Active
            </span>
          </div>
          <h3 className="text-xl font-black text-slate-800 pt-1">{billing.planName}</h3>
          <p className="text-xs text-slate-450 leading-relaxed pt-1">
            Enjoy full access to automated AI recruitment pipelines, custom interview rounds configurations, and employee mobile account syncing.
          </p>
        </div>

        {/* Right cell: Pricing & billing date */}
        <div className="space-y-2">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Pricing</span>
            <span className="text-2xl font-black text-slate-855 font-mono">{billing.price}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Next Invoice Date</span>
            <span className="text-xs font-bold text-slate-700">{billing.billingDate}</span>
          </div>
        </div>
      </div>

      {/* Usage Bars Card */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-6">
        <h4 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Usage Limits & Metrics</h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Jobs usage */}
          <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl">
            <ProgressBar
              label="Job Postings"
              value={billing.jobsUsed}
              max={billing.jobsMax}
              colorTheme="indigo"
            />
          </div>

          {/* Employees usage */}
          <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl">
            <ProgressBar
              label="Employee Mobile Accounts"
              value={billing.employeesUsed}
              max={billing.employeesMax}
              colorTheme="emerald"
            />
          </div>

          {/* AI Interviews usage */}
          <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl">
            <ProgressBar
              label="AI Screenings Completed"
              value={billing.aiUsed}
              max={billing.aiMax}
              colorTheme="cyan"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;
