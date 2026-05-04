import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MobileLayout, AdminLayout } from './components/Layouts';

// Mobile Pages (Placeholders first)
import ChatList from './pages/mobile/ChatList';
import Discover from './pages/mobile/Discover';
import Characters from './pages/mobile/Characters';
import Profile from './pages/mobile/Profile';
import ChatRoom from './pages/mobile/ChatRoom';
import CharacterDetail from './pages/mobile/CharacterDetail';
import PersonaEditor from './pages/mobile/PersonaEditor';
import MemoryManager from './pages/mobile/MemoryManager';
import Login from './pages/mobile/Login';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminCharacters from './pages/admin/CharacterManagement';
import AdminModels from './pages/admin/ModelConfig';
import AdminWorkflow from './pages/admin/Workflow';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Mobile App Routes */}
        <Route element={<MobileLayout />}>
          <Route path="/" element={<Navigate to="/chat" replace />} />
          <Route path="/chat" element={<ChatList />} />
          <Route path="/chat/:id" element={<ChatRoom />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/character/:id" element={<CharacterDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/persona" element={<PersonaEditor />} />
          <Route path="/memory" element={<MemoryManager />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Admin Tier Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="characters" element={<AdminCharacters />} />
          <Route path="models" element={<AdminModels />} />
          <Route path="workflow" element={<AdminWorkflow />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
