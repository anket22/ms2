
import React from 'react';
import { 
  LayoutDashboard, 
  FilePlus, 
  ListChecks, 
  ShieldCheck, 
  Gavel, 
  Receipt, 
  Settings,
  Users,
  LogOut,
  FolderOpen,
  History
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
  userEmail: string;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role, userEmail, onLogout }) => {
  const SAGE_GREEN = '#b5c53d';

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.AGENT, UserRole.MANAGEMENT, UserRole.CLINIC_STAFF] },
    { id: 'intake', label: 'Intake', icon: FilePlus, roles: [UserRole.CLINIC_STAFF, UserRole.CLINIC] },
    { id: 'document_library', label: 'Document Library', icon: FolderOpen, roles: [UserRole.CLINIC] },
    { id: 'my_submissions', label: 'My Submissions', icon: History, roles: [UserRole.CLINIC] },
    { id: 'ev_worklist', label: 'EV Worklist', icon: ShieldCheck, roles: [UserRole.AGENT, UserRole.MANAGEMENT] },
    { id: 'pa_worklist', label: 'PA Worklist', icon: ListChecks, roles: [UserRole.AGENT, UserRole.MANAGEMENT] },
    { id: 'pi_worklist', label: 'PI Worklist', icon: Gavel, roles: [UserRole.AGENT, UserRole.MANAGEMENT] },
    { id: 'posting_worklist', label: 'EOB Posting', icon: Receipt, roles: [UserRole.AGENT, UserRole.MANAGEMENT] },
    { id: 'admin', label: 'Admin Console', icon: Settings, roles: [UserRole.MANAGEMENT] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  const getProfileTitle = () => {
    switch (role) {
      case UserRole.CLINIC_STAFF: return 'Clinic Specialist';
      case UserRole.MANAGEMENT: return 'System Admin';
      case UserRole.AGENT: return 'Workflow Agent';
      case UserRole.CLINIC: return 'Clinic';
      default: return 'User';
    }
  };

  return (
    <div className="w-64 bg-white h-screen text-slate-900 fixed left-0 top-0 flex flex-col border-r border-slate-200">
      <div className="p-6">
        <h1 className="text-2xl font-bold" style={{ color: SAGE_GREEN }}>MySage</h1>
        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-semibold italic">Intake & Workflow</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{ 
              backgroundColor: activeTab === item.id ? SAGE_GREEN : 'transparent',
              color: activeTab === item.id ? 'white' : 'black'
            }}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
              activeTab === item.id ? 'shadow-lg shadow-black/5' : 'hover:bg-slate-100'
            }`}
          >
            <item.icon className={`w-5 h-5 mr-3 ${activeTab === item.id ? 'text-white' : 'text-slate-500'}`} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-4">
        <div className="flex items-center space-x-3 px-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md" style={{ backgroundColor: SAGE_GREEN }}>
            <Users className="w-5 h-5 text-white" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate leading-tight text-slate-900">{getProfileTitle()}</p>
            <p className="text-[10px] text-slate-500 truncate mt-0.5">{userEmail}</p>
          </div>
        </div>

        <button onClick={onLogout} className="w-full flex items-center px-4 py-2.5 text-xs font-bold text-rose-500 hover:bg-rose-50 rounded-lg transition-all group">
          <LogOut className="w-4 h-4 mr-3 group-hover:translate-x-1 transition-transform" />
          Log Out Session
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
