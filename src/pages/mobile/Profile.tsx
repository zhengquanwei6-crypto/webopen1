import React, { useState, useEffect } from 'react';
import { Camera, Edit2, ChevronRight, BrainCircuit, UserCheck, ShieldCheck, LogOut, ChevronLeft, Save } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { MOCK_USER } from '@/mockData';
import { motion } from 'motion/react';

export default function Profile() {
  return (
    <div className="flex flex-col h-full bg-[#fcfcfc] pb-24">
      {/* Profile Header */}
      <div className="bg-white px-6 pt-16 pb-8 border-b border-gray-50 flex flex-col items-center">
        <div className="relative mb-4 group cursor-pointer">
          <div className="w-24 h-24 rounded-[32px] overflow-hidden shadow-xl ring-4 ring-indigo-50 transition-all group-hover:ring-indigo-100">
            <img src={MOCK_USER.avatar} alt="Me" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-1 -right-1 p-2 bg-indigo-600 text-white rounded-2xl shadow-lg border-2 border-white">
            <Camera className="w-4 h-4" />
          </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900">{MOCK_USER.nickname}</h2>
        <p className="text-xs font-semibold text-gray-400 mt-1 uppercase tracking-widest">Premium Adventurer</p>
      </div>

      {/* Menu Sections */}
      <div className="px-5 mt-6 space-y-6">
        <div className="space-y-2">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Settings & Persona</h3>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <MenuLink to="/persona" icon={UserCheck} title="My Persona" subtitle="Define how characters see you" />
            <MenuLink to="/memory" icon={BrainCircuit} title="Long-term Memory" subtitle="4 items remembered" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Account</h3>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <MenuLink to="#" icon={ShieldCheck} title="Security & Privacy" />
             <div className="flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors cursor-pointer text-rose-500">
              <div className="p-2 bg-rose-50 rounded-xl">
                 <LogOut className="w-5 h-5" />
              </div>
              <span className="flex-1 font-bold text-sm">Sign Out</span>
            </div>
          </div>
        </div>
        
        <div className="p-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-xl shadow-indigo-200">
           <h4 className="text-white font-bold text-lg mb-1">Upgrade Beyond Limits</h4>
           <p className="text-indigo-100 text-xs mb-4">Unlimited messages, higher memory, and faster responses.</p>
           <button className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm">Get Persona+</button>
        </div>
      </div>
    </div>
  );
}

function MenuLink({ to, icon: Icon, title, subtitle }: any) {
  return (
    <Link to={to} className="flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors border-b last:border-none border-gray-50">
      <div className="p-2 bg-gray-50 rounded-xl text-gray-500">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-sm text-gray-900">{title}</h4>
        {subtitle && <p className="text-[10px] text-gray-400 font-medium">{subtitle}</p>}
      </div>
      <ChevronRight className="w-4 h-4 text-gray-300" />
    </Link>
  );
}
