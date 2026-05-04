import React, { useState } from 'react';
import { Zap, ShieldCheck, Database, Sliders, Play, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ModelConfig() {
  const [testing, setTesting] = useState(false);
  const [connected, setConnected] = useState<boolean | null>(null);

  const handleTest = () => {
    setTesting(true);
    setConnected(null);
    setTimeout(() => {
      setTesting(false);
      setConnected(true);
    }, 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">LLM Engine Configuration</h1>
          <p className="text-gray-500 text-sm">Manage API connections, routing, and inference parameters.</p>
        </div>
        <div className="flex gap-4">
           <button 
              onClick={handleTest}
              disabled={testing}
              className="bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl font-bold text-sm shadow-sm flex items-center gap-2 hover:bg-gray-50 disabled:opacity-50 transition-all"
           >
              {testing ? <Database className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
              Test Connection
           </button>
           <button className="bg-indigo-600 text-white px-8 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 flex items-center gap-2">
              <Save className="w-5 h-5" />
              Save Config
           </button>
        </div>
      </div>

      {connected !== null && (
        <div className={cn(
          "p-4 rounded-2xl flex items-center gap-3 transition-all",
          connected ? "bg-green-50 border border-green-100 text-green-700" : "bg-rose-50 border border-rose-100 text-rose-700"
        )}>
          {connected ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <div className="text-sm font-bold">
            {connected ? 'Connection established successfully. Latency: 420ms' : 'Failed to connect to the model endpoint. Please check your API Key.'}
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-8">
         <div className="col-span-2 space-y-6">
            <section className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm space-y-6">
               <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <h3 className="font-bold text-gray-900 border-b-2 border-amber-200 pb-0.5">Primary Model Endpoint</h3>
               </div>
               <div className="space-y-4">
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Base URL</label>
                     <input type="text" placeholder="https://api.openai.com/v1" className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm font-mono focus:ring-2 focus:ring-indigo-100 outline-none" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">API Key</label>
                     <div className="relative">
                        <input type="password" value="sk-••••••••••••••••••••••••" className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm font-mono focus:ring-2 focus:ring-indigo-100 outline-none" readonly />
                        <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
                     </div>
                     <p className="text-[10px] text-gray-400 font-medium px-1">Keys are stored server-side and never exposed to the frontend client.</p>
                  </div>
               </div>
            </section>

            <section className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <Sliders className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-bold text-gray-900 border-b-2 border-indigo-100 pb-0.5">Inference Parameters</h3>
               </div>
               <div className="grid grid-cols-2 gap-6">
                  <RangeField label="Temperature" value="0.7" min="0" max="2" />
                  <RangeField label="Top-P" value="0.95" min="0" max="1" />
                  <RangeField label="Max New Tokens" value="2048" min="256" max="16384" step="128" />
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Streaming Mode</label>
                    <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl">
                       <button className="flex-1 py-1.5 bg-white rounded-lg shadow-sm font-bold text-[10px] text-indigo-600">ENABLED</button>
                       <button className="flex-1 py-1.5 font-bold text-[10px] text-gray-400">DISABLED</button>
                    </div>
                  </div>
               </div>
            </section>
         </div>

         <div className="space-y-6">
            <div className="bg-indigo-600 rounded-[32px] p-8 text-white shadow-xl shadow-indigo-100">
               <h4 className="font-bold text-lg mb-4">Quota Status</h4>
               <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-1 shadow-indigo-400">
                       <span>Monthly Usage</span>
                       <span>72%</span>
                    </div>
                    <div className="h-2 bg-indigo-800 rounded-full overflow-hidden">
                       <div className="w-[72%] h-full bg-white shadow-[0_0_10px_white]" />
                    </div>
                  </div>
                  <p className="text-[10px] text-indigo-100 leading-relaxed font-medium">
                    Your current plan has 1.2M tokens remaining for the current billing cycle. Refresh triggers on May 30th.
                  </p>
               </div>
            </div>
            
            <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
               <h4 className="font-bold text-gray-900 mb-4">Advanced Routing</h4>
               <div className="space-y-3">
                  <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                     <span className="text-[10px] font-bold text-gray-600 uppercase">Fallthrough Proxy</span>
                     <div className="w-8 h-4 bg-green-500 rounded-full relative">
                        <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
                     </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-between">
                     <span className="text-[10px] font-bold text-gray-600 uppercase">Context Compression</span>
                     <div className="w-8 h-4 bg-gray-200 rounded-full relative">
                        <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function RangeField({ label, value, ...props }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center px-1">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</label>
        <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded-md">{value}</span>
      </div>
      <input type="range" className="w-full accent-indigo-600 h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer" {...props} />
    </div>
  );
}
