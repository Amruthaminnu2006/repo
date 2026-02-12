import React, { useState, useMemo } from 'react';
import { GradientBackground } from '../components/GradientBackground';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import {
    Users,
    Search,
    Plus,
    HelpCircle,
    Link as LinkIcon,
    ChevronRight,
    ArrowLeft,
    Send,
    GraduationCap,
    Clock,
    MoreVertical,
    FileText,
    BadgeCheck
} from 'lucide-react';
import { mockGroups, mockDiscussions, mockDoubts, mockResources } from '../data/groupsData';
import { cn } from '../lib/utils';

type TabType = 'discussion' | 'doubts' | 'resources' | 'members';

const categories = [
    'All',
    'DSA',
    'Web Development',
    'Machine Learning',
    'AI',
    'College Subjects',
    'Hackathons',
    'Open Study',
    'Other'
];

export const Groups: React.FC = () => {
    const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [activeTab, setActiveTab] = useState<TabType>('discussion');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [isMentorMode, setIsMentorMode] = useState(false);

    // Derived State
    const filteredGroups = useMemo(() => {
        return mockGroups.filter(g => {
            const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                g.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || g.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const selectedGroup = useMemo(() =>
        mockGroups.find(g => g.id === selectedGroupId),
        [selectedGroupId]);

    const handleJoinGroup = (e: React.MouseEvent, _groupId: string) => {
        e.stopPropagation();
        // In real app, update state/API
    };

    if (selectedGroupId && selectedGroup) {
        return (
            <div className="relative min-h-screen pb-20">
                <GradientBackground />
                <div className="relative z-10 px-4 md:px-8 max-w-[1400px] mx-auto pt-6 animate-fade-in-up">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                        <div className="space-y-4">
                            <button
                                onClick={() => setSelectedGroupId(null)}
                                className="flex items-center text-slate-400 hover:text-white transition-colors font-bold text-sm bg-slate-900/40 px-3 py-1.5 rounded-lg border border-slate-800"
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Discovery
                            </button>
                            <div className="flex items-center gap-4">
                                <div className={cn(
                                    "p-4 rounded-2xl shadow-lg",
                                    selectedGroup.isMentorLed ? "bg-indigo-500 shadow-indigo-500/20" : "bg-slate-800 shadow-slate-900/50"
                                )}>
                                    <Users className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h1 className="text-3xl font-black text-white tracking-tight">{selectedGroup.name}</h1>
                                        {selectedGroup.isMentorLed && (
                                            <span className="flex items-center gap-1 text-[10px] font-black uppercase bg-white/20 text-white px-2 py-0.5 rounded-full backdrop-blur-md border border-white/30">
                                                <BadgeCheck className="h-3 w-3" /> Mentor Led
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-slate-400 font-medium">{selectedGroup.membersCount} members • {selectedGroup.category}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button variant="outline" className="border-slate-800 bg-slate-900/50 text-slate-300">
                                Invite Friends
                            </Button>
                            <Button className="bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20">
                                Group Settings
                            </Button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-1 p-1 bg-slate-900/50 border border-slate-800 rounded-2xl w-fit mb-8 backdrop-blur-xl">
                        {(['discussion', 'doubts', 'resources', 'members'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-6 py-2.5 rounded-xl text-sm font-bold capitalize transition-all duration-300",
                                    activeTab === tab
                                        ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                        : "text-slate-400 hover:text-white hover:bg-slate-800"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        <div className="lg:col-span-3 space-y-6">
                            {activeTab === 'discussion' && (
                                <Card className="bg-slate-900/40 border-slate-800 h-[600px] flex flex-col p-0 overflow-hidden">
                                    <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                                        {(mockDiscussions[selectedGroup.id] || []).map((msg) => (
                                            <div key={msg.id} className="flex gap-4">
                                                <div className="h-10 w-10 shrink-0 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 font-bold border border-slate-700">
                                                    {msg.author[0]}
                                                </div>
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm font-black text-slate-200">{msg.author}</span>
                                                        <span className="text-[10px] font-bold text-slate-500">{msg.timestamp}</span>
                                                    </div>
                                                    <div className="bg-slate-800/50 px-4 py-2.5 rounded-2xl rounded-tl-none border border-slate-700/50 text-slate-300 text-sm leading-relaxed">
                                                        {msg.text}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex gap-4">
                                        <div className="flex-1 relative">
                                            <Input
                                                placeholder="Type a message..."
                                                className="bg-slate-950 border-slate-800 pr-12 h-12"
                                            />
                                            <button className="absolute right-3 top-3 text-slate-500 hover:text-indigo-400">
                                                <Plus className="h-6 w-6" />
                                            </button>
                                        </div>
                                        <Button className="h-12 w-12 p-0 bg-indigo-600 hover:bg-indigo-500">
                                            <Send className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </Card>
                            )}

                            {activeTab === 'doubts' && (
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center bg-slate-900/40 border border-slate-800 p-6 rounded-2xl mb-6">
                                        <div>
                                            <h3 className="text-xl font-bold text-white">Got a doubt?</h3>
                                            <p className="text-slate-400 text-sm">Ask the community or your mentor.</p>
                                        </div>
                                        <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 font-bold px-8">Ask Doubt</Button>
                                    </div>
                                    {(mockDoubts[selectedGroup.id] || []).map((doubt) => (
                                        <Card key={doubt.id} className="bg-slate-900/40 border-slate-800 p-6 hover:border-indigo-500/30 transition-all group">
                                            <div className="flex gap-4">
                                                <div className="h-12 w-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                                                    <HelpCircle className="h-6 w-6" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-lg font-bold text-white mb-2">{doubt.question}</h4>
                                                    <p className="text-sm text-slate-500 mb-4">Asked by <span className="text-slate-300">{doubt.author}</span></p>

                                                    <div className="space-y-3 mt-4">
                                                        {doubt.replies.map((reply, i) => (
                                                            <div key={i} className="bg-slate-800/30 p-4 rounded-xl border border-slate-800">
                                                                <div className="flex justify-between mb-2">
                                                                    <span className="text-xs font-bold text-indigo-400">{reply.author}</span>
                                                                    <span className="text-[10px] text-slate-500">{reply.timestamp}</span>
                                                                </div>
                                                                <p className="text-sm text-slate-300">{reply.text}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'resources' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {(mockResources[selectedGroup.id] || []).map((res) => (
                                        <Card key={res.id} className="bg-slate-900/40 border-slate-800 hover:border-indigo-500/30 transition-all p-5 flex items-center justify-between group">
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 bg-slate-800 rounded-xl text-slate-400 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-colors">
                                                    {res.type === 'link' ? <LinkIcon className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-200 group-hover:text-white">{res.title}</h4>
                                                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{res.type}</p>
                                                </div>
                                            </div>
                                            <Button variant="ghost" className="h-10 w-10 p-0 hover:bg-slate-800">
                                                <ArrowLeft className="h-5 w-5 rotate-180" />
                                            </Button>
                                        </Card>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'members' && (
                                <Card className="bg-slate-900/40 border-slate-800 overflow-hidden">
                                    <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                                        <h3 className="text-lg font-bold text-white">Group Members</h3>
                                        <span className="text-xs font-bold text-slate-500">{selectedGroup.membersCount} Active members</span>
                                    </div>
                                    <div className="divide-y divide-slate-800">
                                        {[...Array(5)].map((_, i) => (
                                            <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full border border-slate-700 flex items-center justify-center text-xs font-bold">
                                                        U{i}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-200">User Name {i}</p>
                                                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">Active 2h ago</p>
                                                    </div>
                                                </div>
                                                {i === 0 ? (
                                                    <span className="text-[10px] font-black uppercase text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">Admin</span>
                                                ) : (
                                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-600 hover:text-slate-400">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            )}
                        </div>

                        {/* Sidebar Info */}
                        <div className="space-y-6">
                            <Card className="bg-slate-900/60 border-slate-800 p-6">
                                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">About Group</h4>
                                <p className="text-sm text-slate-300 leading-relaxed font-medium mb-6">
                                    {selectedGroup.description}
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Users className="h-4 w-4 text-slate-500" />
                                        <span className="text-xs text-slate-400"><strong className="text-slate-200">{selectedGroup.membersCount}</strong> members joined</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-4 w-4 text-slate-500" />
                                        <span className="text-xs text-slate-400">Last activity <strong>12 mins ago</strong></span>
                                    </div>
                                </div>
                            </Card>

                            {selectedGroup.isMentorLed && (
                                <Card className="bg-indigo-600/5 border-indigo-500/20 p-6 overflow-hidden relative group">
                                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                        <GraduationCap className="h-20 w-20 text-indigo-400" />
                                    </div>
                                    <h4 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-4">Mentor Profile</h4>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="h-10 w-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white font-bold">
                                            {selectedGroup.mentorName?.[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white">{selectedGroup.mentorName}</p>
                                            <p className="text-[10px] text-slate-400">Industry Professional</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <p className="text-xs font-bold text-slate-400 uppercase">Expertise</p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedGroup.mentorSkills?.map(s => (
                                                <span key={s} className="text-[9px] font-black uppercase tracking-wider bg-slate-900 px-2 py-0.5 rounded text-indigo-400 border border-slate-800">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen pb-20">
            <GradientBackground />

            <div className="relative z-10 pt-4 md:pt-6 px-4 md:px-8 max-w-[1400px] mx-auto animate-fade-in-up">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">
                            Study <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">Communities</span>
                        </h1>
                        <p className="text-lg text-slate-400 mt-4 font-medium max-w-lg">
                            Collaborate with thousands of learners or join mentor-led exclusive batches to accelerate your growth.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <Button
                            className="bg-indigo-600 hover:bg-indigo-500 h-14 px-8 rounded-2xl font-black flex items-center gap-2 shadow-xl shadow-indigo-600/20"
                            onClick={() => {
                                setShowCreateModal(true);
                                setIsMentorMode(false);
                            }}
                        >
                            <Plus className="h-5 w-5" /> Start Group
                        </Button>
                        <Button
                            variant="secondary"
                            className="bg-slate-800 hover:bg-slate-700 h-14 px-8 rounded-2xl font-black flex items-center gap-2 border border-slate-700"
                            onClick={() => {
                                setShowCreateModal(true);
                                setIsMentorMode(true);
                            }}
                        >
                            <GraduationCap className="h-5 w-5 text-indigo-400" /> Start Mentorship
                        </Button>
                    </div>
                </div>

                {/* Filters & Discovery */}
                <div className="space-y-8">
                    <div className="flex flex-col xl:flex-row gap-6">
                        {/* Search Bar */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <Input
                                placeholder="Search groups by name, topics or keywords..."
                                className="h-14 pl-14 bg-slate-900/40 border-slate-800 rounded-2xl text-lg focus:ring-2 focus:ring-indigo-500/50 backdrop-blur-xl"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="flex flex-wrap gap-2 items-center bg-slate-900/30 p-2 rounded-[22px] border border-slate-800/50 backdrop-blur-md">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={cn(
                                        "px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300",
                                        selectedCategory === cat
                                            ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                            : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Groups Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredGroups.map((group) => (
                            <Card
                                key={group.id}
                                className={cn(
                                    "group p-0 cursor-pointer overflow-hidden border-slate-700/50 bg-slate-900/40 backdrop-blur-xl hover:border-indigo-500/50 transition-all duration-500 h-full flex flex-col hover:shadow-2xl hover:shadow-indigo-500/10",
                                    group.isMentorLed && "border-indigo-500/20"
                                )}
                                onClick={() => setSelectedGroupId(group.id)}
                            >
                                {/* Group Top Pattern */}
                                <div className={cn(
                                    "h-2 w-full",
                                    group.isMentorLed ? "bg-gradient-to-r from-indigo-500 to-violet-500" : "bg-slate-800"
                                )} />

                                <div className="p-7 flex flex-col h-full bg-gradient-to-b from-transparent to-slate-950/20">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={cn(
                                            "h-14 w-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                                            group.isMentorLed ? "bg-indigo-500 text-white" : "bg-slate-800 text-indigo-400"
                                        )}>
                                            <Users className="h-7 w-7" />
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <span className="text-[10px] font-black uppercase tracking-widest bg-slate-800 text-slate-400 px-3 py-1 rounded-full border border-slate-700">
                                                {group.category}
                                            </span>
                                            {group.isMentorLed && (
                                                <span className="text-[9px] font-black uppercase bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20">
                                                    Mentor Led
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-3 flex-1">
                                        <h3 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{group.name}</h3>
                                        <p className="text-sm text-slate-400 font-medium line-clamp-2 leading-relaxed">
                                            {group.description}
                                        </p>
                                    </div>

                                    {group.isMentorLed && (
                                        <div className="mt-6 py-4 px-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white shadow-md">
                                                    {group.mentorName?.[0]}
                                                </div>
                                                <div className="overflow-hidden">
                                                    <p className="text-xs font-bold text-indigo-300 truncate">{group.mentorName}</p>
                                                    <p className="text-[9px] font-bold text-slate-500 uppercase">{group.sessionFrequency}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-auto pt-6 border-t border-slate-800/60 flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Members</span>
                                            <span className="text-lg font-black text-white">{group.membersCount}<span className="text-slate-600 text-sm font-bold">/{group.maxMembers}</span></span>
                                        </div>

                                        {group.isJoined ? (
                                            <Button
                                                variant="ghost"
                                                className="bg-slate-800 text-slate-300 hover:bg-slate-700 h-12 px-6 rounded-xl font-bold flex items-center gap-2"
                                            >
                                                Open Room <ChevronRight className="h-4 w-4" />
                                            </Button>
                                        ) : (
                                            <Button
                                                className="bg-indigo-600 hover:bg-indigo-500 text-white h-12 px-8 rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-600/20 active:scale-95"
                                                onClick={(e) => handleJoinGroup(e, group.id)}
                                            >
                                                Join Group
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {filteredGroups.length === 0 && (
                        <div className="py-20 text-center space-y-4">
                            <Users className="h-16 w-16 text-slate-800 mx-auto" />
                            <h3 className="text-2xl font-black text-slate-600">No communities found</h3>
                            <p className="text-slate-400">Try adjusting your filters or search keywords.</p>
                            <Button variant="outline" className="border-slate-800 text-slate-400" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>Clear Filters</Button>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Group Modal (Simplified for now) */}
            {showCreateModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
                    <Card className="w-full max-w-xl bg-slate-900 border-slate-800 p-8 space-y-6 shadow-2xl relative">
                        <button
                            className="absolute top-4 right-4 text-slate-500 hover:text-white"
                            onClick={() => setShowCreateModal(false)}
                        >
                            <X className="h-6 w-6" />
                        </button>
                        <div>
                            <h2 className="text-3xl font-black text-white tracking-tight">
                                Start a {isMentorMode ? 'Mentorship Community' : 'Study Group'}
                            </h2>
                            <p className="text-slate-400 mt-2">Build a space to learn, grow and succeed together.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Group Name</label>
                                <Input placeholder="e.g. 100 Days of Code Bootcamp" className="bg-slate-950 border-slate-800 h-12" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Category</label>
                                    <select className="flex h-12 w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
                                        {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Max Members</label>
                                    <Input type="number" placeholder="50" className="bg-slate-950 border-slate-800 h-12" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Description</label>
                                <textarea
                                    className="flex min-h-[100px] w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    placeholder="What is this group about? Goals, rules, and expectations..."
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button variant="secondary" className="flex-1 bg-slate-800 rounded-2xl h-14" onClick={() => setShowCreateModal(false)}>Cancel</Button>
                            <Button className="flex-1 bg-indigo-600 hover:bg-indigo-500 rounded-2xl h-14 font-black shadow-lg shadow-indigo-600/20">Launch Community</Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

const X = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);

