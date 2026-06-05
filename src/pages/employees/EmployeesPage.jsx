import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { Search, Plus, Key, ToggleLeft, ToggleRight, Trash2, Code, Share2 } from 'lucide-react';
import Modal from '../../components/ui/Modal';

const EmployeesPage = () => {
  const { toast } = useToast();
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All'); // All / Active / Inactive

  // Modals state
  const [resetPasswordId, setResetPasswordId] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [editEmployee, setEditEmployee] = useState(null);
  const [deleteEmpId, setDeleteEmpId] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    setEmployees(mockDb.getEmployees());
  };

  const companyCode = mockDb.getCompanyCode();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(companyCode);
    toast.success('Company code copied! Share this with employees for mobile login.');
  };

  const handleToggleStatus = (id, name) => {
    mockDb.toggleEmployeeStatus(id);
    toast.success(`Status updated for ${name}`);
    loadEmployees();
  };

  const handleResetPasswordSubmit = (e) => {
    e.preventDefault();
    if (!newPassword.trim()) {
      toast.warning('Please enter a valid password.');
      return;
    }
    mockDb.resetEmployeePassword(resetPasswordId, newPassword);
    toast.success('Password reset successfully!');
    setResetPasswordId(null);
    setNewPassword('');
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editEmployee.name || !editEmployee.email || !editEmployee.username) {
      toast.warning('Please fill in all required fields.');
      return;
    }
    mockDb.saveEmployee(editEmployee);
    toast.success('Employee account updated successfully!');
    setEditEmployee(null);
    loadEmployees();
  };

  const handleDeleteConfirm = () => {
    if (deleteEmpId) {
      mockDb.deleteEmployee(deleteEmpId);
      toast.success('Employee account deleted successfully!');
      setDeleteEmpId(null);
      loadEmployees();
    }
  };

  // Filter employees
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.username.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Employee Accounts</h2>
          <p className="text-xs text-slate-500">Manage employee accounts that authenticate into the Mobile Job Portal</p>
        </div>
        <Link
          to="/employees/create"
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          Create Employee Account
        </Link>
      </div>

      {/* Prominent Company Code Banner */}
      {/* <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 text-white p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full filter blur-xl" />
        <div className="space-y-1 relative z-10">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">Mobile Access Code</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black font-mono tracking-wider text-white">{companyCode}</span>
            <button
              onClick={handleCopyCode}
              title="Copy Code"
              className="p-1 hover:bg-slate-800 rounded text-slate-300 hover:text-white transition-colors"
            >
              <Share2 className="w-4.5 h-4.5" />
            </button>
          </div>
          <p className="text-[11px] text-slate-450">
            Employees require this Company Code along with their username and password to log into the mobile app.
          </p>
        </div>
      </div> */}

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm">
        <div className="flex gap-2">
          {['All', 'Active', 'Inactive'].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${statusFilter === st ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              {st}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search name, email, username..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Table list */}
      <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/60">
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Employee Name</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Email Address</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Username</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Created Date</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase">Last Login</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-center">Status</th>
                <th className="px-6 py-3.5 font-semibold text-slate-500 text-xs uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-slate-400">
                    No employee accounts found.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map(emp => (
                  <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-800 block text-sm">{emp.name}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">{emp.phone}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs font-semibold">{emp.email}</td>
                    <td className="px-6 py-4 text-slate-600 text-xs font-mono">{emp.username}</td>
                    <td className="px-6 py-4 text-slate-550 text-xs">{emp.createdDate}</td>
                    <td className="px-6 py-4 text-slate-500 text-xs font-mono">{emp.lastLogin}</td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${emp.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-150 text-slate-500'
                          }`}
                      >
                        {emp.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setEditEmployee({ ...emp })}
                          title="Edit Employee"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                        >
                          <Edit2Icon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setResetPasswordId(emp.id)}
                          title="Reset Password"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                        >
                          <Key className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(emp.id, emp.name)}
                          title={emp.status === 'Active' ? 'Deactivate' : 'Activate'}
                          className={`p-1.5 rounded-lg transition-colors ${emp.status === 'Active'
                              ? 'text-slate-500 hover:text-rose-600 hover:bg-rose-50'
                              : 'text-slate-500 hover:text-emerald-600 hover:bg-emerald-50'
                            }`}
                        >
                          {emp.status === 'Active' ? <ToggleRight className="w-4.5 h-4.5" /> : <ToggleLeft className="w-4.5 h-4.5" />}
                        </button>
                        <button
                          onClick={() => setDeleteEmpId(emp.id)}
                          title="Delete Employee"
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

      {/* Edit Employee Modal */}
      <Modal
        isOpen={editEmployee !== null}
        onClose={() => setEditEmployee(null)}
        title="Edit Employee Details"
      >
        {editEmployee && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Full Name</label>
              <input
                type="text"
                value={editEmployee.name}
                onChange={(e) => setEditEmployee({ ...editEmployee, name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Email Address</label>
              <input
                type="email"
                value={editEmployee.email}
                onChange={(e) => setEditEmployee({ ...editEmployee, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Phone Number</label>
              <input
                type="text"
                value={editEmployee.phone}
                onChange={(e) => setEditEmployee({ ...editEmployee, phone: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">Username</label>
              <input
                type="text"
                value={editEmployee.username}
                onChange={(e) => setEditEmployee({ ...editEmployee, username: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
                required
              />
            </div>
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditEmployee(null)}
                className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Reset Password Modal */}
      <Modal
        isOpen={resetPasswordId !== null}
        onClose={() => {
          setResetPasswordId(null);
          setNewPassword('');
        }}
        title="Reset Password"
      >
        <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600">New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setResetPasswordId(null);
                setNewPassword('');
              }}
              className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Update Password
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Employee Modal */}
      <Modal
        isOpen={deleteEmpId !== null}
        onClose={() => setDeleteEmpId(null)}
        title="Delete Employee Account"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete this employee account? They will lose access to the mobile application immediately.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setDeleteEmpId(null)}
              className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Delete Account
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// Quick Edit Icon helper
const Edit2Icon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

export default EmployeesPage;
