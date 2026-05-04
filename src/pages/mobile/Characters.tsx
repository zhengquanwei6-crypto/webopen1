import React, { useState, useEffect } from 'react';
import { Lock, Heart, ArrowRight, UserPlus, Info } from 'lucide-react';
import { api } from '@/mockData';
import { CharacterCard } from '@/types';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Characters() {
  const [favorites, setFavorites] = useState<CharacterCard[]>([]);
  const [history, setHistory] = useState<CharacterCard[]>([]);

  useEffect(() => {
    api.getCharacters().then(data => {
      setFavorites(data.filter(c => c.isFavorite));
      setHistory(data.slice(0, 2));
    });
  }, []);

  return (
    <div className="flex flex-col pb-24">
      <header className="px-5 pt-12 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Characters</h1>
        <p className="text-sm text-gray-500 font-medium">Your squad of digital companions.</p>
      </header>

      {/* Favorites */}
      <section className="px-5 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <Heart className="w-4 h-4 fill-rose-500 stroke-rose-500" />
            Favorites
          </h2>
          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{favorites.length}</span>
        </div>
        
        <div className="space-y-3">
          {favorites.map(char => (
            <Link 
              key={char.id} 
              to={`/character/${char.id}`}
              className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm"
            >
              <img src={char.avatar} className="w-16 h-16 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 truncate">{char.name}</h3>
                <p className="text-xs text-gray-500 truncate mb-1">{char.shortBio}</p>
                <div className="flex gap-2">
                  <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md uppercase tracking-wider">{char.tags[0]}</span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-300" />
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="px-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-gray-400" />
            Recently Visited
          </h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
           {history.map(char => (
             <Link key={char.id} to={`/character/${char.id}`} className="flex flex-col gap-2">
                <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
                  <img src={char.avatar} className="w-full h-full object-cover grayscale opacity-60" />
                </div>
                <h4 className="text-xs font-bold text-center text-gray-600">{char.name}</h4>
             </Link>
           ))}
        </div>
      </section>

      {/* Empty State / Tip */}
      <div className="mx-5 mt-10 p-5 bg-gray-50 rounded-2xl border border-gray-100 flex gap-4">
        <Info className="w-5 h-5 text-gray-300 flex-shrink-0" />
        <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
          Tip: Add more characters from the <Link to="/discover" className="text-indigo-500 font-bold underline">Discover</Link> tab to expand your social circle.
        </p>
      </div>
    </div>
  );
}
