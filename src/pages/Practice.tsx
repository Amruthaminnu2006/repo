import React, { useState } from 'react';
import { GradientBackground } from '../components/GradientBackground';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import {
    Code2,
    BookOpen,
    Zap,
    Trophy,
    Library,
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    Circle,
    ArrowUpRight
} from 'lucide-react';
import { practiceSheets } from '../data/practiceData';
import type { Sheet } from '../data/practiceData';
import { cn } from '../lib/utils';

const iconMap: Record<string, any> = {
    BookOpen,
    Code2,
    Zap,
    Trophy,
    Library
};

export const Practice: React.FC = () => {
    const [selectedSheet, setSelectedSheet] = useState<Sheet | null>(null);
    const [solvedProblems, setSolvedProblems] = useState<Record<string, boolean>>(() => {
        const saved = localStorage.getItem('ls_solved_problems');
        return saved ? JSON.parse(saved) : {};
    });

    const handleSolveToggle = (problemId: string) => {
        const newState = {
            ...solvedProblems,
            [problemId]: !solvedProblems[problemId]
        };
        setSolvedProblems(newState);
        localStorage.setItem('ls_solved_problems', JSON.stringify(newState));
    };

    const handleBack = () => setSelectedSheet(null);

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Easy': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
            case 'Medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
            case 'Hard': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
            default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
        }
    };

    const countCompletedProblems = (sheetId: string) => {
        const sheet = practiceSheets.find(s => s.id === sheetId);
        if (!sheet) return 0;
        let count = 0;
        sheet.topics.forEach(topic => {
            topic.problems.forEach(problem => {
                if (solvedProblems[problem.id]) {
                    count++;
                }
            });
        });
        return count;
    };

    const selectedSheetSolvedCount = selectedSheet ? countCompletedProblems(selectedSheet.id) : 0;

    return (
        <div className="relative min-h-full pb-20">
            <GradientBackground />

            <div className="relative z-10 pt-4 md:pt-6 px-4 md:px-8 max-w-[1400px] mx-auto animate-fade-in-up">
                {!selectedSheet ? (
                    <div className="space-y-10">
                        {/* Header */}
                        <div className="max-w-2xl">
                            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">
                                Practice <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">Arena</span>
                            </h1>
                            <p className="text-lg text-slate-400 mt-4 font-medium">
                                Choose a curated coding sheet and start mastering algorithms and data structures.
                            </p>
                        </div>

                        {/* Sheets Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {practiceSheets.map((sheet) => {
                                const Icon = iconMap[sheet.icon] || Code2;
                                const currentSolved = countCompletedProblems(sheet.id);
                                return (
                                    <Card
                                        key={sheet.id}
                                        className="group p-6 cursor-pointer border-slate-700/50 bg-slate-900/40 backdrop-blur-xl hover:border-indigo-500/50 transition-all duration-300"
                                        onClick={() => setSelectedSheet(sheet)}
                                    >
                                        <div className="space-y-6">
                                            <div className="flex justify-between items-start">
                                                <div className="p-3 bg-indigo-500/10 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                                    <Icon className="h-7 w-7 text-indigo-400" />
                                                </div>
                                                <div className="text-xs font-bold px-3 py-1 bg-slate-800 text-slate-400 rounded-full border border-slate-700">
                                                    {sheet.totalProblems} Problems
                                                </div>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white mb-2">{sheet.name}</h3>
                                                <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
                                                    {sheet.description}
                                                </p>
                                            </div>
                                            <div className="pt-4 border-t border-slate-800/50 flex justify-between items-center">
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Progress</span>
                                                    <span className="text-sm font-bold text-indigo-400">{currentSolved}/{sheet.totalProblems} Solved</span>
                                                </div>
                                                <div className="h-10 w-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                                    <ChevronRight className="h-6 w-6" />
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {/* Back Button & Sheet Title */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="space-y-4">
                                <Button
                                    variant="ghost"
                                    onClick={handleBack}
                                    className="text-slate-400 hover:text-white -ml-2"
                                >
                                    <ChevronLeft className="h-5 w-5 mr-1" /> Back to Sheets
                                </Button>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-indigo-500/10 rounded-2xl">
                                        {React.createElement(iconMap[selectedSheet.icon] || Code2, { className: "h-8 w-8 text-indigo-400" })}
                                    </div>
                                    <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">{selectedSheet.name}</h1>
                                </div>
                            </div>

                            <Card className="bg-slate-900/60 border-slate-800 p-6 flex items-center gap-6">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Selected Sheet Progress</p>
                                    <p className="text-2xl font-black text-white">
                                        {Math.round((selectedSheetSolvedCount / selectedSheet.totalProblems) * 100)}%
                                    </p>
                                </div>
                                <div className="h-12 w-px bg-slate-800" />
                                <div className="space-y-1 text-right">
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Solved</p>
                                    <p className="text-2xl font-black text-indigo-400">{selectedSheetSolvedCount} / {selectedSheet.totalProblems}</p>
                                </div>
                            </Card>
                        </div>

                        {/* Topics & Problems */}
                        <div className="space-y-10 pt-4">
                            {selectedSheet.topics.map((topic) => (
                                <div key={topic.name} className="space-y-5">
                                    <div className="flex items-center gap-3">
                                        <div className="h-2 w-2 rounded-full bg-indigo-500" />
                                        <h2 className="text-xl font-bold text-white uppercase tracking-widest">{topic.name}</h2>
                                        <span className="text-xs font-bold px-2 py-0.5 bg-slate-800 text-slate-500 rounded border border-slate-700">
                                            {topic.problems.length} Problems
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3">
                                        {topic.problems.map((problem) => {
                                            const isSolved = !!solvedProblems[problem.id];
                                            return (
                                                <Card
                                                    key={problem.id}
                                                    className={cn(
                                                        "group flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-slate-900/40 border-slate-800/60 transition-all duration-300 rounded-2xl",
                                                        isSolved ? "border-emerald-500/20 bg-emerald-500/5" : "hover:border-indigo-500/30 hover:bg-slate-900/60"
                                                    )}
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <button
                                                            onClick={() => handleSolveToggle(problem.id)}
                                                            className={cn(
                                                                "shrink-0 h-10 w-10 flex items-center justify-center rounded-xl transition-all duration-300",
                                                                isSolved ? "text-emerald-400 bg-emerald-500/10" : "text-slate-700 bg-slate-800/50 hover:text-indigo-400 hover:bg-indigo-500/10"
                                                            )}
                                                            title={isSolved ? "Mark as unsolved" : "Mark as solved"}
                                                        >
                                                            {isSolved ? (
                                                                <CheckCircle2 className="h-6 w-6" />
                                                            ) : (
                                                                <Circle className="h-6 w-6" />
                                                            )}
                                                        </button>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <h4 className={cn(
                                                                    "text-lg font-bold transition-colors",
                                                                    isSolved ? "text-emerald-200" : "text-slate-200 group-hover:text-white"
                                                                )}>{problem.name}</h4>
                                                                {isSolved && <span className="text-[10px] font-black uppercase text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">Completed</span>}
                                                            </div>
                                                            <div className="flex items-center gap-3 mt-1">
                                                                <span className={cn(
                                                                    "text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border",
                                                                    getDifficultyColor(problem.difficulty)
                                                                )}>
                                                                    {problem.difficulty}
                                                                </span>
                                                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-800/50 px-2 py-0.5 rounded">
                                                                    {problem.topic}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <Button
                                                        variant="ghost"
                                                        onClick={() => problem.link && window.open(problem.link, '_blank')}
                                                        className={cn(
                                                            "mt-4 sm:mt-0 px-6 py-6 font-bold rounded-xl border transition-all",
                                                            isSolved
                                                                ? "bg-slate-800/50 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white"
                                                                : "bg-indigo-500/5 text-indigo-400 border-indigo-500/10 hover:bg-indigo-600 hover:text-white hover:border-indigo-500/30"
                                                        )}
                                                    >
                                                        Solve Problem <ArrowUpRight className="h-4 w-4 ml-2" />
                                                    </Button>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

