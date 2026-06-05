import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { ChevronLeft, Save, Sparkles, Smartphone, ShieldCheck, Mail } from 'lucide-react';

const CreateEmployeePage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [sendEmail, setSendEmail] = useState(true);

  const companyCode = mockDb.getCompanyCode();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !username || !password) {
      toast.warning('Please fill in all required fields.');
      return;
    }

    const employeeData = {
      name,
      email,
      phone,
      username,
      password
    };

    mockDb.saveEmployee(employeeData);

    if (sendEmail) {
      toast.success(`Account created! Credentials sent to ${email}`);
    } else {
      toast.success('Account created successfully');
    }

    navigate('/employees');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/employees" className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
          <ChevronLeft className="w-5 h-5 text-slate-500" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Create Employee Account</h2>
          <p className="text-xs text-slate-500">Configure login credentials for an employee to authenticate in the mobile portal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Card (2/3 width) */}
        <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 lg:col-span-2 space-y-6">
          <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Employee Information</h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  placeholder="john.doe@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Phone Number</label>
                <input
                  type="text"
                  placeholder="e.g. +91 99999 88888"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                />
              </div>

              {/* Username */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Username</label>
                <input
                  type="text"
                  placeholder="e.g. john_doe"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-mono"
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Temporary Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Company Code (Read Only) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500">Company Code (Auto-filled)</label>
                <input
                  type="text"
                  value={companyCode}
                  readOnly
                  className="w-full px-3.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-500 font-mono font-bold select-all cursor-not-allowed"
                />
              </div>
            </div>

            {/* Email Checkbox */}
            <div className="flex items-center gap-2.5 pt-2">
              <input
                type="checkbox"
                id="send-email"
                checked={sendEmail}
                onChange={(e) => setSendEmail(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="send-email" className="text-xs font-medium text-slate-600 cursor-pointer flex items-center gap-1">
                <Mail className="w-4 h-4 text-slate-400" />
                Send credentials to employee email address
              </label>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Link
                to="/employees"
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 transition-colors"
              >
                <Save className="w-4 h-4" />
                Create Account
              </button>
            </div>
          </form>
        </div>

        {/* How it works Information Column (1/3 width) */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
              <Smartphone className="w-5 h-5 text-indigo-400" />
              Mobile App Access Flow
            </h4>
            <p className="text-xs text-slate-450 leading-relaxed">
              Once created, the employee will receive credentials via email. They can log in to the Iris Coders mobile app with:
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 font-mono">
                  1
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Enter Company Code</p>
                  <span className="text-[10px] text-slate-450 mt-1 block">Specify: <span className="font-mono text-indigo-400 font-bold">{companyCode}</span></span>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 font-mono">
                  2
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Enter Credentials</p>
                  <span className="text-[10px] text-slate-450 mt-1 block">Their unique Username + Password</span>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 font-mono">
                  3
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Access Job Portal</p>
                  <span className="text-[10px] text-slate-455 mt-1 block">Land on the Job Seeker Home dashboard</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 flex items-center gap-2 text-slate-400">
              <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">Secured authentication flow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateEmployeePage;
