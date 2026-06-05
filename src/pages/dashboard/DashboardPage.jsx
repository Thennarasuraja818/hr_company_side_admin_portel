import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import {
  Briefcase,
  Users,
  Calendar,
  UserCheck,
  ChevronRight,
  Plus,
  ArrowUpRight,
  Sparkles,
  Zap
} from 'lucide-react';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplicants: 0,
    interviewsScheduled: 5, // Mock default or derived
    hiredCount: 0
  });

  const [recentJobs, setRecentJobs] = useState([]);
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [billing, setBilling] = useState(null);
  const [daysRemaining, setDaysRemaining] = useState(30);

  useEffect(() => {
    // Load from DB
    const jobs = mockDb.getJobs();
    const applicants = mockDb.getApplicants();
    const billingInfo = mockDb.getBilling();

    const activeJobs = jobs.filter(j => j.status === 'Active').length;
    const totalApplicants = applicants.length;
    const hiredCount = applicants.filter(a => a.currentStatus === 'Hired').length;

    // Derived interview count: count of Shortlisted + AI Pending
    const interviewsScheduled = applicants.filter(
      a => a.currentStatus === 'Shortlisted' || a.aiStatus === 'AI Interview Pending'
    ).length;

    setStats({
      activeJobs,
      totalApplicants,
      interviewsScheduled,
      hiredCount
    });

    setRecentJobs(jobs.slice(0, 3));
    setRecentApplicants(applicants.slice(0, 4));
    setBilling(billingInfo);

    // Calculate days remaining dynamically
    if (billingInfo && billingInfo.billingDate) {
      const bDate = new Date(billingInfo.billingDate);
      const today = new Date();
      const diffTime = Math.abs(bDate - today);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysRemaining(diffDays);
    }
  }, []);

  return (
    <div className="space-y-6">
      {/* Subscription Banner */}
      {billing && (
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl" />
          <div className="relative z-10 space-y-1.5 text-left">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500 text-white rounded-md tracking-wider uppercase">
                Active Subscription
              </span>
              <span className="text-slate-400 text-xs font-medium">| Auto-renewal enabled</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              {billing.planName}
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </h2>
            <p className="text-slate-400 text-xs">
              Next invoice date: <span className="font-semibold text-slate-200">{billing.billingDate}</span>
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <span className="text-slate-400 text-xs block">Days Remaining</span>
              <span className="text-2xl font-black text-indigo-400 font-mono">{daysRemaining} Days</span>
            </div>
            <Link
              to="/billing"
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 border border-slate-700/60 text-indigo-300 hover:text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-indigo-400" />
              Manage Billing
            </Link>
          </div>
        </div>
      )}

      {/* Quick Action Cards */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">Overview</h3>
        <div className="flex gap-3">
          <Link
            to="/jobs/post"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/15 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Post New Job
          </Link>
          <Link
            to="/applicants"
            className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            View All Applicants
            <ArrowUpRight className="w-4 h-4 text-slate-400" />
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Jobs */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1 text-left">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Jobs</span>
            <p className="text-3xl font-black text-slate-800 font-mono">{stats.activeJobs}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        {/* Total Applicants */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1 text-left">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Applicants</span>
            <p className="text-3xl font-black text-slate-800 font-mono">{stats.totalApplicants}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Interviews Scheduled */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1 text-left">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Interviews</span>
            <p className="text-3xl font-black text-slate-800 font-mono">{stats.interviewsScheduled}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Hired Count */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
          <div className="space-y-1 text-left">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hired Count</span>
            <p className="text-3xl font-black text-slate-800 font-mono">{stats.hiredCount}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tables and activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Job Postings (2/3 width on large screens) */}
        <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden lg:col-span-2 flex flex-col text-left">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h4 className="font-bold text-slate-800">Recent Job Postings</h4>
            <Link to="/jobs" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5">
              Manage Jobs
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex-grow overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-3 font-semibold text-slate-500 text-xs uppercase">Job Title</th>
                  <th className="px-6 py-3 font-semibold text-slate-500 text-xs uppercase text-center">Applicants</th>
                  <th className="px-6 py-3 font-semibold text-slate-500 text-xs uppercase text-center">AI Cleared</th>
                  <th className="px-6 py-3 font-semibold text-slate-500 text-xs uppercase text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentJobs.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-slate-400">
                      No jobs posted yet.
                    </td>
                  </tr>
                ) : (
                  recentJobs.map(job => (
                    <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <Link to={`/jobs`} className="font-semibold text-slate-800 hover:text-indigo-600 block">
                          {job.title}
                        </Link>
                        <span className="text-[11px] text-slate-400 mt-0.5 block">{job.location} • {job.type}</span>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-slate-700 font-mono">
                        {job.applicantsCount}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                          {job.aiClearedCount} cleared
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full ${job.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : job.status === 'Paused'
                              ? 'bg-amber-50 text-amber-700'
                              : job.status === 'Draft'
                                ? 'bg-slate-100 text-slate-600'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                        >
                          {job.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Applicant Activity (1/3 width) */}
        <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm flex flex-col text-left">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h4 className="font-bold text-slate-800">Applicant Activity</h4>
            <Link to="/applicants" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-0.5">
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="p-6 flex-grow space-y-4">
            {recentApplicants.length === 0 ? (
              <p className="text-center text-slate-400 py-8">No applicant activity yet.</p>
            ) : (
              recentApplicants.map((app, idx) => (
                <div key={app.id} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex-shrink-0 flex items-center justify-center font-bold text-indigo-600 text-xs">
                    {app.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 truncate">
                      {app.name} <span className="font-normal text-slate-500">applied for</span>
                    </p>
                    <p className="text-xs font-bold text-indigo-600 truncate mt-0.5">{app.appliedJobTitle}</p>
                    <span className="text-[10px] text-slate-400 block mt-1">{app.appliedDate}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
