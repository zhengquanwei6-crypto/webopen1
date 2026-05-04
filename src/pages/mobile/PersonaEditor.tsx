import React, { useState } from 'react';
import { ArrowLeft, Save, Plus, X, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function PersonaEditor() {
  const navigate = useNavigate();
  const [persona, setPersona] = useState({
    nickname: 'Adventurer',
    preferredName: 'Commander',
    gender: 'Male',
    ageRange: '24',
    interests: ['Ancient History', 'Space Exploration'],
    taboos: ['Spiders']
  });

  const [newInterest, setNewInterest] = useState('');

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="h-16 flex items-center px-4 sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-50 z-10">
        <button onClick={() => navigate(-1)} className="p-2 text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="flex-1 text-center font-bold text-lg mr-10 leading-tight">My Persona</h2>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
        <div className="flex flex-col items-center mb-4">
           <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-500 mb-2">
              <User className="w-10 h-10" />
           </div>
           <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">
             Character context: 420 words
           </p>
        </div>

        {/* Basic Info */}
        <section className="space-y-5">
           <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Base Identity</h3>
           <div className="space-y-4">
              <Field label="How should they call you?" value={persona.preferredName} onChange={(v: string) => setPersona({...persona, preferredName: v})} />
              <Field label="Age" value={persona.ageRange} onChange={(v: string) => setPersona({...persona, ageRange: v})} />
              <div className="grid grid-cols-2 gap-3">
                 <button className="py-3 px-4 rounded-xl border border-indigo-600 text-indigo-600 font-bold text-sm bg-indigo-50">Male</button>
                 <button className="py-3 px-4 rounded-xl border border-gray-100 text-gray-400 font-bold text-sm">Female</button>
              </div>
           </div>
        </section>

        {/* Interests */}
        <section className="space-y-4">
           <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Interests</h3>
           <div className="flex flex-wrap gap-2">
              {persona.interests.map(i => (
                <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold">
                  {i}
                  <X className="w-3 h-3 text-gray-400" onClick={() => setPersona({...persona, interests: persona.interests.filter(x => x !== i)})} />
                </div>
              ))}
              <div className="flex items-center bg-indigo-50 rounded-lg px-2">
                <input 
                  className="bg-transparent border-none outline-none text-xs font-bold text-indigo-600 p-1.5 w-20"
                  placeholder="Add..."
                  value={newInterest}
                  onChange={e => setNewInterest(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (setPersona({...persona, interests: [...persona.interests, newInterest]}), setNewInterest(''))}
                />
                <Plus className="w-3.5 h-3.5 text-indigo-400" />
              </div>
           </div>
        </section>

        <section className="space-y-2">
           <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Chat Preference</h3>
           <textarea 
              className="w-full h-32 bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-indigo-100 transition-all font-medium"
              placeholder="Tell the AI how you like to interact (e.g. 'I prefer deep philosophical talk' or 'Keep it light and fun')."
           />
        </section>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-50 max-w-[430px] mx-auto">
         <button 
           onClick={() => navigate(-1)}
           className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 active:scale-95 transition-transform"
         >
           <Save className="w-5 h-5" />
           Save Changes
         </button>
      </footer>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">{label}</label>
      <input 
        type="text" 
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-gray-50 border border-transparent rounded-xl py-3 px-4 text-sm font-bold text-gray-900 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
      />
    </div>
  );
}
