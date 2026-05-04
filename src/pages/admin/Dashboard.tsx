import React from 'react';
import { Users, MessageSquare, Database, Activity, AlertCircle, TrendingUp, UserCheck, Clock } from 'lucide-react';
import { MOCK_CHARACTERS } from '@/mockData';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '12.4k', delta: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Conversations', value: '45.2k', delta: '+18%', icon: MessageSquare, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Token Usage', value: '2.4M', delta: '+5%', icon: Database, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Error Rate', value: '0.04%', delta: '-1%', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Overview</h1>
        <p className="text-gray-500 text-sm">Real-time performance and usage metrics across the platform.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                <span className={clsx("text-xs font-bold", stat.delta.startsWith('+') ? 'text-green-500' : 'text-rose-500')}>
                  {stat.delta}
                </span>
              </div>
            </div>
            <div className={clsx("p-4 rounded-xl", stat.bg, stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Popular Characters */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              Hot Characters
            </h3>
            <button className="text-xs font-bold text-indigo-600">Full Report</button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Character</th>
                <th className="px-6 py-4 text-center">Interactions</th>
                <th className="px-6 py-4 text-center">Avg Session</th>
                <th className="px-6 py-4 text-right">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_CHARACTERS.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={c.avatar} className="w-8 h-8 rounded-lg object-cover" />
                      <span className="text-sm font-bold text-gray-900">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-gray-600">{(c.interactionCount / 1000).toFixed(1)}k</td>
                  <td className="px-6 py-4 text-center font-medium text-gray-600">12.4m</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-xs font-bold text-green-600 uppercase">Optimal</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Events Log */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-gray-50">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-rose-500" />
              System Log
            </h3>
          </div>
          <div className="p-4 space-y-4">
             {[1, 2, 3, 4, 5].map(i => (
               <div key={i} className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-none last:pb-0">
                  <div className="p-2 bg-gray-50 rounded-lg text-gray-400">
                     <Clock className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                     <p className="text-xs font-bold text-gray-900 leading-tight">Config Updated: Orion Black</p>
                     <p className="text-[10px] text-gray-400 font-medium">12:35 PM • Administrator</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function clsx(...args: any[]) {
  return args.filter(Boolean).join(' ');
}
