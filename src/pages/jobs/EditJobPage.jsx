import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { ChevronLeft, Save, Sparkles, Plus, Trash2, Users } from 'lucide-react';
import RichTextMock from '../../components/ui/RichTextMock';

const EditJobPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [job, setJob] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [type, setType] = useState('Full-time');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [status, setStatus] = useState('Active');
  const [applicantsCount, setApplicantsCount] = useState(0);

  // AI Interview states
  const [aiEnabled, setAiEnabled] = useState(false);
  const [rounds, setRounds] = useState([]);

  useEffect(() => {
    const data = mockDb.getJob(id);
    if (!data) {
      toast.error('Job not found.');
      navigate('/jobs');
      return;
    }
    setJob(data);

    // Set values
    setTitle(data.title);
    setLocation(data.location);
    setSalary(data.salary);
    setType(data.type);
    setDescription(data.description);
    setRequirements(data.requirements);
    setStatus(data.status);
    setApplicantsCount(data.applicantsCount);
    setAiEnabled(data.aiInterview?.enabled || false);
    setRounds(data.aiInterview?.rounds || []);
  }, [id, navigate, toast]);

  const handleAddRound = () => {
    setRounds(prev => [...prev, { roundName: '', minScore: 70 }]);
  };

  const handleRemoveRound = (idx) => {
    setRounds(prev => prev.filter((_, i) => i !== idx));
  };

  const handleRoundChange = (idx, field, value) => {
    const updated = [...rounds];
    updated[idx] = { ...updated[idx], [field]: value };
    setRounds(updated);
  };

  const handleSave = () => {
    if (!title || !location || !salary || !description || !requirements) {
      toast.warning('Please fill in all core fields before saving.');
      return;
    }

    if (aiEnabled) {
      const invalidRound = rounds.some(r => !r.roundName.trim() || !r.minScore);
      if (invalidRound) {
        toast.warning('Please enter valid round names and passing scores for all AI rounds.');
        return;
      }
    }

    const updatedJob = {
      ...job,
      title,
      location,
      salary,
      type,
      description,
      requirements,
      status,
      aiInterview: {
        enabled: aiEnabled,
        rounds: aiEnabled ? rounds : []
      }
    };

    mockDb.saveJob(updatedJob);
    toast.success('Job changes saved successfully');
    navigate('/jobs');
  };

  if (!job) return null;

  return (
    <div className="space-y-6 text-left">
      {/* Back Header */}
      <div className="flex items-center gap-3">
        <Link to="/jobs" className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
          <ChevronLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Edit Job Details</h2>
          <p className="text-xs text-slate-500">Modify posting details, update vacancy status, or adjust automated screening rounds</p>
        </div>
      </div>

      {/* Stats Quick-read (Applicant count) */}
      <div className="bg-slate-900 border border-slate-800 text-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 block">Total Applied Candidates</span>
            <span className="text-xl font-black font-mono text-white">{applicantsCount} Applicants</span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold text-slate-400 block mb-1.5">Posting Status</span>
          <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
            {['Active', 'Paused', 'Closed'].map(st => (
              <button
                key={st}
                type="button"
                onClick={() => setStatus(st)}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-all ${
                  status === st
                    ? st === 'Active'
                      ? 'bg-emerald-500 text-white'
                      : st === 'Paused'
                      ? 'bg-amber-500 text-white'
                      : 'bg-rose-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Core Form Card */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Salary Range</label>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Job Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
        </div>

        {/* Text Editors */}
        <div className="space-y-6">
          <RichTextMock
            label="Job Description"
            value={description}
            onChange={setDescription}
            id="job-desc-edit"
          />

          <RichTextMock
            label="Requirements"
            value={requirements}
            onChange={setRequirements}
            id="job-req-edit"
          />
        </div>

        {/* AI Configurations Toggle */}
        <div className="border-t border-slate-100 pt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                AI Interview Screening
              </h4>
              <p className="text-xs text-slate-400">Enable automated AI voice/text screening interview rounds for applicants</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={aiEnabled}
                onChange={() => setAiEnabled(!aiEnabled)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          {/* Configuration Detail Cards */}
          {aiEnabled && (
            <div className="bg-slate-50 border border-slate-250 rounded-2xl p-5 space-y-4 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-700">Interview Rounds Configuration</span>
                <button
                  type="button"
                  onClick={handleAddRound}
                  className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-indigo-600 text-xs font-bold rounded-lg transition-all flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Round
                </button>
              </div>

              {rounds.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">No screening rounds configured. Add one below.</p>
              ) : (
                <div className="space-y-3">
                  {rounds.map((round, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-end sm:items-center gap-3 bg-white p-3.5 border border-slate-200 rounded-xl">
                      <div className="flex-1 space-y-1.5 w-full">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Round {idx + 1} Name / Topic</label>
                        <input
                          type="text"
                          value={round.roundName}
                          onChange={(e) => handleRoundChange(idx, 'roundName', e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
                        />
                      </div>
                      <div className="w-full sm:w-36 space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Min Score (%)</label>
                        <input
                          type="number"
                          min="1"
                          max="100"
                          value={round.minScore}
                          onChange={(e) => handleRoundChange(idx, 'minScore', parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 font-mono focus:outline-none focus:border-indigo-500 focus:bg-white"
                        />
                      </div>
                      {rounds.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveRound(idx)}
                          className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action submit button */}
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
          <Link
            to="/jobs"
            className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-colors"
          >
            Cancel
          </Link>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditJobPage;
