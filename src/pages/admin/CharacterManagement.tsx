import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Filter, Eye, UserPlus, Save, X, Bot, Image as ImageIcon } from 'lucide-react';
import { MOCK_CHARACTERS } from '@/mockData';
import { CharacterCard } from '@/types';
import { cn } from '@/lib/utils';

export default function CharacterManagement() {
  const [chars, setChars] = useState<CharacterCard[]>(MOCK_CHARACTERS);
  const [editingChar, setEditingChar] = useState<CharacterCard | null>(null);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Character Management</h1>
          <p className="text-gray-500 text-sm">Create, edit, and moderate AI personas.</p>
        </div>
        <button 
          onClick={() => setEditingChar(MOCK_CHARACTERS[0]) /* Simulate new */}
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Create Character
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center">
         <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Filter by name, tags, or status..."
              className="w-full bg-gray-50 border-none rounded-xl py-2.5 pl-11 pr-5 text-sm"
            />
         </div>
         <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold border border-transparent hover:bg-white hover:border-gray-100 flex items-center gap-2">
               <Filter className="w-4 h-4" />
               Filter
            </button>
         </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {chars.map(char => (
          <div key={char.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
            <div className="h-32 bg-gray-100 relative">
              <img src={char.cover} className="w-full h-full object-cover opacity-50 transition-opacity group-hover:opacity-100" />
              <div className="absolute top-4 left-4 p-1.5 bg-white rounded-xl shadow-md">
                 <img src={char.avatar} className="w-12 h-12 rounded-lg object-cover" />
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                 <button onClick={() => setEditingChar(char)} className="p-2 bg-white/90 backdrop-blur rounded-lg text-gray-600 hover:text-indigo-600 shadow-sm border border-white">
                    <Edit2 className="w-4 h-4" />
                 </button>
                 <button className="p-2 bg-white/90 backdrop-blur rounded-lg text-gray-600 hover:text-rose-600 shadow-sm border border-white">
                    <Trash2 className="w-4 h-4" />
                 </button>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900">{char.name}</h3>
                <span className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest border",
                  char.visibility === 'public' ? "bg-green-50 text-green-600 border-green-100" : "bg-gray-50 text-gray-400 border-gray-100"
                )}>
                  {char.visibility}
                </span>
              </div>
              <p className="text-xs text-gray-500 line-clamp-2 mb-4 h-8 leading-relaxed">
                {char.shortBio}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-4">
                 <div className="flex gap-1">
                   {char.tags.slice(0, 2).map(t => (
                     <span key={t} className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md">
                        {t}
                     </span>
                   ))}
                 </div>
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                    <UserPlus className="w-3 h-3 text-gray-300" />
                    {(char.interactionCount / 1000).toFixed(1)}k
                 </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Simple Editor Modal Overlay */}
      {editingChar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
           <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col h-[85vh] overflow-hidden">
              <header className="p-6 border-b border-gray-100 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                       <Bot className="w-6 h-6" />
                    </div>
                    <div>
                       <h2 className="text-xl font-bold text-gray-900">Edit Archive: {editingChar.name}</h2>
                       <p className="text-xs text-gray-400 font-medium">Unique ID: {editingChar.id}</p>
                    </div>
                 </div>
                 <button onClick={() => setEditingChar(null)} className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
                    <X className="w-6 h-6" />
                 </button>
              </header>

              <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                 {/* Visual Column */}
                 <div className="space-y-6">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50 pb-2">Visual & Identity</h4>
                    <div className="space-y-4">
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-700">Display Name</label>
                          <input type="text" defaultValue={editingChar.name} className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-indigo-100 outline-none" />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-700">Avatar Image</label>
                             <div className="aspect-square bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-400 hover:text-indigo-500 cursor-pointer transition-all">
                                <ImageIcon className="w-8 h-8 mb-2" />
                                <span className="text-[10px] font-bold">Replace Avatar</span>
                             </div>
                          </div>
                          <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-700">Banner Background</label>
                             <div className="aspect-square bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-400 hover:text-indigo-500 cursor-pointer transition-all">
                                <ImageIcon className="w-8 h-8 mb-2" />
                                <span className="text-[10px] font-bold">Replace Banner</span>
                             </div>
                          </div>
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-700">Short Bio</label>
                          <textarea defaultValue={editingChar.shortBio} className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-indigo-100 outline-none h-20 resize-none" />
                       </div>
                    </div>
                 </div>

                 {/* Logic Column */}
                 <div className="space-y-6">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50 pb-2">Behavior & Intelligence</h4>
                    <div className="space-y-4">
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-700">Detailed Personality (Prompt)</label>
                          <textarea defaultValue={editingChar.personality} className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-indigo-100 outline-none h-40 font-mono text-[11px] leading-relaxed" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-700">Sample Opening Lines</label>
                          <textarea defaultValue={editingChar.firstMessage} className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-indigo-100 outline-none h-24 resize-none" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-700">System Visibility</label>
                          <div className="flex gap-4">
                             <label className="flex items-center gap-2 text-sm font-bold text-gray-600">
                                <input type="radio" name="vis" checked={editingChar.visibility === 'public'} className="accent-indigo-600" />
                                Public
                             </label>
                             <label className="flex items-center gap-2 text-sm font-bold text-gray-600">
                                <input type="radio" name="vis" checked={editingChar.visibility === 'private'} className="accent-indigo-600" />
                                Private / Restricted
                             </label>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <footer className="p-6 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-4">
                 <button onClick={() => setEditingChar(null)} className="px-6 py-2.5 rounded-xl font-bold text-sm text-gray-500 hover:text-gray-900 transition-colors">Discard</button>
                 <button 
                  onClick={() => setEditingChar(null)} 
                  className="bg-indigo-600 text-white px-8 py-2.5 rounded-xl font-bold text-sm shadow-xl shadow-indigo-100 flex items-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Save Archive
                </button>
              </footer>
           </div>
        </div>
      )}
    </div>
  );
}
