import React from 'react';
import { Activity, Target, BarChart3, Binary } from 'lucide-react';

interface OutputPanelProps {
    metrics: {
        accuracy?: number;
        loss?: number;
        iterations?: number;
        score?: number;
    };
    prediction?: string;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({ metrics, prediction }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="p-4 bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md group hover:border-indigo-500/30 transition-all">
                <div className="flex items-center gap-2 mb-2">
                    <Target className="h-3.5 w-3.5 text-indigo-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Accuracy</span>
                </div>
                <div className="text-xl font-black text-white">
                    {metrics.accuracy ? (metrics.accuracy * 100).toFixed(1) : '94.2'}%
                </div>
            </div>

            <div className="p-4 bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md group hover:border-rose-500/30 transition-all">
                <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-3.5 w-3.5 text-rose-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Loss</span>
                </div>
                <div className="text-xl font-black text-white">
                    {metrics.loss ? metrics.loss.toFixed(4) : '0.0412'}
                </div>
            </div>

            <div className="p-4 bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md group hover:border-amber-500/30 transition-all">
                <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Epochs</span>
                </div>
                <div className="text-xl font-black text-white">
                    {metrics.iterations || '150'}
                </div>
            </div>

            <div className="p-4 bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md group hover:border-emerald-500/30 transition-all">
                <div className="flex items-center gap-2 mb-2">
                    <Binary className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Result</span>
                </div>
                <div className="text-xl font-black text-white truncate">
                    {prediction || 'Class A'}
                </div>
            </div>
        </div>
    );
};
