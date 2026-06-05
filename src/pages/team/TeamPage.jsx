import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { Plus, Trash2, Info, Shield, ShieldAlert } from 'lucide-react';
import Modal from '../../components/ui/Modal';

const TeamPage = () => {
  const { toast } = useToast();
  const [team, setTeam] = useState([]);
  const [deleteMemberId, setDeleteMemberId] = useState(null);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = () => {
    setTeam(mockDb.getTeam());
  };

  const handleDeleteConfirm = () => {
    if (deleteMemberId) {
      mockDb.removeTeamMember(deleteMemberId);
      toast.success('Team member removed successfully');
      setDeleteMemberId(null);
      loadTeam();
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Team Management</h2>
          <p className="text-xs text-slate-500">Configure administrative access for recruiters and panel admins</p>
        </div>
        <Link
          to="/team/add"
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          Add Team Member
        </Link>
      </div>

      {/* Role Explanations Banner */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-850">Admin Role</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Provides full permissions to post jobs, evaluate candidates, configure company credentials, manage subscription plan pricing and team privileges.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 flex-shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-850">Recruiter Role</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Limited access dashboard. Authorized exclusively to view/post jobs and manage candidate records. System settings and Billing are hidden.
            </p>
          </div>
        </div>
      </div>

      {/* Team Members List */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/60">
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Full Name</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Email Address</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Role Assigned</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center">Status</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {team.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                    No team members set.
                  </td>
                </tr>
              ) : (
                team.map(member => (
                  <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-800 block text-sm">{member.name}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-650 text-xs font-semibold">{member.email}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-bold ${
                          member.role === 'Admin'
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'bg-cyan-50 text-cyan-700'
                        }`}
                      >
                        {member.role === 'Admin' ? <Shield className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                        {member.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          member.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-150 text-slate-500'
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {/* Prevent self deletion logic or simple delete */}
                      <button
                        onClick={() => setDeleteMemberId(member.id)}
                        disabled={team.length <= 1}
                        title="Remove Member"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
        isOpen={deleteMemberId !== null}
        onClose={() => setDeleteMemberId(null)}
        title="Remove Team Member"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to remove this team member? They will lose access to the admin dashboard instantly.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setDeleteMemberId(null)}
              className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Remove Member
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TeamPage;
