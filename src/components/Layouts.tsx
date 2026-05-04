import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { MessageSquare, Compass, Users, User, LayoutDashboard, Settings, Bot, Zap, ShieldAlert, FileJson } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Mobile Navigation Layout
 */
export function MobileLayout() {
  const location = useLocation();
  const tabs = [
    { name: 'Chat', path: '/chat', icon: MessageSquare },
    { name: 'Discover', path: '/discover', icon: Compass },
    { name: 'Characters', path: '/characters', icon: Users },
    { name: 'Me', path: '/profile', icon: User },
  ];

  const hideNav = location.pathname.startsWith('/chat/') || location.pathname === '/login';

  return (
    <div className="flex flex-col h-screen bg-[#fafafa] overflow-hidden max-w-[430px] mx-auto border-x border-gray-100 relative">
      <main className="flex-1 overflow-y-auto relative scroll-smooth">
        <Outlet />
      </main>

      {!hideNav && (
        <nav className="h-16 bg-white border-t border-gray-100 flex items-center justify-around px-2 pb-safe">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path || (tab.path === '/chat' && location.pathname === '/');
            return (
              <Link 
                key={tab.path} 
                to={tab.path}
                className={cn(
                  "flex flex-col items-center justify-center flex-1 transition-colors duration-200",
                  isActive ? "text-indigo-600" : "text-gray-400"
                )}
              >
                <tab.icon className={cn("w-6 h-6 mb-1", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                <span className="text-[10px] font-medium">{tab.name}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}

/**
 * Admin Navigation Layout
 */
export function AdminLayout() {
  const location = useLocation();
  const sidebarItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Characters', path: '/admin/characters', icon: Bot },
    { name: 'Users & Privacy', path: '/admin/users', icon: ShieldAlert },
    { name: 'Model Settings', path: '/admin/models', icon: Zap },
    { name: 'Workflow', path: '/admin/workflow', icon: FileJson },
    { name: 'System', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="p-6">
          <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
            <Zap className="w-6 h-6 fill-indigo-600" />
            Persona Admin
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                  isActive 
                    ? "bg-indigo-50 text-indigo-700 shadow-sm" 
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <Link to="/" className="text-xs text-gray-400 hover:text-indigo-600 flex items-center gap-2 transition-colors">
            <User className="w-4 h-4" />
            Switch to Client View
          </Link>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
        <Outlet />
      </main>
    </div>
  );
}
