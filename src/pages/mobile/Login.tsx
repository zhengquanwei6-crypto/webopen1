import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Zap, ArrowRight, ShieldCheck, Github } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const navigate = useNavigate();
  const [isGuest, setIsGuest] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col px-8 pt-24 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center mb-16"
      >
        <div className="w-20 h-20 bg-indigo-600 rounded-[32px] flex items-center justify-center shadow-2xl shadow-indigo-200 mb-8">
           <Zap className="w-10 h-10 text-white fill-white" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Persona AI</h1>
        <p className="text-gray-400 text-center text-sm font-medium leading-relaxed px-4">
          The next generation of AI companionship. Virtual friends that grow with you.
        </p>
      </motion.div>

      <div className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="email" 
            placeholder="Email address"
            className="w-full bg-gray-50 border border-transparent rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="password" 
            placeholder="Password"
            className="w-full bg-gray-50 border border-transparent rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
          />
        </div>
        <button 
          onClick={() => navigate('/chat')}
          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          Sign In
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="my-8 flex items-center gap-4">
        <div className="h-px bg-gray-100 flex-1" />
        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Or continue with</span>
        <div className="h-px bg-gray-100 flex-1" />
      </div>

      <div className="flex gap-4 mb-8">
        <button className="flex-1 py-3.5 border border-gray-100 rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          <Github className="w-5 h-5" />
          <span className="text-sm font-bold text-gray-900">GitHub</span>
        </button>
        <button onClick={() => navigate('/chat')} className="flex-1 py-3.5 border border-gray-100 rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          <span className="text-sm font-bold text-gray-900">Guest</span>
        </button>
      </div>

      <div className="mt-auto">
        <div className="flex items-center justify-center gap-2 px-6 py-4 bg-rose-50 rounded-2xl border border-rose-100 mb-6">
           <ShieldCheck className="w-5 h-5 text-rose-500 flex-shrink-0" />
           <p className="text-[10px] text-rose-700 font-bold leading-tight">
             By continuing, you confirm you are 18+ and agree to our AI Safety Policy.
           </p>
        </div>
        <p className="text-xs text-gray-400 text-center font-medium">
          New here? <span className="text-indigo-600 font-bold">Create an account</span>
        </p>
      </div>
    </div>
  );
}
