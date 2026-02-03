
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { TrendingUp, Users, Clock, AlertTriangle } from 'lucide-react';

const data = [
  { name: 'Mon', ev: 400, pa: 240, pi: 100 },
  { name: 'Tue', ev: 300, pa: 139, pi: 210 },
  { name: 'Wed', ev: 200, pa: 980, pi: 290 },
  { name: 'Thu', ev: 278, pa: 390, pi: 200 },
  { name: 'Fri', ev: 189, pa: 480, pi: 250 },
  { name: 'Sat', ev: 239, pa: 380, pi: 210 },
  { name: 'Sun', ev: 349, pa: 430, pi: 150 },
];

const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#ec4899'];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Performance Dashboard</h1>
          <p className="text-slate-500">Real-time metrics for all active workflows.</p>
        </div>
        <div className="flex items-center bg-white p-2 border border-slate-200 rounded-lg space-x-2">
          <span className="text-xs font-bold text-slate-400 px-2 uppercase tracking-widest">Live Feed</span>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Tasks', value: '1,284', change: '+12%', icon: Users, color: 'blue' },
          { label: 'Avg Turnaround', value: '42m', change: '-5%', icon: Clock, color: 'indigo' },
          { label: 'Success Rate', value: '98.2%', change: '+2%', icon: TrendingUp, color: 'emerald' },
          { label: 'SLA Violations', value: '3', change: '0', icon: AlertTriangle, color: 'rose' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 bg-${kpi.color}-50 text-${kpi.color}-600 rounded-lg`}>
                <kpi.icon className="w-6 h-6" />
              </div>
              <span className={`text-xs font-bold ${kpi.change.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
                {kpi.change}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{kpi.label}</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Weekly Volume Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorEv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="ev" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorEv)" />
                <Area type="monotone" dataKey="pa" stroke="#6366f1" strokeWidth={3} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Workflow Split</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'EV', value: 45 },
                    { name: 'PA', value: 25 },
                    { name: 'PI', value: 20 },
                    { name: 'Posting', value: 10 },
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {['EV', 'PA', 'PI', 'Posting'].map((label, i) => (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-sm font-medium text-slate-600">{label}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">
                  {[45, 25, 20, 10][i]}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
