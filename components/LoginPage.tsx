
import React, { useState } from 'react';
import { UserRole } from '../types';
import { ShieldCheck, Mail, Lock, ChevronDown, Loader2 } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, role: UserRole) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CLINIC_STAFF);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const SAGE_GREEN = '#b5c53d';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const validCredentials: Record<string, { role: UserRole; pass: string }> = {
        'clinicstaff@gmail.com': { role: UserRole.CLINIC_STAFF, pass: 'pass@123' },
        'clinic@gmail.com': { role: UserRole.CLINIC, pass: 'pass@123' },
        'agent@gmail.com': { role: UserRole.AGENT, pass: 'pass@123' },
        'management@gmail.com': { role: UserRole.MANAGEMENT, pass: 'pass@123' },
      };

      const user = validCredentials[email.toLowerCase()];

      if (user && user.pass === password && user.role === role) {
        onLogin(email, role);
      } else {
        setError('Invalid credentials or role selection.');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-none shadow-2xl overflow-hidden relative z-10">
        <div className="p-10">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black" style={{ color: SAGE_GREEN }}>MySage</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Login Role</label>
              <div className="relative">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-none px-4 py-3 text-sm font-semibold appearance-none focus:ring-2 focus:ring-slate-400 outline-none pr-10"
                >
                  <option value={UserRole.CLINIC_STAFF}>Clinic Staff</option>
                  <option value={UserRole.CLINIC}>Clinic</option>
                  <option value={UserRole.AGENT}>Agent</option>
                  <option value={UserRole.MANAGEMENT}>Management</option>
                </select>
                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-none pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-none pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-slate-400 outline-none transition-all"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-medium flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full text-white font-bold py-4 rounded-none transition-all flex items-center justify-center disabled:opacity-70 shadow-md"
              style={{ backgroundColor: SAGE_GREEN }}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In to Portal'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium">Demo Credentials Provided</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
