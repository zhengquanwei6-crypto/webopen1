import React, { useState, useEffect } from 'react';
import { ArrowLeft, Brain, Trash2, Edit3, Power, MessageSquare, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api, MOCK_MEMORIES } from '@/mockData';
import { MemoryItem } from '@/types';
import { cn } from '@/lib/utils';

export default function MemoryManager() {
  const navigate = useNavigate();
  const [memories, setMemories] = useState<MemoryItem[]>([]);

  useEffect(() => {
    // In real app, we fetch from API
    setMemories(MOCK_MEMORIES);
  }, []);

  return (
    <div className="flex flex-col h-full bg-[#fcfcfc]">
       <header className="h-16 flex items-center px-4 sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-50 z-10">
        <button onClick={() => navigate(-1)} className="p-2 text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="flex-1 text-center font-bold text-lg mr-10 leading-tight">Digital Memory</h2>
      </header>

      <div className="p-5 flex-1 space-y-6 overflow-y-auto pb-24">
         <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
            <Brain className="absolute -right-4 -top-4 w-32 h-32 text-indigo-500 opacity-20" />
            <h3 className="text-xl font-bold mb-2 relative z-10">Neural Hub</h3>
            <p className="text-indigo-100 text-xs relative z-10 leading-relaxed font-medium">
               This is the core of your AI's evolution. They remember facts, preferences, and events to make every conversation personal.
            </p>
         </div>

         <div className="flex items-center justify-between px-1">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Memories ({memories.length})</h4>
            <button className="text-xs font-bold text-indigo-600 flex items-center gap-1">
               <Plus className="w-3 h-3" /> Add Fresh Memory
            </button>
         </div>

         <div className="space-y-4">
            {memories.map(mem => (
               <div key={mem.id} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                     <span className={cn(
                       "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider",
                        mem.type === 'preference' ? "bg-purple-50 text-purple-600" : "bg-blue-50 text-blue-600"
                     )}>
                       {mem.type}
                     </span>
                     <div className="flex gap-2">
                        <button className="p-1 text-gray-400 hover:text-indigo-600"><Edit3 className="w-4 h-4" /></button>
                        <button className="p-1 text-gray-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                     </div>
                  </div>
                  <p className="text-sm font-semibold text-gray-800 leading-relaxed">{mem.content}</p>
                  <div className="pt-2 flex items-center justify-between border-t border-gray-50">
                     <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
                        <MessageSquare className="w-3 h-3" />
                        From "Elara Windrunner"
                     </div>
                     <button className={cn(
                       "flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest",
                       mem.enabled ? "text-green-500 border-green-500" : "text-gray-300 border-gray-300"
                     )}>
                        <Power className="w-3 h-3" />
                        {mem.enabled ? 'Enabled' : 'Disabled'}
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
