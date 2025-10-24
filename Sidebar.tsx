import React from 'react';
import type { ActiveView } from '../types';
import { Icons } from '../constants';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const NavItem: React.FC<{
  // Fix: Changed JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
        isActive
          ? 'bg-purple-100 text-purple-700'
          : 'text-slate-600 hover:bg-slate-200 hover:text-slate-800'
      }`}
    >
      {React.cloneElement(icon, { className: 'w-5 h-5 mr-3' })}
      <span>{label}</span>
    </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-white/80 backdrop-blur-sm p-4 flex flex-col border-r border-slate-200">
      <div className="flex items-center mb-2">
        <Icons.TeaChaiLogo className="w-10 h-10 mr-3 flex-shrink-0" />
        <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-wider">TeachAI</h1>
        </div>
      </div>
       <p className="text-xs text-slate-500 mb-8 ml-14 -mt-1 italic">"Brew your intelligence"</p>

      <nav className="flex flex-col space-y-2">
        <NavItem
          icon={<Icons.Dashboard />}
          label="Dashboard"
          isActive={activeView === 'dashboard'}
          onClick={() => setActiveView('dashboard')}
        />
        <NavItem
          icon={<Icons.Lessons />}
          label="Lessons"
          isActive={activeView === 'lessons'}
          onClick={() => setActiveView('lessons')}
        />
        <NavItem
          icon={<Icons.Projects />}
          label="Projects"
          isActive={activeView === 'projects'}
          onClick={() => setActiveView('projects')}
        />
        <NavItem
          icon={<Icons.Mentor />}
          label="AI Mentor"
          isActive={activeView === 'mentor'}
          onClick={() => setActiveView('mentor')}
        />
      </nav>
    </aside>
  );
};

export default Sidebar;