import React, { useState } from 'react';
import { Upload, FileJson, Play, History, CheckCircle2, Database, AlertTriangle, Code, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Workflow() {
  const [isUploading, setIsUploading] = useState(false);
  const [workflowLoaded, setWorkflowLoaded] = useState(false);

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setWorkflowLoaded(true);
    }, 1500);
  };

  const mockNodes = [
    { id: 'n-1', type: 'PromptNode', label: 'Identity Filter', isKey: true },
    { id: 'n-2', type: 'MemoryRecall', label: 'Long-term Storage', isKey: false },
    { id: 'n-3', type: 'LLMInference', label: 'Core Generation', isKey: true },
    { id: 'n-4', type: 'SentimentParser', label: 'Empathy Engine', isKey: false },
    { id: 'n-5', type: 'OutputNode', label: 'Streaming Response', isKey: false },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 underline decoration-indigo-500 decoration-4 underline-offset-4">Kongfu UI Workflow Management</h1>
          <p className="text-gray-500 text-sm mt-2">Upload and manage character logic workflows exported from Kongfu UI.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-gray-50 transition-all">
              <History className="w-4 h-4" />
              Upload History
           </button>
           <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-gray-50 transition-all">
              <FileJson className="w-4 h-4" />
              Download Current
           </button>
        </div>
      </div>

      {!workflowLoaded ? (
        <div 
          onClick={handleUpload}
          className="bg-white border-4 border-dashed border-gray-100 rounded-[48px] h-96 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-200 hover:bg-indigo-50/20 transition-all group"
        >
          {isUploading ? (
            <div className="flex flex-col items-center animate-pulse">
               <Database className="w-16 h-16 text-indigo-500 animate-bounce mb-4" />
               <p className="text-lg font-bold text-indigo-900 tracking-tight">Parsing Workflow Schema...</p>
               <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mt-1">Checking node integrity</p>
            </div>
          ) : (
            <>
               <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-xl shadow-indigo-100">
                  <Upload className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-extrabold text-gray-900 mb-2">Upload Kongfu Workflow JSON</h3>
               <p className="text-gray-400 text-sm font-medium mb-8">Drag and drop your file here, or click to browse.</p>
               <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 px-3 py-1 bg-gray-50 rounded-lg">
                    <CheckCircle2 className="w-3 h-3 text-green-500" /> JSON V2 Supported
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 px-3 py-1 bg-gray-50 rounded-lg">
                    <CheckCircle2 className="w-3 h-3 text-green-500" /> All Node Types
                  </div>
               </div>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-8 items-start">
           {/* Node Inspector */}
           <div className="col-span-2 space-y-6">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div className="p-6 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                       <div>
                          <h3 className="font-bold text-indigo-900">Parsed: world_v3_core.json</h3>
                          <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Workflow Hash: FB92-AC81-L90Q</p>
                       </div>
                    </div>
                    <button onClick={() => setWorkflowLoaded(false)} className="text-[10px] font-bold text-indigo-600 bg-white px-3 py-1.5 rounded-lg shadow-sm border border-indigo-100 uppercase tracking-widest">
                       Reset Graph
                    </button>
                 </div>
                 
                 <div className="p-6 overflow-x-auto">
                    <table className="w-full">
                       <thead className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                          <tr>
                             <th className="px-4 py-3 text-left">Node ID / Label</th>
                             <th className="px-4 py-3 text-left">Internal Type</th>
                             <th className="px-4 py-3 text-left">Status</th>
                             <th className="px-4 py-3 text-right">Priority</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-gray-50">
                          {mockNodes.map(node => (
                             <tr key={node.id} className="group hover:bg-gray-50/50 transition-colors cursor-pointer">
                                <td className="px-4 py-4">
                                   <div className="flex items-center gap-3">
                                      <div className={cn(
                                        "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[10px]",
                                        node.isKey ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-gray-100 text-gray-400"
                                      )}>
                                         #{node.id.split('-')[1]}
                                      </div>
                                      <span className="text-sm font-bold text-gray-800">{node.label}</span>
                                   </div>
                                </td>
                                <td className="px-4 py-4 font-mono text-[11px] text-gray-500">{node.type}</td>
                                <td className="px-4 py-4">
                                   <div className="flex items-center gap-2">
                                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                      <span className="text-[10px] font-bold text-green-600 uppercase">Operational</span>
                                   </div>
                                </td>
                                <td className="px-4 py-4 text-right">
                                   <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           </div>

           {/* Workspace Sidebar */}
           <div className="space-y-6">
              <div className="bg-dark-900 bg-gray-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                 <Code className="absolute -right-4 -top-4 w-32 h-32 text-gray-800 opacity-50" />
                 <h4 className="font-bold text-lg mb-4 relative z-10 flex items-center gap-2">
                   <AlertTriangle className="w-5 h-5 text-amber-400" />
                   Debug Mode
                 </h4>
                 <div className="space-y-6 relative z-10">
                    <p className="text-[10px] text-gray-400 leading-relaxed font-medium">
                       Key nodes (highlighted in indigo) are automatically monitored for latency and drift.
                    </p>
                    <div className="space-y-3">
                       <button className="w-full py-3 bg-indigo-600 rounded-xl font-bold text-xs hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-900/50 flex项目第一版 items-center justify-center gap-2">
                          <Play className="w-4 h-4 fill-white" /> Run Global Test
                       </button>
                       <button className="w-full py-3 bg-gray-800 rounded-xl font-bold text-xs text-gray-400 hover:text-white transition-colors">
                          Inspect Raw JSON
                       </button>
                    </div>
                 </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center gap-4">
                 <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                    <Database className="w-6 h-6" />
                 </div>
                 <div className="flex-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Storage Type</p>
                    <h5 className="font-bold text-gray-900">Virtual Graph Engine</h5>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
