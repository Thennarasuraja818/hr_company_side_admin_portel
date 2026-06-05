import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import {
  Search,
  UserCheck,
  XCircle,
  ChevronRight,
  SlidersHorizontal,
  List,
  Calendar as CalendarIcon,
  Clock,
  Video,
  Phone,
  User,
  AlertCircle
} from 'lucide-react';

const ApplicantsPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [applicants, setApplicants] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'calendar'
  const [selectedDay, setSelectedDay] = useState(null); // Selected day of month

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJobId, setSelectedJobId] = useState('All');
  const [selectedAiStatus, setSelectedAiStatus] = useState('All');
  const [selectedCurrentStatus, setSelectedCurrentStatus] = useState('All');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setApplicants(mockDb.getApplicants());
    setJobs(mockDb.getJobs());
  };

  // Filters
  const filteredApplicants = applicants.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesJob = selectedJobId === 'All' || app.appliedJobId === selectedJobId;
    const matchesAi = selectedAiStatus === 'All' || app.aiStatus === selectedAiStatus;
    const matchesStatus = selectedCurrentStatus === 'All' || app.currentStatus === selectedCurrentStatus;

    return matchesSearch && matchesJob && matchesAi && matchesStatus;
  });

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(filteredApplicants.map(app => app.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id, checked) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
    }
  };

  const handleBulkAction = (actionStatus) => {
    if (selectedIds.length === 0) {
      toast.warning('Please select at least one applicant.');
      return;
    }

    mockDb.bulkUpdateApplicantsStatus(selectedIds, actionStatus);
    toast.success(`Bulk updated ${selectedIds.length} applicants to ${actionStatus}`);
    setSelectedIds([]);
    loadData();
  };

  const aiStatuses = ['All', 'AI Rounds Cleared', 'AI Interview Pending', 'Failed'];
  const currentStatuses = ['All', 'New', 'Shortlisted', 'Interview Scheduled', 'Hired', 'Rejected'];

  // Calendar variables (June 2026)
  const year = 2026;
  const month = 5; // June (0-indexed)
  const monthName = 'June 2026';
  
  const firstDayIndex = new Date(year, month, 1).getDay(); // Day index for June 1st
  const totalDays = new Date(year, month + 1, 0).getDate(); // 30
  
  const calendarCells = [];
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= totalDays; d++) {
    calendarCells.push(d);
  }

  // Get applicants with scheduled interviews
  const scheduledApplicants = applicants.filter(app => app.interview && app.interview.date);

  const formatDateDayString = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${parseInt(d)} ${months[parseInt(m) - 1]}`;
  };

  const getInterviewsForDay = (day) => {
    const dateFormatted = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return scheduledApplicants.filter(app => app.interview.date === dateFormatted);
  };

  // Sort upcoming interviews
  const allScheduledInterviews = [...scheduledApplicants].sort((a, b) => {
    const dateA = new Date(`${a.interview.date} ${a.interview.time}`);
    const dateB = new Date(`${b.interview.date} ${b.interview.time}`);
    return dateA - dateB;
  });

  const displayedInterviews = selectedDay
    ? getInterviewsForDay(selectedDay)
    : allScheduledInterviews;

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Applicants Management</h2>
          <p className="text-xs text-slate-500">Track and manage candidates, check AI interview results, and schedule interviews</p>
        </div>
        
        {/* Tab switchers */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/40 self-start md:self-auto shadow-inner">
          <button
            onClick={() => setActiveTab('list')}
            className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${
              activeTab === 'list'
                ? 'bg-white text-indigo-650 shadow-sm border border-slate-200/10'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <List className="w-4 h-4" />
            Candidates List
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all relative ${
              activeTab === 'calendar'
                ? 'bg-white text-indigo-650 shadow-sm border border-slate-200/10'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            Interview Calendar
            {scheduledApplicants.length > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 absolute right-2 top-2"></span>
            )}
          </button>
        </div>
      </div>

      {activeTab === 'list' ? (
        <>
          {/* Bulk actions / Stats bar */}
          {selectedIds.length > 0 && (
            <div className="bg-indigo-900 text-white px-6 py-3.5 rounded-2xl flex items-center justify-between shadow-md animate-fade-in">
              <span className="text-xs font-semibold font-mono">
                {selectedIds.length} candidate{selectedIds.length > 1 ? 's' : ''} selected
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleBulkAction('Shortlisted')}
                  className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                >
                  <UserCheck className="w-4 h-4" />
                  Shortlist
                </button>
                <button
                  onClick={() => handleBulkAction('Rejected')}
                  className="px-3.5 py-1.5 bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
              </div>
            </div>
          )}

          {/* Filter Options */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
              Filter Candidates
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search by Name */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase">Search Name</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Applicant name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Job Filter */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase">Applied Job</label>
                <select
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                >
                  <option value="All">All Jobs</option>
                  {jobs.map(j => (
                    <option key={j.id} value={j.id}>{j.title}</option>
                  ))}
                </select>
              </div>

              {/* AI Status Filter */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase">AI Status</label>
                <select
                  value={selectedAiStatus}
                  onChange={(e) => setSelectedAiStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                >
                  {aiStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              {/* Recruitment Status Filter */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase">Applicant Status</label>
                <select
                  value={selectedCurrentStatus}
                  onChange={(e) => setSelectedCurrentStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                >
                  {currentStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Table list */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200/60">
                    <th className="px-6 py-3.5 w-12 text-center">
                      <input
                        type="checkbox"
                        checked={filteredApplicants.length > 0 && selectedIds.length === filteredApplicants.length}
                        onChange={handleSelectAll}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </th>
                    <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Applicant Info</th>
                    <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Applied Job</th>
                    <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center">AI Status</th>
                    <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center">AI Score</th>
                    <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Applied Date</th>
                    <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center">Status</th>
                    <th className="px-6 py-3.5 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApplicants.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-12 text-center text-slate-400">
                        No candidates found matching filters.
                      </td>
                    </tr>
                  ) : (
                    filteredApplicants.map(app => {
                      const isChecked = selectedIds.includes(app.id);

                      return (
                        <tr
                          key={app.id}
                          onClick={() => navigate(`/applicants/${app.id}`)}
                          className="hover:bg-indigo-50/20 transition-colors cursor-pointer"
                        >
                          <td className="px-6 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => handleSelectOne(app.id, e.target.checked)}
                              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-semibold text-slate-800 block text-sm">{app.name}</span>
                            <span className="text-[11px] text-slate-400 block mt-0.5">{app.email}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-slate-700 font-medium text-xs block">{app.appliedJobTitle}</span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                                app.aiStatus === 'AI Rounds Cleared'
                                  ? 'bg-indigo-50 text-indigo-700'
                                  : app.aiStatus === 'AI Interview Pending'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-rose-50 text-rose-705'
                              }`}
                            >
                              {app.aiStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center font-bold text-slate-700 font-mono text-sm">
                            {app.aiScore > 0 ? `${app.aiScore}%` : '--'}
                          </td>
                          <td className="px-6 py-4 text-slate-500 text-xs">{app.appliedDate}</td>
                          <td className="px-6 py-4 text-center">
                            <span
                              className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-full ${
                                app.currentStatus === 'Hired'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50'
                                  : app.currentStatus === 'Shortlisted'
                                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/50'
                                  : app.currentStatus === 'Interview Scheduled'
                                  ? 'bg-blue-50 text-blue-700 border border-blue-200/50'
                                  : app.currentStatus === 'New'
                                  ? 'bg-slate-105 text-slate-600'
                                  : 'bg-rose-50 text-rose-700 border border-rose-200/50'
                              }`}
                            >
                              {app.currentStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* INTERVIEW CALENDAR TAB */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Calendar Grid */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-sm">{monthName}</h3>
              {selectedDay && (
                <button
                  onClick={() => setSelectedDay(null)}
                  className="text-xs text-indigo-600 font-bold hover:underline"
                >
                  Show All Month
                </button>
              )}
            </div>

            {/* Grid days label */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 border-b border-slate-100 pb-2">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            {/* Monthly Grid */}
            <div className="grid grid-cols-7 gap-2 text-center">
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="h-10"></div>;
                }

                const dayInterviews = getInterviewsForDay(day);
                const hasInterviews = dayInterviews.length > 0;
                const isSelected = selectedDay === day;

                return (
                  <button
                    key={`day-${day}`}
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    className={`h-10 relative flex flex-col items-center justify-center rounded-xl text-xs transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20'
                        : hasInterviews
                        ? 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold border border-indigo-200/40'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span>{day}</span>
                    {hasInterviews && !isSelected && (
                      <span className="absolute bottom-1 w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200/60 rounded-xl flex gap-2">
              <AlertCircle className="w-4.5 h-4.5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-500 leading-normal">
                Days with <span className="font-bold text-indigo-600">blue indicators</span> have scheduled interviews. Click a day to filter, or select any interview block to manage.
              </p>
            </div>
          </div>

          {/* Right Column: Schedule List */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" />
              {selectedDay
                ? `Interviews on ${selectedDay} June 2026`
                : 'All Scheduled Interviews (June 2026)'}
              <span className="px-2 py-0.5 text-[11px] font-bold bg-slate-100 text-slate-600 rounded-md">
                {displayedInterviews.length}
              </span>
            </h3>

            <div className="space-y-3">
              {displayedInterviews.length === 0 ? (
                <div className="bg-white border border-slate-200/60 rounded-2xl p-8 text-center text-slate-400">
                  No interviews scheduled for {selectedDay ? `${selectedDay} June 2026` : 'this month'}.
                </div>
              ) : (
                displayedInterviews.map(app => {
                  const mode = app.interview.mode;
                  const modeBadgeColor =
                    mode === 'Video'
                      ? 'bg-purple-50 text-purple-750 border-purple-100'
                      : mode === 'Phone'
                      ? 'bg-sky-50 text-sky-750 border-sky-100'
                      : 'bg-emerald-50 text-emerald-750 border-emerald-100';

                  return (
                    <div
                      key={app.id}
                      onClick={() => navigate(`/applicants/${app.id}`)}
                      className="bg-white border border-slate-200/60 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-400/85 hover:shadow-sm transition-all cursor-pointer text-left"
                    >
                      <div className="space-y-2">
                        {/* Time & Mode */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 font-mono">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {app.interview.date ? formatDateDayString(app.interview.date) : ''} at {app.interview.time}
                          </span>
                          <span className={`px-2 py-0.5 border rounded-md text-[10px] font-bold uppercase tracking-wider ${modeBadgeColor}`}>
                            {mode}
                          </span>
                        </div>
                        {/* Candidate & Job */}
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm leading-tight text-indigo-950">{app.name}</h4>
                          <p className="text-xs text-slate-400 mt-0.5">Applied for {app.appliedJobTitle}</p>
                        </div>
                      </div>

                      {/* Recruiter & Status */}
                      <div className="flex flex-row sm:flex-col items-start sm:items-end justify-between sm:justify-center border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0 gap-2">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          <span>Assigned: <strong className="text-slate-800">{app.interview.recruiter}</strong></span>
                        </div>

                        {app.currentStatus === 'Interview Scheduled' ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-750 border border-blue-200/30">
                            Awaiting Outcome
                          </span>
                        ) : (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                              app.currentStatus === 'Hired'
                                ? 'bg-emerald-50 text-emerald-755 border-emerald-200/40'
                                : app.currentStatus === 'Rejected'
                                ? 'bg-rose-50 text-rose-755 border-rose-200/40'
                                : 'bg-slate-50 text-slate-600 border-slate-200/40'
                            }`}
                          >
                            Outcome: {app.currentStatus}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicantsPage;
