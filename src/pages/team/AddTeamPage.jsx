import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { ChevronLeft, Save, Shield, ShieldAlert } from 'lucide-react';

const AddTeamPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Recruiter');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.warning('Please fill in all fields.');
      return;
    }

    const memberData = {
      name,
      email,
      password,
      role
    };

    mockDb.saveTeamMember(memberData);
    toast.success('Team member added successfully!');
    navigate('/team');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/team" className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
          <ChevronLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Add Team Member</h2>
          <p className="text-xs text-slate-500">Provide credentials and assign panel roles to a new administrator or recruiter</p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 space-y-6">
        <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Member Credentials</h3>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Full Name</label>
              <input
                type="text"
                placeholder="e.g. Abitha Joseph"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Email Address</label>
              <input
                type="email"
                placeholder="abitha@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Set Account Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            {/* Role selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 block">Dashboard Role</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Recruiter option */}
                <div
                  onClick={() => setRole('Recruiter')}
                  className={`p-4 border rounded-xl cursor-pointer transition-all flex items-start gap-3 ${
                    role === 'Recruiter'
                      ? 'border-indigo-500 bg-indigo-50/30 ring-2 ring-indigo-500/10'
                      : 'border-slate-200 hover:border-slate-350 hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg flex-shrink-0 ${role === 'Recruiter' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-550'}`}>
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-850 block">Recruiter Role</span>
                    <span className="text-[10px] text-slate-450 mt-1 block">Limit account access. Can only view and edit jobs and applicant data fields.</span>
                  </div>
                </div>

                {/* Admin option */}
                <div
                  onClick={() => setRole('Admin')}
                  className={`p-4 border rounded-xl cursor-pointer transition-all flex items-start gap-3 ${
                    role === 'Admin'
                      ? 'border-indigo-500 bg-indigo-50/30 ring-2 ring-indigo-500/10'
                      : 'border-slate-200 hover:border-slate-350 hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg flex-shrink-0 ${role === 'Admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-550'}`}>
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-850 block">Admin Role</span>
                    <span className="text-[10px] text-slate-450 mt-1 block">Full system access. Manage configurations, billings, employee logins, and other team members.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <Link
              to="/team"
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-4 h-4" />
              Add Member
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTeamPage;
