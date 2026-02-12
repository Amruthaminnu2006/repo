import React from 'react';
import { Outlet } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export const AuthLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
            <div className="mb-8 flex items-center space-x-2">
                <div className="bg-primary p-2 rounded-lg">
                    <BookOpen className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">LearnSphere</h1>
            </div>
            <Outlet />
            <footer className="mt-8 text-center text-sm text-slate-500">
                &copy; {new Date().getFullYear()} LearnSphere. All rights reserved.
            </footer>
        </div>
    );
};
