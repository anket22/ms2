
import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Eye, Clock, CheckCircle2, UserCheck, MessageSquare } from 'lucide-react';
import { WorkItem, WorkflowType, WorkStatus } from '../types';

interface WorklistProps {
  type: WorkflowType;
}

const mockWorkItems: WorkItem[] = [
  { id: '1', type: WorkflowType.EV, status: WorkStatus.PENDING, priority: 'High', patientId: 'P-9921', clinicId: 'C-001', createdAt: '2023-11-20T10:30:00Z', metadata: { patient: 'Sarah Jenkins', carrier: 'UHC' } },
  { id: '2', type: WorkflowType.EV, status: WorkStatus.IN_PROGRESS, priority: 'Medium', patientId: 'P-9922', clinicId: 'C-001', createdAt: '2023-11-20T11:15:00Z', metadata: { patient: 'Mark Thompson', carrier: 'Aetna' } },
  { id: '3', type: WorkflowType.PA, status: WorkStatus.PENDING, priority: 'Low', patientId: 'P-9923', clinicId: 'C-002', createdAt: '2023-11-20T09:45:00Z', metadata: { patient: 'Alice Baker', carrier: 'BCBS' } },
  { id: '4', type: WorkflowType.PI, status: WorkStatus.NEEDS_INFO, priority: 'High', patientId: 'P-9924', clinicId: 'C-003', createdAt: '2023-11-20T08:00:00Z', metadata: { patient: 'Robert Chen', carrier: 'Geico' } },
  { id: '5', type: WorkflowType.POSTING, status: WorkStatus.COMPLETED, priority: 'Medium', patientId: 'P-9925', clinicId: 'C-001', createdAt: '2023-11-19T14:20:00Z', metadata: { patient: 'Emily Wilson', carrier: 'Medicare' } },
];

const Worklist: React.FC<WorklistProps> = ({ type }) => {
  const [items] = useState<WorkItem[]>(mockWorkItems.filter(i => i.type === type));
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusStyle = (status: WorkStatus) => {
    switch (status) {
      case WorkStatus.COMPLETED: return 'bg-green-100 text-green-700 border-green-200';
      case WorkStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-700 border-blue-200';
      case WorkStatus.PENDING: return 'bg-slate-100 text-slate-700 border-slate-200';
      case WorkStatus.NEEDS_INFO: return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-600';
      case 'Medium': return 'text-amber-600';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{type} Queue</h1>
          <p className="text-slate-500">Manage pending and active {type.toLowerCase()} requests.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search patients..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-500 tracking-wider">
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Patient & Carrier</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Submitted</th>
                <th className="px-6 py-4">SLA</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getStatusStyle(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-slate-900">{item.metadata.patient}</p>
                      <p className="text-xs text-slate-500">{item.metadata.carrier} • {item.patientId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-semibold flex items-center ${getPriorityStyle(item.priority)}`}>
                      <div className={`w-1.5 h-1.5 rounded-full mr-2 ${
                        item.priority === 'High' ? 'bg-red-500' : item.priority === 'Medium' ? 'bg-amber-500' : 'bg-slate-400'
                      }`} />
                      {item.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <div className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full w-2/3" />
                    </div>
                    <p className="text-[10px] font-bold text-blue-600 mt-1 uppercase">2h remaining</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-white border border-transparent hover:border-slate-200 rounded-md text-blue-600 shadow-sm" title="Process File">
                        <UserCheck className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-white border border-transparent hover:border-slate-200 rounded-md text-slate-400">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {items.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-500 font-medium">Queue is empty. Great job!</p>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Assigned to Me', value: '4', color: 'blue' },
          { label: 'Unassigned', value: '12', color: 'slate' },
          { label: 'Expiring Soon', value: '2', color: 'red' },
          { label: 'Avg Turnaround', value: '1.4h', color: 'green' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            <p className={`text-2xl font-black mt-1 text-${stat.color}-600`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Worklist;
