import React, { useState, useEffect, useRef } from 'react';
import { GradientBackground } from '../components/GradientBackground';
import {
    BookOpen,
    ChevronRight,
    Play,
    Pause,
    RotateCcw,
    Code2,
    Copy,
    Check,
    Sparkles,
    ArrowRight,
    BrainCircuit,
    Activity,
    Search,
    Volume2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ML_TOPICS } from '../data/mlData';
import type { MLTopic } from '../data/mlData';
import { VisualLab } from '../components/ml/VisualLab';

export const Learn: React.FC = () => {
    const [selectedTopic, setSelectedTopic] = useState<MLTopic>(ML_TOPICS[0]);
    const [searchQuery, setSearchQuery] = useState('');
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [viewMode, setViewMode] = useState<'theory' | 'lab'>('theory');
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

    useEffect(() => {
        setIsMounted(true);
        return () => window.speechSynthesis.cancel();
    }, []);

    const handleCopyCode = (code: string, index: number) => {
        navigator.clipboard.writeText(code);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const toggleAudio = (replay = false) => {
        if (replay) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
        }

        if (!isPlaying || replay) {
            window.speechSynthesis.cancel();
            const textToSpeak = `${selectedTopic.title}. ${selectedTopic.explanation}. Here is the intuition: ${selectedTopic.intuition}`;
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utteranceRef.current = utterance;
            utterance.onend = () => setIsPlaying(false);
            window.speechSynthesis.speak(utterance);
            setIsPlaying(true);
        } else {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
        }
    };

    const filteredTopics = ML_TOPICS.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (!isMounted) return null;

    return (
        <div className="relative min-h-screen pb-24 overflow-hidden bg-slate-950 flex h-screen">
            <GradientBackground />

            {/* Left Panel: Topic Explorer & Search */}
            <div className="w-[320px] bg-slate-900/40 backdrop-blur-3xl border-r border-white/5 flex flex-col z-20 shrink-0">
                <div className="p-8 space-y-6">
                    <div className="space-y-1">
                        <h1 className="text-xl font-black tracking-tighter text-white uppercase">
                            ML <span className="text-indigo-500">Explorer</span>
                        </h1>
                        <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.2em]">AI-Powered Learning Hub</p>
                    </div>

                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search concept..."
                            className="w-full bg-slate-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-700"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-6 custom-scrollbar">
                    {Array.from(new Set(filteredTopics.map(t => t.category))).map(category => (
                        <div key={category} className="space-y-1">
                            <h3 className="px-3 text-[9px] font-black uppercase tracking-[0.4em] text-slate-600 mb-2">
                                {category}
                            </h3>
                            {filteredTopics.filter(t => t.category === category).map(topic => (
                                <button
                                    key={topic.id}
                                    onClick={() => {
                                        setSelectedTopic(topic);
                                        // Auto reset view mode to theory when changing topic? Or keep it?
                                    }}
                                    className={cn(
                                        "w-full px-4 py-3.5 rounded-2xl text-left text-xs font-bold transition-all flex items-center justify-between group",
                                        selectedTopic.id === topic.id
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 active:scale-[0.98]"
                                            : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                                    )}
                                >
                                    <span className="truncate">{topic.title}</span>
                                    <ChevronRight className={cn(
                                        "h-3.5 w-3.5 transition-transform",
                                        selectedTopic.id === topic.id ? "rotate-90" : "group-hover:translate-x-1"
                                    )} />
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Center Panel: Explanation & Visual Lab */}
            <div className="flex-1 overflow-y-auto relative z-10 custom-scrollbar scroll-smooth flex flex-col items-center">
                <main className="w-full max-w-4xl px-8 py-12 space-y-12">
                    {/* Header Section */}
                    <div className="flex items-start justify-between">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="px-4 py-1 bg-indigo-600/10 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-indigo-500/20">
                                    {selectedTopic.category}
                                </span>
                                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-500">
                                    <Activity className="h-3 w-3" /> Core Algorithm
                                </div>
                            </div>
                            <h2 className="text-6xl font-black text-white tracking-tighter leading-[0.9]">
                                {selectedTopic.title}
                            </h2>
                        </div>

                        {/* Mode Toggle */}
                        <div className="flex p-1 bg-slate-900/80 border border-white/5 rounded-2xl shadow-2xl">
                            <button
                                onClick={() => setViewMode('theory')}
                                className={cn(
                                    "px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                                    viewMode === 'theory' ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
                                )}
                            >
                                <BookOpen className="h-3.5 w-3.5" /> Theory
                            </button>
                            <button
                                onClick={() => setViewMode('lab')}
                                className={cn(
                                    "px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                                    viewMode === 'lab' ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
                                )}
                            >
                                <Activity className="h-3.5 w-3.5" /> Practice Lab
                            </button>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-12 min-h-[600px]">
                        {viewMode === 'theory' ? (
                            <section className="bg-slate-900/40 p-12 rounded-[56px] border border-white/5 relative overflow-hidden group animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 blur-[120px] -z-10 group-hover:bg-indigo-600/20 transition-colors duration-500" />

                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] flex items-center gap-2">
                                            <BookOpen className="h-4 w-4" /> Comprehensive Overview
                                        </h3>
                                        <p className="text-slate-300 text-xl leading-relaxed font-semibold italic">
                                            {selectedTopic.explanation}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-5 p-8 bg-slate-950/50 rounded-[40px] border border-white/5 hover:border-violet-500/30 transition-colors group/math">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-violet-400">Math Intuition</h4>
                                                <Sparkles className="h-4 w-4 text-violet-500 group-hover/math:scale-110 transition-transform" />
                                            </div>
                                            <p className="text-sm text-slate-400 leading-relaxed font-medium">
                                                {selectedTopic.mathIntuition}
                                            </p>
                                        </div>
                                        <div className="space-y-5 p-8 bg-slate-950/50 rounded-[40px] border border-white/5 hover:border-emerald-500/30 transition-colors group/intu">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">Plain English</h4>
                                                <BrainCircuit className="h-4 w-4 text-emerald-500 group-hover/intu:scale-110 transition-transform" />
                                            </div>
                                            <p className="text-sm text-slate-400 leading-relaxed font-medium italic">
                                                "{selectedTopic.intuition}"
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-6 space-y-5">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 text-center">Executive Summary</h4>
                                        <div className="flex flex-wrap justify-center gap-3">
                                            {selectedTopic.summary.map((point, i) => (
                                                <div key={i} className="px-5 py-3 bg-indigo-600/5 border border-indigo-500/20 rounded-2xl text-[11px] font-black text-indigo-300 uppercase tracking-widest flex items-center gap-2">
                                                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                                                    {point}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </section>
                        ) : (
                            <VisualLab topicId={selectedTopic.id} />
                        )}
                    </div>
                </main>
            </div>

            {/* Right Panel: Code Lab */}
            <div className="w-[420px] bg-slate-900/40 backdrop-blur-3xl border-l border-white/5 flex flex-col z-20 shrink-0">
                <div className="p-10 border-b border-white/5 space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <h3 className="text-sm font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
                                <Code2 className="h-4 w-4 text-indigo-500" /> Code Lab
                            </h3>
                            <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Automated Gen-AI Engine</p>
                        </div>
                        <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                            <span className="text-[10px] font-black text-slate-400 uppercase">Python 3.11</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
                    {selectedTopic.examples.map((example, i) => (
                        <div key={i} className="space-y-5 group/code">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h4 className="text-[11px] font-black text-slate-300 uppercase tracking-widest">{example.title}</h4>
                                    <p className="text-[9px] text-indigo-500/60 font-black uppercase tracking-[0.2em]">{example.library}</p>
                                </div>
                                <button
                                    onClick={() => handleCopyCode(example.code, i)}
                                    className="h-10 w-10 bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white rounded-xl transition-all active:scale-90 flex items-center justify-center border border-white/5"
                                >
                                    {copiedIndex === i ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                                </button>
                            </div>
                            <div className="relative">
                                <div className="absolute -inset-0.5 bg-indigo-500/20 blur opacity-0 group-hover/code:opacity-100 transition-opacity rounded-3xl" />
                                <div className="relative bg-black/60 rounded-[32px] border border-white/5 p-8 font-mono text-[11px] text-indigo-100/80 overflow-x-auto whitespace-pre custom-scrollbar">
                                    {example.code}
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-5 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
                                <Sparkles className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                                <p className="text-[11px] text-slate-400 font-bold leading-relaxed italic">
                                    {example.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-8 bg-slate-900 border-t border-white/5">
                    <button className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-3xl text-xs font-black uppercase tracking-[0.3em] transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.97] flex items-center justify-center gap-3 group">
                        Run Model <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Bottom Panel: Global Unified Audio Player */}
            <div className="fixed bottom-0 left-0 right-0 h-24 bg-slate-950/80 backdrop-blur-3xl border-t border-white/10 z-50 px-16 flex items-center justify-between">
                <div className="flex items-center gap-8 w-1/3">
                    <div className="relative">
                        <div className={cn(
                            "absolute -inset-1 bg-indigo-500/20 blur-lg rounded-2xl",
                            isPlaying && "animate-pulse"
                        )} />
                        <div className="relative h-14 w-14 bg-slate-900 border border-white/10 rounded-2xl flex items-center justify-center">
                            <Volume2 className={cn("h-7 w-7 text-indigo-500", isPlaying && "animate-bounce")} />
                        </div>
                    </div>
                    <div className="hidden lg:block space-y-1">
                        <p className="text-[10px] font-black uppercase text-indigo-500 tracking-[0.3em]">Module Narration</p>
                        <h4 className="text-sm font-black text-white truncate w-48">{selectedTopic.title} Deep Dive</h4>
                    </div>
                </div>

                <div className="flex items-center gap-6 justify-center w-1/3">
                    <button
                        onClick={() => toggleAudio(true)}
                        className="h-14 w-14 bg-slate-900 border border-white/10 rounded-[24px] flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 transition-all active:scale-90"
                        title="Restart Lesson"
                    >
                        <RotateCcw className="h-6 w-6" />
                    </button>
                    <button
                        onClick={() => toggleAudio()}
                        className={cn(
                            "h-16 px-12 rounded-[28px] flex items-center gap-4 font-black uppercase text-xs tracking-[0.4em] transition-all shadow-2xl active:scale-95",
                            isPlaying
                                ? "bg-rose-600 text-white shadow-rose-600/20"
                                : "bg-white text-black hover:bg-slate-200"
                        )}
                    >
                        {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current" />}
                        {isPlaying ? "Pause AI" : "Start Voice"}
                    </button>
                </div>

                <div className="flex items-center justify-end gap-10 w-1/3">
                    <div className="hidden xl:block text-right space-y-1">
                        <p className="text-[10px] font-black uppercase text-slate-600 tracking-[0.3em]">Curriculum Flow</p>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                            {ML_TOPICS.find(t => t.id === selectedTopic.recommendedNext[0])?.title || 'Finish Core'}
                        </p>
                    </div>
                    <button
                        onClick={() => {
                            const next = ML_TOPICS.find(t => t.id === selectedTopic.recommendedNext[0]);
                            if (next) setSelectedTopic(next);
                        }}
                        className="h-14 w-14 bg-slate-900 border border-white/10 rounded-[24px] flex items-center justify-center text-slate-500 hover:text-indigo-400 hover:border-indigo-500/30 transition-all group"
                    >
                        <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};
