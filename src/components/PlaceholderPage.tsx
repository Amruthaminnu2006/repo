import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/Card';
import type { LucideIcon } from 'lucide-react';

interface PlaceholderPageProps {
    title: string;
    description: string;
    icon?: LucideIcon;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, description, icon: Icon }) => {
    return (
        <div className="relative pt-4 md:pt-6 px-4 md:px-8 max-w-[1400px] mx-auto animate-fade-in-up">
            <Card className="max-w-4xl mx-auto border-dashed border-slate-700 bg-slate-800/30">
                <CardHeader className="text-center">
                    {Icon && (
                        <div className="mx-auto bg-indigo-500/10 p-4 rounded-full mb-4">
                            <Icon className="w-12 h-12 text-indigo-400" />
                        </div>
                    )}
                    <CardTitle className="text-2xl font-bold text-white">{title}</CardTitle>
                    <CardDescription className="text-lg mt-2 text-slate-400">{description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center pb-12">
                    <p className="text-slate-500">
                        This module is currently under development. Check back soon for updates!
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};
