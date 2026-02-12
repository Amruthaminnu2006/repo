import React, { useState, useRef, useEffect } from 'react';
import { GradientBackground } from '../components/GradientBackground';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import {
    Sparkles,
    Send,
    Search,
    Zap,
    Code2,
    BrainCircuit,
    Library,
    Bookmark,
    Trash2,
    Route,
    HelpCircle,
    Flame,
    History,
    X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

type AIMode = 'resource' | 'roadmap' | 'doubt';

interface Message {
    id: string;
    role: 'user' | 'ai';
    content: string;
    mode?: AIMode;
    timestamp: number;
}

interface SavedResource {
    id: string;
    title: string;
    content: string;
    mode: AIMode;
    timestamp: number;
}

export const Resources: React.FC = () => {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [activeMode, setActiveMode] = useState<AIMode>('resource');
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState<Message[]>(() => {
        const saved = localStorage.getItem('ls_chat_history');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error('Failed to parse chat history', e);
            }
        }
        return [{
            id: '1',
            role: 'ai',
            content: "Hello! I am your AI Learning Assistant. Select a mode above and let's start building your future.",
            timestamp: Date.now()
        }];
    });

    const [savedResources, setSavedResources] = useState<SavedResource[]>(() => {
        const saved = localStorage.getItem('ls_saved_resources');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error('Failed to parse saved resources', e);
            }
        }
        return [];
    });

    const [showLibrary, setShowLibrary] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Persist data
    useEffect(() => {
        localStorage.setItem('ls_chat_history', JSON.stringify(messages));
    }, [messages]);

    useEffect(() => {
        localStorage.setItem('ls_saved_resources', JSON.stringify(savedResources));
    }, [savedResources]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleAskAI = async (customQuery?: string) => {
        const finalQuery = customQuery || query;
        if (!finalQuery.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: finalQuery,
            mode: activeMode,
            timestamp: Date.now()
        };

        setMessages(prev => [...prev, userMessage]);
        if (!customQuery) setQuery('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/ask-ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: userMessage.content, mode: activeMode }),
            });

            const data = await response.json();
            if (data.response) {
                setMessages(prev => [...prev, {
                    id: (Date.now() + 1).toString(),
                    role: 'ai',
                    content: data.response,
                    mode: activeMode,
                    timestamp: Date.now()
                }]);
            } else {
                throw new Error('No response');
            }
        } catch (error) {
            console.error('AI Error:', error);
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                content: 'Failed to sync with the AI core. Please check your connection.',
                timestamp: Date.now()
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveResource = (msg: Message) => {
        if (savedResources.find(r => r.id === msg.id)) return;

        const newResource: SavedResource = {
            id: msg.id,
            title: msg.content.split('\n')[0].replace(/[#*]/g, '').slice(0, 40) + '...',
            content: msg.content,
            mode: msg.mode || 'resource',
            timestamp: Date.now()
        };
        setSavedResources(prev => [newResource, ...prev]);
    };

    const removeSaved = (id: string) => {
        setSavedResources(prev => prev.filter(r => r.id !== id));
    };

    const clearHistory = () => {
        setMessages([{
            id: '1',
            role: 'ai',
            content: 'Chat history cleared. How can I help you today?',
            timestamp: Date.now()
        }]);
    };

    const modes = [
        { id: 'resource', label: 'Explore', icon: Library, color: 'indigo' },
        { id: 'roadmap', label: 'Roadmap', icon: Route, color: 'violet' },
        { id: 'doubt', label: 'Solver', icon: HelpCircle, color: 'emerald' }
    ] as const;

    const suggestions = [
        "Best DSA resources",
        "Frontend roadmap",
        "ML beginner guide",
        "Placement prep plan"
    ];

    const roadmapTriggers = [
        { label: 'DSA Roadmap', icon: Code2 },
        { label: 'Web Dev path', icon: Zap },
        { label: 'ML Roadmap', icon: BrainCircuit }
    ];

    return (
        <div className="relative min-h-screen pb-20 overflow-hidden bg-slate-950 flex">
            <GradientBackground />

            {/* Sidebar / Library Panel */}
            {showLibrary && (
                <div className="fixed inset-y-0 right-0 w-80 bg-slate-900/90 backdrop-blur-3xl border-l border-white/10 z-50 animate-in slide-in-from-right duration-500 shadow-2xl flex flex-col">
                    <div className="p-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-xl font-black text-white flex items-center gap-2">
                            <Bookmark className="h-5 w-5 text-indigo-400" /> My Library
                        </h2>
                        <button onClick={() => setShowLibrary(false)} className="h-8 w-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                        {savedResources.length === 0 ? (
                            <div className="py-20 text-center space-y-4">
                                <Bookmark className="h-12 w-12 text-slate-800 mx-auto" />
                                <p className="text-slate-500 text-sm font-bold">No saved resources yet.</p>
                            </div>
                        ) : (
                            savedResources.map(res => (
                                <Card key={res.id} className="p-4 bg-slate-950/50 border-white/5 group hover:border-indigo-500/30 transition-all">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 text-[8px] font-black uppercase">
                                            {res.mode}
                                        </div>
                                        <button onClick={() => removeSaved(res.id)} className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all">
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                    <h3 className="text-xs font-bold text-slate-200 line-clamp-2">{res.title}</h3>
                                    <p className="text-[10px] text-slate-500 mt-2">{new Date(res.timestamp).toLocaleDateString()}</p>
                                </Card>
                            ))
                        )}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="flex-1 relative z-10 px-4 md:px-8 max-w-[1400px] mx-auto pt-6 flex flex-col h-[calc(100vh-20px)] overflow-hidden">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 shrink-0">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-white uppercase leading-none">
                            Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">Hub</span>
                        </h1>
                        <p className="text-slate-500 text-sm font-bold mt-1">AI Mentor • Roadmaps • Resources</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex p-1 bg-slate-900/50 border border-white/5 rounded-2xl">
                            {modes.map(mode => (
                                <button
                                    key={mode.id}
                                    onClick={() => setActiveMode(mode.id)}
                                    className={cn(
                                        "px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2",
                                        activeMode === mode.id
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                                            : "text-slate-500 hover:text-slate-300"
                                    )}
                                >
                                    <mode.icon className="h-3.5 w-3.5" /> {mode.label}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setShowLibrary(true)}
                            className="h-11 w-11 bg-slate-900 border border-white/5 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/30 transition-all relative"
                        >
                            <Bookmark className="h-5 w-5" />
                            {savedResources.length > 0 && (
                                <span className="absolute -top-1 -right-1 h-5 w-5 bg-indigo-600 rounded-full border-2 border-slate-950 text-[10px] font-black text-white flex items-center justify-center animate-pulse">
                                    {savedResources.length}
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Response Container */}
                <Card className="flex-1 bg-slate-900/30 border-white/5 p-0 overflow-hidden flex flex-col rounded-[32px] backdrop-blur-xl relative">
                    {/* Chat Messages */}
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar scroll-smooth"
                    >
                        {messages.map((m) => (
                            <div key={m.id} className={cn("flex gap-5 animate-fade-in-up", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                                <div className={cn(
                                    "h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xl transition-transform hover:scale-105",
                                    m.role === 'ai'
                                        ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white ring-4 ring-indigo-500/10"
                                        : "bg-slate-800 border border-white/5 text-slate-400"
                                )}>
                                    {m.role === 'ai' ? <BrainCircuit className="h-6 w-6" /> : <Search className="h-5 w-5" />}
                                </div>
                                <div className={cn("max-w-[85%] md:max-w-[70%] space-y-2", m.role === 'user' ? "text-right items-end" : "text-left")}>
                                    <div className="flex items-center gap-2 px-1 mb-1">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
                                            {m.role === 'ai' ? 'Expert Assistant' : 'Query'}
                                        </span>
                                        {m.mode && (
                                            <span className="text-[8px] font-black uppercase px-2 py-0.5 bg-slate-800 rounded-md text-slate-500 italic">
                                                {m.mode} mode
                                            </span>
                                        )}
                                    </div>
                                    <div className={cn(
                                        "relative group px-6 py-5 rounded-[28px] text-sm md:text-base leading-relaxed border font-medium shadow-2xl transition-all",
                                        m.role === 'ai'
                                            ? "bg-slate-900/60 border-white/5 text-slate-200 rounded-tl-none hover:border-indigo-500/20"
                                            : "bg-indigo-600 border-indigo-500 text-white rounded-tr-none"
                                    )}>
                                        {m.content}
                                        {m.role === 'ai' && (
                                            <div className="absolute right-[-45px] top-0 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleSaveResource(m)}
                                                    className="h-9 w-9 bg-slate-900 rounded-xl flex items-center justify-center text-slate-500 hover:text-indigo-400 border border-white/5 shadow-xl transition-all active:scale-90"
                                                    title="Save to Library"
                                                >
                                                    <Bookmark className={cn("h-4 w-4", savedResources.find(r => r.id === m.id) && "fill-indigo-400 text-indigo-400")} />
                                                </button>
                                                <button
                                                    className="h-9 w-9 bg-slate-900 rounded-xl flex items-center justify-center text-slate-500 hover:text-rose-400 border border-white/5 shadow-xl transition-all active:scale-90"
                                                    title="Practice Topics"
                                                    onClick={() => navigate('/dashboard/practice')}
                                                >
                                                    <Flame className="h-4 w-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex gap-5 animate-pulse">
                                <div className="h-12 w-12 rounded-2xl bg-slate-800/50 border border-white/5" />
                                <div className="space-y-3 flex-1">
                                    <div className="h-3 w-24 bg-slate-800 rounded-full" />
                                    <div className="h-24 w-3/4 bg-slate-800/30 border border-white/5 rounded-[28px] rounded-tl-none" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Controls & Input */}
                    <div className="p-6 md:p-8 bg-slate-950/80 border-t border-white/5 space-y-6">
                        {/* Quick Prompts */}
                        <div className="flex items-center gap-4 py-2 overflow-x-auto no-scrollbar scroll-smooth">
                            <Sparkles className="h-4 w-4 text-indigo-500 shrink-0" />
                            <div className="flex gap-2">
                                {suggestions.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => handleAskAI(s)}
                                        className="px-4 py-2 rounded-xl bg-slate-900/50 border border-white/5 hover:border-indigo-500/50 text-[11px] font-black uppercase text-slate-500 hover:text-indigo-400 transition-all whitespace-nowrap active:scale-95"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Trigger Row */}
                        {activeMode === 'roadmap' && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {roadmapTriggers.map(t => (
                                    <button
                                        key={t.label}
                                        onClick={() => handleAskAI(`Generate a comprehensive ${t.label} for a beginner.`)}
                                        className="h-12 bg-slate-900/80 border border-indigo-500/10 hover:border-indigo-500/50 rounded-2xl flex items-center justify-center gap-2 group transition-all active:scale-95"
                                    >
                                        <t.icon className="h-4 w-4 text-indigo-400 group-hover:scale-125 transition-transform" />
                                        <span className="text-xs font-black uppercase text-slate-400 group-hover:text-white transition-colors">{t.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input Box */}
                        <div className="relative flex items-center gap-4">
                            <button
                                onClick={clearHistory}
                                className="h-11 w-11 bg-slate-900 border border-white/5 rounded-2xl flex items-center justify-center text-slate-600 hover:text-red-400 transition-all group"
                                title="Clear History"
                            >
                                <History className="h-5 w-5" />
                            </button>
                            <div className="relative flex-1 group/input z-10">
                                <div className="absolute inset-0 bg-indigo-500/5 blur-2xl opacity-0 group-focus-within/input:opacity-100 transition-opacity pointer-events-none" />
                                <Input
                                    placeholder={activeMode === 'doubt' ? "Paste code or describe your error..." : "Type your query here..."}
                                    className="h-16 pl-6 pr-16 bg-slate-900/80 border-white/5 rounded-[22px] text-lg focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-700 font-medium text-white relative z-20"
                                    value={query}
                                    onChange={(e) => {
                                        console.log('Query changed:', e.target.value);
                                        setQuery(e.target.value);
                                    }}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                                    disabled={isLoading}
                                    autoFocus
                                />
                                <button
                                    onClick={() => handleAskAI()}
                                    disabled={!query.trim() || isLoading}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-xl flex items-center justify-center transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
                                >
                                    <Send className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-slate-600 pt-2">
                            <span className="flex items-center gap-2 ring-1 ring-white/5 px-3 py-1 rounded-full"><Zap className="h-2.5 w-2.5 text-indigo-500" /> Groq Engine</span>
                            <span className="flex items-center gap-2 ring-1 ring-white/5 px-3 py-1 rounded-full"><BrainCircuit className="h-2.5 w-2.5 text-violet-500" /> Mode: {activeMode}</span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

