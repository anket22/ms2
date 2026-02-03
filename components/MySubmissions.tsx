
import React from 'react';
import { Search, Filter, ShieldCheck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const MySubmissions: React.FC = () => {
  const mockSubmissions = [
    { id: 'MS-881234', patient: 'Sarah Jenkins', date: '2023-11-20', type: 'EV', status: 'Verified', insurance: 'UHC', color: 'green' },
    { id: 'MS-992102', patient: 'Mark Thompson', date: '2023-11-20', type: 'EV', status: 'Pending', insurance: 'Aetna', color: 'amber' },
    { id: 'MS-102931', patient: 'Alice Baker', date: '2023-11-19', type: 'EV', status: 'Verified', insurance: 'BCBS', color: 'green' },
    { id: 'MS-334210', patient: 'Robert Chen', date: '2023-11-18', type: 'EV', status: 'Action Required', insurance: 'Medicare', color: 'rose' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Verified': return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'Pending': return <Clock className="w-4 h-4 text-amber-600" />;
      case 'Action Required': return <AlertCircle className="w-4 h-4 text-rose-600" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My EV Submissions</h1>
          <p className="text-slate-500 mt-1">Track the real-time status of your submitted Eligibility Verifications.</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-none overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filter by Ref or Patient..." 
              className="pl-10 pr-4 py-2 border rounded-none text-sm outline-none focus:border-black w-64"
            />
          </div>
          <button className="p-2 border bg-white rounded-none hover:bg-slate-50 text-slate-600">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-white border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <th className="px-6 py-4">Reference</th>
              <th className="px-6 py-4">Patient Name</th>
              <th className="px-6 py-4">Carrier</th>
              <th className="px-6 py-4">Date Submitted</th>
              <th className="px-6 py-4">Current Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {mockSubmissions.map((sub) => (
              <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-black text-slate-900">{sub.id}</td>
                <td className="px-6 py-4 text-sm font-bold text-slate-700">{sub.patient}</td>
                <td className="px-6 py-4 text-sm text-slate-500 font-medium">{sub.insurance}</td>
                <td className="px-6 py-4 text-sm text-slate-500 font-medium">{sub.date}</td>
                <td className="px-6 py-4">
                  <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter border border-transparent bg-${sub.color}-50 text-${sub.color}-700`}>
                    {getStatusIcon(sub.status)}
                    <span>{sub.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MySubmissions;
