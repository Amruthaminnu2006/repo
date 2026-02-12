import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Code2,
    Users,
    Trophy,
    BarChart,
    Library,
    Menu,
    X,
    LogOut
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';

export const Layout: React.FC = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();
    const { logout, user } = useAuth(); // Access user to display stats or avatar if needed

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Learn', href: '/dashboard/learn', icon: BookOpen },
        { name: 'Practice', href: '/dashboard/practice', icon: Code2 },
        { name: 'Groups', href: '/dashboard/groups', icon: Users },
        { name: 'Teams', href: '/dashboard/teams', icon: Trophy },
        { name: 'Progress', href: '/dashboard/progress', icon: BarChart },
        { name: 'Resources', href: '/dashboard/resources', icon: Library },
    ];

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="flex h-screen bg-background overflow-hidden relative">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 bg-sidebar-gradient text-slate-300 border-r border-slate-800 transition-transform duration-200 lg:translate-x-0 lg:static lg:inset-auto lg:flex lg:flex-col h-full",
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex shrink-0 h-16 items-center px-6 border-b border-slate-800/60">
                    <div className="p-2 bg-indigo-500/10 rounded-xl mr-3 group-hover:scale-110 transition-transform">
                        <BookOpen className="h-6 w-6 text-indigo-400" />
                    </div>
                    <span className="text-xl font-black text-white tracking-tighter">LearnSphere</span>
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="ml-auto lg:hidden text-slate-400 hover:text-white"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-8 px-4 space-y-2 custom-scrollbar">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={cn(
                                    "flex items-center px-4 py-3 text-sm font-bold rounded-xl transition-all duration-300 group relative overflow-hidden",
                                    isActive
                                        ? "bg-slate-900 text-white shadow-[0_0_20px_rgba(79,70,229,0.1)] ring-1 ring-white/10"
                                        : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-r-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                )}
                                <item.icon className={cn(
                                    "h-5 w-5 mr-3 transition-all duration-300",
                                    isActive ? "text-indigo-400 scale-110" : "text-slate-500 group-hover:text-indigo-400"
                                )} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800 bg-slate-950/50 shrink-0">
                    <div className="flex items-center mb-6 px-2">
                        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-bold mr-3 shadow-lg shadow-primary/20 hover:scale-105 transition-transform cursor-pointer">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-semibold text-slate-200 truncate">{user?.name}</p>
                            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        className="w-full justify-start text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all group"
                        onClick={logout}
                    >
                        <LogOut className="h-5 w-5 mr-3 group-hover:translate-x-0.5 transition-transform" />
                        Logout
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Mobile Header */}
                <header className="shrink-0 flex h-16 items-center gap-4 border-b bg-background/50 backdrop-blur-md px-6 lg:hidden">
                    <Button variant="ghost" size="icon" onClick={toggleSidebar}>
                        <Menu className="h-6 w-6" />
                    </Button>
                    <span className="font-bold">LearnSphere</span>
                </header>

                <main className="flex-1 overflow-y-auto custom-scrollbar relative">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
