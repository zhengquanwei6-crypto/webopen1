import React, { useState, useEffect } from 'react';
import { Search, Flame, Sparkles, Heart, Gamepad2, GraduationCap, Briefcase, HeartPulse } from 'lucide-react';
import { api } from '@/mockData';
import { CharacterCard } from '@/types';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Discover() {
  const [characters, setCharacters] = useState<CharacterCard[]>([]);
  const [selectedTag, setSelectedTag] = useState('All');

  const tags = [
    { id: 'All', icon: Sparkles },
    { id: 'Fantasy', icon: Flame },
    { id: 'Romance', icon: Heart },
    { id: 'Gaming', icon: Gamepad2 },
    { id: 'Learning', icon: GraduationCap },
    { id: 'Work', icon: Briefcase },
    { id: 'Wellness', icon: HeartPulse },
  ];

  useEffect(() => {
    api.getCharacters().then(setCharacters);
  }, []);

  return (
    <div className="flex flex-col pb-20">
      {/* Search Header */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md px-5 pt-12 pb-4">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search characters, genres..." 
            className="w-full bg-gray-100 border-none rounded-2xl py-3.5 pl-11 pr-5 text-sm focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
          />
        </div>
      </div>

      {/* Tags Filter */}
      <div className="px-5 mb-6 overflow-x-auto flex gap-3 no-scrollbar py-2">
        {tags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => setSelectedTag(tag.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border",
              selectedTag === tag.id 
                ? "bg-indigo-600 text-white border-transparent shadow-md shadow-indigo-100" 
                : "bg-white text-gray-600 border-gray-100 hover:bg-gray-50"
            )}
          >
            <tag.icon className="w-3.5 h-3.5" />
            {tag.id}
          </button>
        ))}
      </div>

      {/* Trending Header */}
      <div className="px-5 mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Trending Now</h2>
        <button className="text-xs font-semibold text-indigo-600">View All</button>
      </div>

      <div className="grid grid-cols-2 gap-4 px-5">
        {characters.map(char => (
          <Link 
            key={char.id} 
            to={`/character/${char.id}`}
            className="group flex flex-col space-y-2 bg-white rounded-2xl p-2 pb-4 shadow-sm border border-gray-50 hover:shadow-md transition-shadow"
          >
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gray-100">
              <img 
                src={char.avatar} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-2 right-2 px-2 py-1 bg-black/40 backdrop-blur-sm rounded-lg text-[10px] text-white flex items-center gap-1">
                <Users className="w-3 h-3" />
                {(char.interactionCount / 1000).toFixed(1)}k
              </div>
            </div>
            <div className="px-1 text-center">
              <h3 className="text-sm font-bold text-gray-900 truncate">{char.name}</h3>
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2">{char.tags[0]}</p>
              <button className="w-full py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-600 hover:text-white transition-all">
                Talk to UI
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Users(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
