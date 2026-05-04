import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Heart, Shield, MessageCircle, Info, ChevronRight, Globe, Zap } from 'lucide-react';
import { api } from '@/mockData';
import { CharacterCard } from '@/types';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export default function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [char, setChar] = useState<CharacterCard | null>(null);
  const [activeTab, setActiveTab] = useState('Profile');

  useEffect(() => {
    api.getCharacter(id || '').then(setChar);
  }, [id]);

  if (!char) return null;

  return (
    <div className="flex flex-col h-full bg-white relative pb-10">
      {/* Top Banner & Header */}
      <div className="relative h-72">
        <img src={char.cover} className="w-full h-full object-cover" alt="cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
        
        <div className="absolute top-12 left-0 right-0 px-4 flex items-center justify-between z-10">
          <button onClick={() => navigate(-1)} className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            <button className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white">
              <Share2 className="w-6 h-6" />
            </button>
            <button className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white">
              <Heart className={cn("w-6 h-6", char.isFavorite && "fill-rose-500 stroke-rose-500")} />
            </button>
          </div>
        </div>

        <div className="absolute -bottom-10 left-6 flex items-end gap-5">
           <div className="p-1 bg-white rounded-3xl shadow-xl shadow-gray-200">
              <img src={char.avatar} className="w-32 h-32 rounded-2xl object-cover" alt={char.name} />
           </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="px-6 pt-14 pb-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">{char.name}</h1>
        <div className="flex items-center gap-3 text-xs text-indigo-600 font-bold uppercase tracking-widest mb-4">
          {char.tags.map(tag => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        <p className="text-gray-500 leading-relaxed text-[15px] mb-6">
          {char.shortBio}
        </p>

        {/* Start Chat Button */}
        <button 
          onClick={() => navigate(`/chat/${char.id}`)}
          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
          Start Chatting
        </button>
      </div>

      {/* Tabbed Content */}
      <div className="px-6 mt-4">
        <div className="flex border-b border-gray-100 mb-6">
          {['Profile', 'Details', 'Rules'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-3 text-sm font-bold transition-all relative",
                activeTab === tab ? "text-indigo-600" : "text-gray-400"
              )}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {activeTab === 'Profile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-gray-400">
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">World Setting</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed font-medium">{char.worldSetting}</p>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-indigo-400">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Personality</span>
                </div>
                <p className="text-sm text-indigo-900 leading-relaxed font-medium">{char.personality}</p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-gray-900">Current Relationship</h3>
                <div className="flex items-center justify-between border border-gray-100 p-3 rounded-xl">
                  <span className="text-sm text-gray-600">Bond Level: New Companion</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Details' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-bold text-gray-900">Speaking Style</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{char.speakingStyle}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-gray-900">Scenario</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{char.scenario}</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'Rules' && (
            <div className="bg-rose-50 p-4 rounded-xl flex gap-3 items-start">
              <Shield className="w-5 h-5 text-rose-500 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-rose-900 mb-1">Safety Policy</h3>
                <p className="text-xs text-rose-700 leading-relaxed">
                  This character is an AI entity. Please follow community guidelines. Inappropriate requests may be filtered.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
