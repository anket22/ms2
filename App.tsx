
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import IntakeForm from './components/IntakeForm';
import Worklist from './components/Worklist';
import LoginPage from './components/LoginPage';
import DocumentLibrary from './components/DocumentLibrary';
import MySubmissions from './components/MySubmissions';
import { UserRole, WorkflowType } from './types';
import { Bell, User, LogOut, X, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ email: string; role: UserRole } | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState<{id: string, message: string, time: string}[]>([]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === UserRole.CLINIC) {
        setActiveTab('intake');
      } else {
        setActiveTab('dashboard');
      }
    }
  }, [currentUser]);

  const handleLogin = (email: string, role: UserRole) => {
    setCurrentUser({ email, role });
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setShowProfileMenu(false);
  };

  const addNotification = (patientName: string) => {
    const newNotif = {
      id: Math.random().toString(36).substr(2, 9),
      message: `Intake processed for ${patientName}.`,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'intake': return (
        <IntakeForm 
          userRole={currentUser!.role} 
          userId={currentUser!.email} 
          onNotifyClinic={addNotification} 
        />
      );
      case 'document_library': return <DocumentLibrary />;
      case 'my_submissions': return <MySubmissions />;
      case 'ev_worklist': return <Worklist type={WorkflowType.EV} />;
      case 'pa_worklist': return <Worklist type={WorkflowType.PA} />;
      case 'pi_worklist': return <Worklist type={WorkflowType.PI} />;
      case 'posting_worklist': return <Worklist type={WorkflowType.POSTING} />;
      case 'admin': return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400">
          <Settings className="w-12 h-12 mb-4 opacity-20" />
          <p className="font-medium">Admin configuration tools.</p>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={currentUser!.role} 
        userEmail={currentUser!.email}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="flex items-center text-slate-400">
            <span className="text-sm font-medium uppercase tracking-widest">Portal</span>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-sm font-bold text-slate-900 capitalize">{activeTab.replace('_', ' ')}</span>
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative">
              <Bell 
                className="w-5 h-5 text-slate-400 cursor-pointer hover:text-slate-600" 
                onClick={() => setShowNotifPanel(!showNotifPanel)}
              />
              {notifications.length > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 border-2 border-white rounded-full flex items-center justify-center">
                  <span className="text-[10px] text-white font-bold">{notifications.length}</span>
                </div>
              )}

              {showNotifPanel && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-none shadow-2xl border border-slate-100 overflow-hidden z-50">
                  <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                    <span className="font-bold text-slate-800 text-sm">Notifications</span>
                    <button onClick={() => setNotifications([])} className="text-xs text-blue-600 font-bold hover:underline">Clear all</button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-slate-400 text-sm italic">No new alerts.</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="p-4 border-b border-slate-50 hover:bg-slate-100/50 transition-colors group relative">
                          <p className="text-xs text-slate-900 pr-6">{n.message}</p>
                          <p className="text-[10px] text-slate-400 mt-1 font-medium">{n.time}</p>
                          <button onClick={() => removeNotification(n.id)} className="absolute top-4 right-4 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <div 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 rounded-none bg-slate-100 flex items-center justify-center cursor-pointer hover:bg-slate-200 border border-slate-200"
              >
                <User className="w-5 h-5 text-slate-500" />
              </div>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-none shadow-xl border border-slate-100 py-2">
                  <div className="px-4 py-2 border-b border-slate-50">
                    <p className="text-sm font-bold capitalize">{currentUser?.role.toLowerCase().replace('_', ' ')}</p>
                    <p className="text-xs text-slate-500">{currentUser?.email}</p>
                  </div>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors flex items-center">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out Session
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8">
          <div className="h-full">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
