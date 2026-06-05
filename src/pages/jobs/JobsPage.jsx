import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { Search, Plus, Edit2, Trash2, SlidersHorizontal } from 'lucide-react';
import Modal from '../../components/ui/Modal';

const JobsPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All'); // All / Active / Draft / Paused / Closed
  const [deleteJobId, setDeleteJobId] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = () => {
    setJobs(mockDb.getJobs());
  };

  // Filter & search
  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());

    if (activeTab === 'All') return matchesSearch;
    return job.status === activeTab && matchesSearch;
  });


  const handleDeleteConfirm = () => {
    if (deleteJobId) {
      mockDb.deleteJob(deleteJobId);
      toast.success('Job deleted successfully');
      setDeleteJobId(null);
      loadJobs();
    }
  };

  const tabs = ['All', 'Active', 'Draft', 'Paused', 'Closed'];

  return (
    <div className="space-y-6 text-left">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">All Jobs</h2>
          <p className="text-xs text-slate-500">Manage your job vacancies, postings, and AI workflows</p>
        </div>
        <Link
          to="/jobs/post"
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          Post New Job
        </Link>
      </div>

      {/* Tabs and Search Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto pb-1 md:pb-0">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${activeTab === tab
                ? 'bg-indigo-50 text-indigo-700 font-bold'
                : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/60">
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase whitespace-nowrap">Job Info</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase whitespace-nowrap">Location</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase whitespace-nowrap">Salary Range</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase whitespace-nowrap">Posted Date</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center whitespace-nowrap">Applicants</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center whitespace-nowrap">AI Status</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center whitespace-nowrap">Status</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-slate-400">
                    No jobs found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredJobs.map(job => (
                  <tr key={job.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-800 block text-sm">{job.title}</span>
                      <span className="inline-block px-1.5 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-600 rounded mt-1">
                        {job.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs font-medium">{job.location}</td>
                    <td className="px-6 py-4 text-slate-600 text-xs font-medium font-mono">{job.salary}</td>
                    <td className="px-6 py-4 text-slate-500 text-xs whitespace-nowrap">{job.postedDate}</td>
                    <td className="px-6 py-4 text-center font-bold text-slate-800 font-mono text-sm">
                      {job.applicantsCount}
                    </td>
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      {job.aiInterview?.enabled ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold whitespace-nowrap">
                          AI Enabled ({job.aiInterview.rounds.length} R)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-400 text-[10px] font-semibold whitespace-nowrap">
                          AI Disabled
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${job.status === 'Active'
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
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => navigate(`/jobs/edit/${job.id}`)}
                          title="Edit Job"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteJobId(job.id)}
                          title="Delete Job"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteJobId !== null}
        onClose={() => setDeleteJobId(null)}
        title="Delete Job Posting"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete this job posting? This action is permanent and will remove all associated applicant records from the dashboard.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setDeleteJobId(null)}
              className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Delete Job
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default JobsPage;
