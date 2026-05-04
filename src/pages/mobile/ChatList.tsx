import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Pin, MessageCircle } from 'lucide-react';
import { api } from '@/mockData';
import { Conversation } from '@/types';
import { formatDate } from '@/lib/utils';
import { motion } from 'motion/react';

export default function ChatList() {
  const [convs, setConvs] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getConversations().then(data => {
      setConvs(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-5 pt-12 pb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Chats</h1>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Recommended/Pinned Section (Horizontal Scroll) */}
      <section className="px-5 mb-6 overflow-x-auto flex gap-4 no-scrollbar">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex-shrink-0 flex flex-col items-center gap-1.5 w-16">
            <div className="w-14 h-14 rounded-full border-2 border-indigo-500 overflow-hidden bg-gray-100 p-0.5">
              <img 
                src={`https://i.pravatar.cc/100?u=${i}`} 
                alt="character" 
                className="w-full h-full rounded-full object-cover" 
              />
            </div>
            <span className="text-[10px] font-medium text-gray-500 truncate w-full text-center">Persona {i}</span>
          </div>
        ))}
      </section>

      {/* Main List */}
      <div className="flex-1 px-2 space-y-1 pb-20">
        {loading ? (
          Array(5).fill(0).map((_, i) => (
            <div key={i} className="h-20 bg-gray-50 animate-pulse rounded-2xl mx-3 mb-2" />
          ))
        ) : convs.length > 0 ? (
          convs.map((conv, i) => (
            <Link 
              key={conv.id} 
              to={`/chat/${conv.id}`}
              className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white active:bg-gray-100 transition-all group"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=128&h=128" 
                  alt={conv.title}
                  className="w-14 h-14 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
              </div>
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 truncate flex items-center gap-1">
                    {conv.title}
                    {i === 0 && <Pin className="w-3 h-3 text-indigo-500 -rotate-45" />}
                  </h3>
                  <span className="text-xs text-gray-400">{formatDate(conv.updatedAt)}</span>
                </div>
                <p className="text-sm text-gray-500 truncate leading-relaxed">
                  {conv.lastMessage}
                </p>
              </div>
            </Link>
          ))
        ) : (
          <div className="py-20 flex flex-col items-center text-center px-10">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
              <MessageCircle className="w-10 h-10 text-indigo-200" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No chats yet</h3>
            <p className="text-sm text-gray-500 mb-6">Explore characters to find your first AI companion.</p>
            <Link to="/discover" className="btn-primary w-full bg-indigo-600 text-white rounded-xl py-3 font-semibold shadow-lg shadow-indigo-200 block text-center">
              Discover Characters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
