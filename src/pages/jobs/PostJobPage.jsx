import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { ChevronLeft, Save, Send, Sparkles, Plus, Trash2 } from 'lucide-react';
import RichTextMock from '../../components/ui/RichTextMock';

const PostJobPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  // Job form states
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [type, setType] = useState('Full-time');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');

  // AI Interview toggle states
  const [aiEnabled, setAiEnabled] = useState(false);
  const [rounds, setRounds] = useState([
    { roundName: 'Technical Round', minScore: 75 }
  ]);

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

  const handleSubmit = (status) => {
    if (!title || !location || !salary || !description || !requirements) {
      toast.warning('Please fill in all core fields before saving.');
      return;
    }

    if (aiEnabled) {
      // Validate rounds
      const invalidRound = rounds.some(r => !r.roundName.trim() || !r.minScore);
      if (invalidRound) {
        toast.warning('Please enter valid round names and passing scores for all AI rounds.');
        return;
      }
    }

    const jobData = {
      title,
      location,
      salary,
      type,
      description,
      requirements,
      status, // 'Draft' or 'Active'
      aiInterview: {
        enabled: aiEnabled,
        rounds: aiEnabled ? rounds : []
      }
    };

    mockDb.saveJob(jobData);
    toast.success(status === 'Draft' ? 'Job saved as Draft' : 'Job published successfully!');
    navigate('/jobs');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Back Header */}
      <div className="flex items-center gap-3">
        <Link to="/jobs" className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
          <ChevronLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Post New Job</h2>
          <p className="text-xs text-slate-500">Create a job vacancy and configure optional automated AI candidate screening</p>
        </div>
      </div>

      {/* Main Form Box */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-6">
        <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3">Job Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Job Title */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Job Title</label>
            <input
              type="text"
              placeholder="e.g. Senior Product Designer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>

          {/* Job Location */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Location</label>
            <input
              type="text"
              placeholder="e.g. Chennai, India (Hybrid)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>

          {/* Salary Range */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Salary Range</label>
            <input
              type="text"
              placeholder="e.g. ₹10,00,000 - ₹15,00,000"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>

          {/* Job Type */}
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

        {/* Editors */}
        <div className="space-y-6">
          <RichTextMock
            label="Job Description"
            placeholder="Outline the job objectives and scope..."
            value={description}
            onChange={setDescription}
            id="job-desc"
          />

          <RichTextMock
            label="Requirements"
            placeholder="List experience, technologies, and skills needed..."
            value={requirements}
            onChange={setRequirements}
            id="job-req"
          />
        </div>

        {/* AI Interview Toggle */}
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

          {/* AI Configuration Box */}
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
                          placeholder="e.g. Technical Quiz, Behavioral Scenario"
                          value={round.roundName}
                          onChange={(e) => handleRoundChange(idx, 'roundName', e.target.value)}
                          className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
                        />
                      </div>
                      <div className="w-full sm:w-36 space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Min Score (%)</label>
                        <input
                          type="number"
                          placeholder="75"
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

        {/* Action buttons */}
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={() => handleSubmit('Draft')}
            className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Save className="w-4 h-4 text-slate-400" />
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => handleSubmit('Active')}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 transition-colors"
          >
            <Send className="w-4 h-4" />
            Publish Job
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostJobPage;
