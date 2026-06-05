import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Menu, Bell, LogOut, Code, User } from 'lucide-react';
import { mockDb } from '../../api/mockDb';

const Topbar = ({ onMobileMenuToggle, onDesktopCollapseToggle, isCollapsed }) => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const companyCode = mockDb.getCompanyCode();

  const mockNotifications = [
    { id: 1, text: 'New application received for HR Manager role', time: '5m ago' },
    { id: 2, text: 'Suresh Kumar cleared Round 2 (Communication) with 90/100', time: '1h ago' },
    { id: 3, text: 'AI Interview rounds configured successfully for UI/UX Designer', time: 'Yesterday' }
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(companyCode);
    toast.success('Company code copied to clipboard!');
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 h-16 bg-white border-b border-slate-200/80 shadow-sm">
      {/* Left side: Hamburger menu & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden focus:outline-none"
        >
          <Menu className="w-6 h-6" />
        </button>
        {/* Toggle Collapse Sidebar on Desktop */}
        <button
          onClick={onDesktopCollapseToggle}
          className="hidden lg:flex p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 focus:outline-none"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Right side: Company Code, Notifications, User Menu */}
      <div className="flex items-center gap-4">
        {/* Company Code Display */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-lg">
          <Code className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-semibold text-slate-600">Company Code:</span>
          <button
            onClick={handleCopyCode}
            title="Click to copy"
            className="text-xs font-bold text-indigo-700 hover:text-indigo-900 select-all cursor-pointer font-mono"
          >
            {companyCode}
          </button>
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg relative focus:outline-none"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white" />
          </button>

          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-2 animate-fade-in">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-800">Notifications</p>
                </div>
                <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                  {mockNotifications.map(n => (
                    <div key={n.id} className="px-4 py-3 hover:bg-slate-50 transition-colors">
                      <p className="text-xs text-slate-600">{n.text}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Separator */}
        <div className="w-px h-6 bg-slate-200" />

        {/* User Card & Logout */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-xs font-semibold text-slate-700">{user?.name}</span>
            <span className="text-[10px] text-slate-400 capitalize">{user?.role}</span>
          </div>
          <button
            onClick={handleLogout}
            title="Logout"
            className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors focus:outline-none"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
