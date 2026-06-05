import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import {
  ChevronLeft,
  Mail,
  Phone,
  FileText,
  Download,
  Eye,
  Award,
  BookOpen,
  Calendar,
  Save,
  MessageSquare,
  Clock,
  AlertCircle
} from 'lucide-react';
import Modal from '../../components/ui/Modal';

const ApplicantDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [applicant, setApplicant] = useState(null);
  const [currentStatus, setCurrentStatus] = useState('New');
  const [internalNotes, setInternalNotes] = useState('');
  const [previewResumeOpen, setPreviewResumeOpen] = useState(false);

  // Scheduling & Outcome States
  const [recruiters, setRecruiters] = useState([]);
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewTime, setInterviewTime] = useState('');
  const [interviewMode, setInterviewMode] = useState('');
  const [assignedRecruiter, setAssignedRecruiter] = useState('');
  const [outcome, setOutcome] = useState('Pass');
  const [outcomeRemarks, setOutcomeRemarks] = useState('');

  useEffect(() => {
    const data = mockDb.getApplicant(id);
    if (!data) {
      toast.error('Applicant not found.');
      navigate('/applicants');
      return;
    }
    setApplicant(data);
    setCurrentStatus(data.currentStatus);
    setInternalNotes(data.internalNotes || '');

    const team = mockDb.getTeam() || [];
    const activeRecruiters = team.filter(t => t.status === 'Active');
    setRecruiters(activeRecruiters);

    if (data.interview) {
      setInterviewDate(data.interview.date || '');
      setInterviewTime(data.interview.time || '');
      setInterviewMode(data.interview.mode || '');
      setAssignedRecruiter(data.interview.recruiter || '');
      setOutcome(data.interview.outcome || 'Pass');
      setOutcomeRemarks(data.interview.remarks || '');
    }
  }, [id, navigate, toast]);

  const handleSave = () => {
    mockDb.updateApplicant(id, {
      currentStatus,
      internalNotes
    });
    toast.success('Applicant details updated successfully!');
    navigate('/applicants');
  };

  const handleScheduleInterview = (e) => {
    e.preventDefault();
    if (!interviewDate || !interviewTime || !interviewMode || !assignedRecruiter) {
      toast.warning('Please fill in all interview fields.');
      return;
    }

    const interviewData = {
      date: interviewDate,
      time: interviewTime,
      mode: interviewMode,
      recruiter: assignedRecruiter,
      outcome: '',
      remarks: ''
    };

    mockDb.updateApplicant(id, {
      currentStatus: 'Interview Scheduled',
      interview: interviewData,
      internalNotes
    });

    setCurrentStatus('Interview Scheduled');
    setApplicant(prev => ({
      ...prev,
      currentStatus: 'Interview Scheduled',
      interview: interviewData
    }));

    toast.success(`Interview scheduled! Simulated email invitation sent to ${applicant.email}.`);
  };

  const handleSubmitOutcome = (e) => {
    e.preventDefault();
    let finalStatus = 'Interview Scheduled';
    if (outcome === 'Pass') {
      finalStatus = 'Hired';
    } else if (outcome === 'Fail') {
      finalStatus = 'Rejected';
    } else if (outcome === 'No Show') {
      finalStatus = 'Shortlisted';
    }

    const updatedInterview = {
      ...applicant.interview,
      outcome,
      remarks: outcomeRemarks
    };

    mockDb.updateApplicant(id, {
      currentStatus: finalStatus,
      interview: updatedInterview,
      internalNotes
    });

    setCurrentStatus(finalStatus);
    setApplicant(prev => ({
      ...prev,
      currentStatus: finalStatus,
      interview: updatedInterview
    }));

    if (outcome === 'Pass') {
      toast.success('Candidate successfully marked as Passed and Hired!');
    } else if (outcome === 'Fail') {
      toast.success('Candidate successfully marked as Failed and Rejected.');
    } else {
      toast.info('Candidate marked as No Show. Status set back to Shortlisted.');
    }
  };

  const handleReschedule = () => {
    mockDb.updateApplicant(id, {
      currentStatus: 'Shortlisted'
    });
    setCurrentStatus('Shortlisted');
    setApplicant(prev => ({
      ...prev,
      currentStatus: 'Shortlisted'
    }));
    setInterviewDate('');
    setInterviewTime('');
    setInterviewMode('');
    setAssignedRecruiter('');
    toast.info('Interview status reset. You can now reschedule the interview.');
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const handleDownloadResume = () => {
    toast.info(`Downloading resume: ${applicant.resumeFilename}...`);
    // Simulated download
    const link = document.createElement('a');
    link.href = '#';
    link.setAttribute('download', applicant.resumeFilename);
    document.body.appendChild(link);
    setTimeout(() => {
      document.body.removeChild(link);
      toast.success('Resume downloaded successfully!');
    }, 1000);
  };

  if (!applicant) return null;

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/applicants" className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
          <ChevronLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Candidate Profile</h2>
          <p className="text-xs text-slate-500">Review candidate qualifications, PDF resume, and AI interview evaluations</p>
        </div>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Profile card & contact info */}
        <div className="space-y-6 lg:col-span-1">
          {/* Main Card */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 text-center space-y-4">
            <div className="w-20 h-20 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center font-black text-2xl text-indigo-600 mx-auto shadow-sm">
              {getInitials(applicant.name)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{applicant.name}</h3>
              <span className="text-xs font-semibold text-slate-400 block mt-0.5">Applied for</span>
              <span className="inline-block mt-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-700 text-xs font-bold">
                {applicant.appliedJobTitle}
              </span>
            </div>

            {/* Recruitment Status Changer */}
            <div className="border-t border-slate-100 pt-4 text-left space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase block">Application Status</label>
              <select
                value={currentStatus}
                onChange={(e) => setCurrentStatus(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
              >
                <option value="New">New</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview Scheduled">Interview Scheduled</option>
                <option value="Hired">Hired</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Contact Details Card */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-4">
            <h4 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Contact Details</h4>
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase leading-none">Email Address</span>
                  <a href={`mailto:${applicant.email}`} className="text-xs font-bold text-slate-700 hover:text-indigo-600 truncate block mt-1">
                    {applicant.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase leading-none">Phone Number</span>
                  <a href={`tel:${applicant.phone}`} className="text-xs font-bold text-slate-700 hover:text-indigo-600 block mt-1">
                    {applicant.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase leading-none">Applied Date</span>
                  <span className="text-xs font-bold text-slate-700 block mt-1">{applicant.appliedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Resume Actions Card */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-4">
            <h4 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Attachment</h4>
            <div className="flex items-center gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <FileText className="w-6 h-6 text-indigo-500 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-700 truncate">{applicant.resumeFilename}</p>
                <span className="text-[10px] text-slate-400">PDF Document</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setPreviewResumeOpen(true)}
                className="py-2.5 bg-indigo-50 hover:bg-indigo-100/80 active:bg-indigo-200/80 border border-indigo-100 text-indigo-600 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all"
              >
                <Eye className="w-4 h-4" />
                Preview PDF
              </button>
              <button
                onClick={handleDownloadResume}
                className="py-2.5 bg-slate-800 hover:bg-slate-750 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Right column: AI results, notes */}
        <div className="space-y-6 lg:col-span-2">
          {/* AI Score Banner */}
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-md flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-bold flex items-center gap-1.5">
                <Award className="w-5 h-5" />
                AI Interview Score Summary
              </h3>
              <p className="text-indigo-100 text-xs font-medium">Candidate cleared all AI rounds and threshold values successfully</p>
            </div>
            <div className="bg-white/10 px-4 py-2 border border-white/20 rounded-2xl text-center">
              <span className="text-3xl font-black font-mono block leading-none">
                {applicant.aiScore > 0 ? applicant.aiScore : '--'}
              </span>
              <span className="text-[9px] uppercase font-semibold text-indigo-100 tracking-wider">Overall %</span>
            </div>
          </div>

          {/* AI Rounds details */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-4">
            <h4 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">AI Screening Breakdown</h4>

            {applicant.aiInterviewResults?.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No AI Interview results available for this applicant.</p>
            ) : (
              <div className="space-y-4 divide-y divide-slate-150">
                {applicant.aiInterviewResults?.map((round, index) => (
                  <div key={index} className={`pt-4 ${index === 0 ? 'pt-0' : ''} space-y-2`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">
                        Round {index + 1}: {round.roundName}
                      </span>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded text-xs font-black font-mono ${
                          round.score >= 75
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {round.score}/100
                      </span>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-2.5">
                      <MessageSquare className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-slate-600 leading-relaxed italic">
                        &ldquo;{round.remarks}&rdquo;
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interview Scheduling & Outcome Card */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-4">
            <h4 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2 flex items-center gap-2">
              <Calendar className="w-4.5 h-4.5 text-indigo-500" />
              Interview Scheduler & Outcome
            </h4>

            {currentStatus === 'New' && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex gap-3">
                <AlertCircle className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-left">
                  <h5 className="text-xs font-bold text-slate-700">Interview Scheduling Pending</h5>
                  <p className="text-[11px] text-slate-500 leading-normal font-medium">
                    This candidate has cleared the AI screening rounds. Please change their status to <strong className="text-indigo-600">Shortlisted</strong> using the dropdown on the left to schedule an interview.
                  </p>
                </div>
              </div>
            )}

            {currentStatus === 'Shortlisted' && (
              <form onSubmit={handleScheduleInterview} className="space-y-4 text-left">
                <p className="text-xs text-slate-500 font-medium">Fill in details below to schedule the interview. The candidate will receive a simulated email invite.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Date */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-550 uppercase">Interview Date</label>
                    <input
                      type="date"
                      value={interviewDate}
                      onChange={(e) => setInterviewDate(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-750 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-mono font-bold"
                      required
                    />
                  </div>

                  {/* Time */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-550 uppercase">Interview Time</label>
                    <select
                      value={interviewTime}
                      onChange={(e) => setInterviewTime(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-750 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold"
                      required
                    >
                      <option value="">Select Time</option>
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                    </select>
                  </div>

                  {/* Mode */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-550 uppercase">Interview Mode</label>
                    <select
                      value={interviewMode}
                      onChange={(e) => setInterviewMode(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-750 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold"
                      required
                    >
                      <option value="">Select Mode</option>
                      <option value="Video">Video Call</option>
                      <option value="Phone">Phone Call</option>
                      <option value="In Person">In Person</option>
                    </select>
                  </div>

                  {/* Recruiter */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-550 uppercase">Assigned Recruiter</label>
                    <select
                      value={assignedRecruiter}
                      onChange={(e) => setAssignedRecruiter(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-750 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-bold"
                      required
                    >
                      <option value="">Select Recruiter</option>
                      {recruiters.length === 0 ? (
                        <option value="" disabled>No Recruiters Available</option>
                      ) : (
                        recruiters.map(r => (
                          <option key={r.id} value={r.name}>{r.name} ({r.role})</option>
                        ))
                      )}
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-650/10 flex items-center gap-1.5 transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule Interview
                  </button>
                </div>
              </form>
            )}

            {currentStatus === 'Interview Scheduled' && applicant.interview && (
              <div className="space-y-5 text-left">
                {/* Scheduled details banner */}
                <div className="p-4 bg-blue-50/60 border border-blue-200/40 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-blue-800">
                    <Clock className="w-4.5 h-4.5 text-blue-650" />
                    <span className="text-xs font-bold uppercase tracking-wider">Scheduled Interview</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Date & Time</span>
                      <strong className="text-slate-800">{applicant.interview.date} at {applicant.interview.time}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Interview Mode</span>
                      <strong className="text-slate-800">{applicant.interview.mode}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Assigned Recruiter</span>
                      <strong className="text-slate-800">{applicant.interview.recruiter}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Applicant Email</span>
                      <strong className="text-slate-800 truncate block">{applicant.email}</strong>
                    </div>
                  </div>

                  <div className="border-t border-blue-200/20 pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleReschedule}
                      className="text-xs font-bold text-indigo-650 hover:text-indigo-855 hover:underline"
                    >
                      Reschedule Interview
                    </button>
                  </div>
                </div>

                {/* Outcome Form */}
                <form onSubmit={handleSubmitOutcome} className="space-y-4 border-t border-slate-100 pt-4">
                  <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Update Interview Outcome</h5>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Outcome Radio Buttons */}
                    <div className="space-y-1.5 col-span-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Outcome</label>
                      <div className="flex gap-4 pt-1">
                        <label className="flex items-center gap-1.5 text-xs text-slate-700 font-bold cursor-pointer">
                          <input
                            type="radio"
                            name="outcome"
                            value="Pass"
                            checked={outcome === 'Pass'}
                            onChange={() => setOutcome('Pass')}
                            className="rounded border-slate-350 text-indigo-600 focus:ring-indigo-500"
                          />
                          Pass (Hire)
                        </label>
                        <label className="flex items-center gap-1.5 text-xs text-slate-700 font-bold cursor-pointer">
                          <input
                            type="radio"
                            name="outcome"
                            value="Fail"
                            checked={outcome === 'Fail'}
                            onChange={() => setOutcome('Fail')}
                            className="rounded border-slate-350 text-indigo-600 focus:ring-indigo-500"
                          />
                          Fail (Reject)
                        </label>
                        <label className="flex items-center gap-1.5 text-xs text-slate-700 font-bold cursor-pointer">
                          <input
                            type="radio"
                            name="outcome"
                            value="No Show"
                            checked={outcome === 'No Show'}
                            onChange={() => setOutcome('No Show')}
                            className="rounded border-slate-350 text-indigo-600 focus:ring-indigo-500"
                          />
                          No Show
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Remarks */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Remarks / Notes</label>
                    <textarea
                      rows="3"
                      value={outcomeRemarks}
                      onChange={(e) => setOutcomeRemarks(e.target.value)}
                      placeholder="Enter feedback comments from the interview..."
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-750 placeholder-slate-450 focus:outline-none focus:border-indigo-500 focus:bg-white resize-y"
                      required
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-650/10 flex items-center gap-1.5 transition-all"
                    >
                      <Save className="w-4 h-4" />
                      Save Outcome
                    </button>
                  </div>
                </form>
              </div>
            )}

            {(currentStatus === 'Hired' || currentStatus === 'Rejected') && applicant.interview && applicant.interview.outcome && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs text-left">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-500 uppercase text-[10px]">Interview Conducted</span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${
                      applicant.interview.outcome === 'Pass'
                        ? 'bg-emerald-50 text-emerald-705'
                        : applicant.interview.outcome === 'Fail'
                        ? 'bg-rose-50 text-rose-705'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Outcome: {applicant.interview.outcome}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-semibold">Date & Time</span>
                    <strong className="text-slate-850 font-bold">{applicant.interview.date} at {applicant.interview.time}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-semibold">Interview Mode</span>
                    <strong className="text-slate-855 font-bold">{applicant.interview.mode}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-semibold">Interviewer</span>
                    <strong className="text-slate-855 font-bold">{applicant.interview.recruiter}</strong>
                  </div>
                </div>

                <div className="border-t border-slate-200/60 pt-2">
                  <span className="text-slate-450 block text-[9px] uppercase font-semibold">Interviewer Feedback</span>
                  <p className="text-slate-700 font-medium italic mt-1">&ldquo;{applicant.interview.remarks}&rdquo;</p>
                </div>

                <div className="border-t border-slate-200/60 pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleReschedule}
                    className="text-xs font-bold text-indigo-650 hover:text-indigo-850 hover:underline"
                  >
                    Schedule Another Interview
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Recruiter Notes */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-4">
            <h4 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Internal Recruiter Notes</h4>
            <textarea
              rows="4"
              placeholder="Write assessment comments, scheduling details or hiring feedback..."
              value={internalNotes}
              onChange={(e) => setInternalNotes(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white resize-y"
            />
          </div>

          {/* Action button */}
          <div className="flex justify-end gap-3">
            <Link
              to="/applicants"
              className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-colors"
            >
              Cancel
            </Link>
            <button
              onClick={handleSave}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Details
            </button>
          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      <Modal
        isOpen={previewResumeOpen}
        onClose={() => setPreviewResumeOpen(false)}
        title={`Resume Preview - ${applicant.name}`}
        maxWidth="max-w-2xl"
      >
        <div className="bg-slate-100 border border-slate-200 rounded-xl p-8 shadow-inner space-y-6 text-slate-800 max-h-[70vh] overflow-y-auto font-sans leading-relaxed">
          {/* Header */}
          <div className="text-center border-b border-slate-300 pb-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 leading-none">{applicant.name}</h1>
            <p className="text-sm font-semibold text-slate-500 mt-2">{applicant.appliedJobTitle} Candidate</p>
            <div className="flex justify-center gap-4 text-xs text-slate-500 mt-3">
              <span>{applicant.email}</span>
              <span>•</span>
              <span>{applicant.phone}</span>
              <span>•</span>
              <span>Chennai, TN</span>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase text-indigo-700 tracking-wider">Professional Profile</h2>
            <p className="text-xs text-slate-650">
              Highly motivated and results-driven software professional with multiple years of expertise, specialized in crafting responsive dashboards, writing high-performance client architectures, and collaborating with cross-functional product design cohorts.
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase text-indigo-700 tracking-wider">Work Experience</h2>
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Senior Application Architect | TechCorp India</span>
                  <span className="font-normal text-slate-500 font-mono">2023 - Present</span>
                </div>
                <p className="text-slate-600 mt-1">Lead developer team of 4 frontend engineers, delivering customized enterprise portals and optimizing bundle sizes by 32%.</p>
              </div>
              <div>
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Software Developer | Innovate Solutions Ltd</span>
                  <span className="font-normal text-slate-500 font-mono">2020 - 2023</span>
                </div>
                <p className="text-slate-600 mt-1">Integrated third-party RESTful and WebSocket API endpoints, contributing to core product dashboards utilized by over 50,000 active agents.</p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <h2 className="text-xs font-black uppercase text-indigo-700 tracking-wider">Education</h2>
            <div className="flex justify-between text-xs text-slate-700">
              <span className="font-bold">B.E. Computer Science | Anna University, Chennai</span>
              <span className="font-mono">Graduated 2019</span>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <h2 className="text-xs font-black uppercase text-indigo-700 tracking-wider">Skills & Technologies</h2>
            <div className="flex flex-wrap gap-1.5">
              {['Javascript', 'React.js', 'Redux Toolkit', 'Tailwind CSS', 'Git & CI/CD', 'REST APIs', 'Node.js', 'Vite'].map(skill => (
                <span key={skill} className="px-2.5 py-1 bg-white border border-slate-350 text-[10px] font-bold rounded-lg text-slate-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={() => setPreviewResumeOpen(false)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl"
          >
            Close Preview
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ApplicantDetailPage;
