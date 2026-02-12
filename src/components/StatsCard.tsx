import React from 'react';
import { Card, CardContent } from './Card';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    description?: string;
    trend?: string;
    trendUp?: boolean;
    className?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
    title,
    value,
    icon: Icon,
    description,
    trend,
    trendUp,
    className
}) => {
    return (
        <Card className={cn("group overflow-hidden border border-slate-700 bg-slate-800/50 backdrop-blur-xl hover:shadow-glow hover:-translate-y-1 transition-all duration-500 hover:border-indigo-500/30", className)}>
            <CardContent className="p-6">
                <div className="flex items-center justify-between space-y-0 pb-3">
                    <p className="text-sm font-semibold text-slate-400 tracking-tight uppercase">{title}</p>
                    <div className="p-2.5 bg-indigo-500/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-5 w-5 text-indigo-400" />
                    </div>
                </div>
                <div className="flex flex-col">
                    <div className="text-3xl font-extrabold text-white tracking-tight">{value}</div>
                    {(description || trend) && (
                        <div className="flex items-center text-xs mt-2 font-medium">
                            {trend && (
                                <div className={cn(
                                    "flex items-center px-1.5 py-0.5 rounded-md mr-2",
                                    trendUp ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                                )}>
                                    {trendUp ? '↑' : '↓'} {trend}
                                </div>
                            )}
                            <span className="text-slate-500">{description}</span>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};
