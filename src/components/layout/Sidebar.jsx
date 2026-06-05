import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Briefcase,
  UserCheck,
  Users,
  Shield,
  Building,
  CreditCard,
  X
} from 'lucide-react';
import logo from '../../assets/logo.png';
const Sidebar = ({ isOpen, onClose, isCollapsed }) => {
  const location = useLocation();
  const { user, hasPermission } = useAuth();

  const menuItems = [
    {
      title: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
      module: 'dashboard'
    },
    {
      title: 'Job Management',
      path: '/jobs',
      icon: Briefcase,
      module: 'jobs'
    },
    {
      title: 'Applicants',
      path: '/applicants',
      icon: UserCheck,
      module: 'applicants'
    },
    {
      title: 'Employee Accounts',
      path: '/employees',
      icon: Users,
      module: 'employees'
    },
    {
      title: 'Team Management',
      path: '/team',
      icon: Shield,
      module: 'team'
    },
    {
      title: 'Company Profile',
      path: '/profile',
      icon: Building,
      module: 'profile'
    },
    {
      title: 'Subscription & Billing',
      path: '/billing',
      icon: CreditCard,
      module: 'billing'
    }
  ];

  const filteredItems = menuItems.filter(item => hasPermission(item.module));

  return (
    <>
      {/* Mobile Sidebar Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-surface-900 text-slate-300 border-r border-surface-800/50 transition-all duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
          } ${isCollapsed ? 'lg:w-16' : 'lg:w-64'}`}
      >
        {/* Brand / Logo */}
        <div className={`flex items-center px-6 h-16 border-b border-surface-800/50 bg-surface-950 transition-all duration-300 ${isCollapsed ? 'lg:px-3 lg:justify-center' : 'justify-between'
          }`}>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-surface-900 flex items-center justify-center overflow-hidden p-1 shadow-md border border-surface-800/60 flex-shrink-0">
              <img src={logo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col animate-fade-in">
                <span className="font-extrabold text-sm tracking-tight text-white whitespace-nowrap">Iris Coders</span>
                <span className="text-[9px] text-primary-400 font-bold uppercase tracking-wider mt-0.5 whitespace-nowrap">Admin Panel</span>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-6 space-y-1.5 overflow-y-auto">
          {filteredItems.map(item => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                onClick={onClose}
                className={`flex items-center text-sm font-semibold transition-all duration-200 ${isActive
                    ? 'bg-primary-600/10 text-primary-400 border-l-4 border-primary-500 rounded-r-xl rounded-l-none'
                    : 'text-slate-400 hover:bg-surface-800/50 hover:text-white'
                  } ${isCollapsed
                    ? 'lg:justify-center lg:py-3.5 lg:px-0'
                    : 'py-2.5 pl-4 pr-4 gap-3'
                  }`}
                title={isCollapsed ? item.title : undefined}
              >
                <Icon className={`w-4.5 h-4.5 transition-colors flex-shrink-0 ${isActive ? 'text-primary-400' : 'text-slate-500'}`} />
                <span className={`${isCollapsed ? 'lg:hidden' : 'block'} whitespace-nowrap`}>
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Footer User Profile Card */}
        {user && (
          <div className={`p-4 border-t border-surface-800/50 bg-surface-950 transition-all duration-300 ${isCollapsed ? 'lg:flex lg:justify-center lg:px-2' : ''
            }`}>
            <div className={`flex items-center ${isCollapsed ? 'lg:justify-center lg:gap-0' : 'gap-3'}`}>
              <div className="w-9 h-9 rounded-xl bg-primary-950/50 border border-primary-900/50 flex items-center justify-center font-bold text-primary-300 text-sm uppercase flex-shrink-0">
                {user.name.substring(0, 2)}
              </div>
              <div className={`flex-1 min-w-0 ${isCollapsed ? 'lg:hidden' : 'block'}`}>
                <p className="text-xs font-bold text-white truncate">{user.name}</p>
                <span className="inline-block px-1.5 py-0.5 text-[9px] font-bold bg-primary-900/40 text-primary-300 rounded-md uppercase tracking-wider mt-0.5">
                  {user.role}
                </span>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
