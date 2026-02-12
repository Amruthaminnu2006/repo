import React, { useState, useMemo } from 'react';
import { GradientBackground } from '../components/GradientBackground';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import {
    Trophy,
    Search,
    Plus,
    Calendar,
    Globe,
    MapPin,
    ChevronRight,
    ArrowLeft,
    Send,
    MoreVertical,
    MessageSquare,
    Link as LinkIcon,
    Terminal,
    HelpCircle
} from 'lucide-react';
import { mockHackathons } from '../data/hackathonsData';
import { mockRecruitments, mockTeamRooms } from '../data/teamsData';
import { mockMentors } from '../data/mentorsData';
import { cn } from '../lib/utils';

type ViewType = 'hackathons' | 'formation' | 'room' | 'mentors' | 'doubts';
type RoomTabType = 'discussion' | 'members' | 'tasks' | 'resources';

export const Teams: React.FC = () => {
    const [currentView, setCurrentView] = useState<ViewType>('hackathons');
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
    const [activeRoomTab, setActiveRoomTab] = useState<RoomTabType>('discussion');
    const [hackathonFilter, setHackathonFilter] = useState<'All' | 'AI' | 'Web' | 'Open Innovation'>('All');
    const [searchQuery, setSearchQuery] = useState('');

    // Derived State
    const filteredHackathons = useMemo(() => {
        return mockHackathons.filter(h => {
            const matchesSearch = h.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesFilter = hackathonFilter === 'All' || h.domain === hackathonFilter;
            return matchesSearch && matchesFilter;
        });
    }, [searchQuery, hackathonFilter]);

    const activeRoom = useMemo(() =>
        selectedRoomId ? mockTeamRooms[selectedRoomId] : null,
        [selectedRoomId]);

    const renderHeader = () => (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="max-w-xl">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">
                    Collaboration <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">Hub</span>
                </h1>
                <p className="text-lg text-slate-400 mt-4 font-medium">
                    Discover hackathons, form elite teams, and build the future with expert mentorship.
                </p>
            </div>

            <div className="flex gap-1 p-1 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-xl overflow-x-auto whitespace-nowrap scrollbar-hide">
                {(['hackathons', 'formation', 'mentors', 'doubts'] as ViewType[]).map((view) => (
                    <button
                        key={view}
                        onClick={() => {
                            setCurrentView(view);
                            setSelectedRoomId(null);
                        }}
                        className={cn(
                            "px-6 py-2.5 rounded-xl text-sm font-bold capitalize transition-all duration-300",
                            currentView === view && !selectedRoomId
                                ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                : "text-slate-400 hover:text-white hover:bg-slate-800"
                        )}
                    >
                        {view === 'hackathons' ? 'Discover' : view === 'formation' ? 'Teams Board' : view === 'mentors' ? 'Mentors' : 'Doubts'}
                    </button>
                ))}
            </div>
        </div>
    );

    const renderHackathons = () => (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex flex-col xl:flex-row gap-6">
                <div className="flex-1 relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                    <Input
                        placeholder="Search global hackathons..."
                        className="h-14 pl-14 bg-slate-900/40 border-slate-800 rounded-2xl text-lg focus:ring-2 focus:ring-indigo-500/50"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex flex-wrap gap-2 items-center bg-slate-900/30 p-2 rounded-[22px] border border-slate-800/50 backdrop-blur-md">
                    {['All', 'AI', 'Web', 'Open Innovation'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setHackathonFilter(filter as any)}
                            className={cn(
                                "px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300",
                                hackathonFilter === filter
                                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredHackathons.map((h) => (
                    <Card key={h.id} className="group p-0 bg-slate-900/40 border-slate-800 hover:border-indigo-500/50 transition-all duration-500 overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-indigo-500/10">
                        <div className="h-40 bg-slate-800 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10" />
                            <div className="absolute top-4 left-4 z-20">
                                <span className={cn(
                                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border backdrop-blur-md",
                                    h.status === 'Active' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                        h.status === 'Ending Soon' ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                            "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                                )}>
                                    {h.status}
                                </span>
                            </div>
                            <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                                <div className="h-8 w-8 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-md border border-white/20">
                                    <Trophy className="h-4 w-4 text-white" />
                                </div>
                                <span className="text-xl font-black text-white">{h.prizePool}</span>
                            </div>
                        </div>

                        <div className="p-6 space-y-4 flex-1 flex flex-col">
                            <div>
                                <h3 className="text-xl font-black text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{h.name}</h3>
                                <p className="text-sm text-slate-500 font-bold mt-1">{h.organizer}</p>
                            </div>

                            <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">{h.description}</p>

                            <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-800/60 mt-auto">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-600 uppercase">Deadline</p>
                                    <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                                        <Calendar className="h-3 w-3" /> {h.deadline}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-600 uppercase">Mode</p>
                                    <div className="flex items-center gap-2 text-slate-300 text-xs font-bold">
                                        {h.mode === 'Online' ? <Globe className="h-3 w-3" /> : <MapPin className="h-3 w-3" />} {h.mode}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <Button variant="outline" className="h-11 border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-300 text-sm font-bold">
                                    Details
                                </Button>
                                <Button className="h-11 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-600/20">
                                    Apply Now
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );

    const renderFormation = () => (
        <div className="space-y-8 animate-fade-in-up">
            <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                    <h2 className="text-2xl font-black text-white">Looking for a team?</h2>
                    <p className="text-slate-400 font-medium max-w-lg">Post your skills and find the right project partners. Elite teams build better products.</p>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-500 h-14 px-8 rounded-2xl font-black flex items-center gap-2 shadow-xl shadow-indigo-600/20">
                    <Plus className="h-5 w-5" /> Post Recruitment
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockRecruitments.map((r) => (
                    <Card key={r.id} className="bg-slate-900/40 border-slate-800 p-8 hover:border-indigo-500/30 transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{r.hackathonName}</p>
                                <h3 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">Backend Wizard Needed</h3>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <span className="text-xs font-bold text-slate-300">{r.currentMembers}/{r.teamSizeNeeded}</span>
                                <div className="h-1.5 w-20 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(r.currentMembers / r.teamSizeNeeded) * 100}%` }} />
                                </div>
                            </div>
                        </div>

                        <p className="text-sm text-slate-400 leading-relaxed font-medium mb-8">
                            {r.description}
                        </p>

                        <div className="space-y-4">
                            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Required Stack</p>
                            <div className="flex flex-wrap gap-2">
                                {r.requiredSkills.map(s => (
                                    <span key={s} className="px-3 py-1.5 bg-slate-800/80 rounded-xl text-xs font-bold text-slate-300 border border-slate-700/50">{s}</span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-800/60">
                            <div className="flex items-center gap-3">
                                <div className="h-9 w-9 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold border border-slate-700">
                                    {r.author[0]}
                                </div>
                                <span className="text-sm font-bold text-slate-400">by {r.author}</span>
                            </div>
                            <Button className="bg-slate-800 hover:bg-indigo-600 hover:text-white text-indigo-400 h-11 px-6 rounded-xl font-bold transition-all border border-slate-700/50">
                                Request to Join
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );

    const renderMentors = () => (
        <div className="space-y-8 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockMentors.map((m) => (
                    <Card key={m.id} className="relative group overflow-hidden bg-slate-900/40 border-slate-800 p-8 hover:border-indigo-500/50 transition-all duration-500">
                        <div className="absolute -top-10 -right-10 h-32 w-32 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors" />

                        <div className="flex items-start gap-4 mb-6">
                            <div className="h-16 w-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-500/20 group-hover:rotate-3 group-hover:scale-105 transition-transform duration-500">
                                {m.name[0]}
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-white tracking-tight uppercase">{m.name}</h3>
                                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mt-1">{m.domain}</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-slate-600 uppercase letter tracking-widest">Experience</p>
                                <p className="text-sm font-bold text-slate-300">{m.experience}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Expertise</p>
                                <div className="flex flex-wrap gap-2">
                                    {m.skills.map(s => (
                                        <span key={s} className="text-[9px] font-black uppercase tracking-wider bg-slate-950 px-2 py-1 rounded text-slate-400 border border-slate-800">{s}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-800/60 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Availability</span>
                                <span className="text-xs font-bold text-emerald-400">{m.availability}</span>
                            </div>
                            <Button className="h-11 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
                                Contact
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );

    const renderRoom = () => {
        if (!activeRoom) return null;

        return (
            <div className="animate-fade-in-up">
                <button
                    onClick={() => setSelectedRoomId(null)}
                    className="flex items-center text-slate-400 hover:text-white transition-colors font-bold text-sm bg-slate-900/40 px-3 py-1.5 rounded-lg border border-slate-800 mb-8"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
                </button>

                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1 space-y-8">
                        <div className="flex items-center gap-6">
                            <div className="h-20 w-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-indigo-600/20">
                                <Terminal className="h-10 w-10" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black text-white tracking-tighter uppercase">{activeRoom.teamName}</h1>
                                <div className="flex items-center gap-2 text-slate-400 font-bold mt-1">
                                    <Trophy className="h-4 w-4 text-indigo-400" /> AI Gen-Next Global
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-1 p-1 bg-slate-900/50 border border-slate-800 rounded-2xl w-fit backdrop-blur-xl">
                            {(['discussion', 'members', 'tasks', 'resources'] as RoomTabType[]).map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveRoomTab(tab)}
                                    className={cn(
                                        "px-6 py-2.5 rounded-xl text-sm font-bold capitalize transition-all duration-300",
                                        activeRoomTab === tab
                                            ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                                            : "text-slate-400 hover:text-white hover:bg-slate-800"
                                    )}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {activeRoomTab === 'discussion' && (
                            <Card className="bg-slate-900/40 border-slate-800 h-[500px] flex flex-col p-0 overflow-hidden">
                                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                                    <div className="text-center py-4">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 px-4 py-1.5 bg-slate-950/50 rounded-full border border-slate-800">Today</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="h-10 w-10 shrink-0 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 font-bold border border-slate-700">S</div>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-black text-slate-200">Sarah J.</span>
                                                <span className="text-[10px] font-bold text-slate-500">10:45 AM</span>
                                            </div>
                                            <div className="bg-slate-800/50 px-4 py-2.5 rounded-2xl rounded-tl-none border border-slate-700/50 text-slate-300 text-sm">
                                                Just finished the initial README and env setup. Mike, can you check the vector DB integration?
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex gap-4">
                                    <Input placeholder="Message #general..." className="flex-1 bg-slate-950 border-slate-800 h-12" />
                                    <Button className="h-12 w-12 p-0 bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20">
                                        <Send className="h-5 w-5" />
                                    </Button>
                                </div>
                            </Card>
                        )}

                        {activeRoomTab === 'tasks' && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {(['Todo', 'Doing', 'Done'] as const).map(status => (
                                    <div key={status} className="space-y-4">
                                        <div className="flex items-center justify-between px-2">
                                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                                <div className={cn("h-2 w-2 rounded-full",
                                                    status === 'Todo' ? 'bg-slate-600' :
                                                        status === 'Doing' ? 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]' :
                                                            'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]')} />
                                                {status}
                                            </h4>
                                            <span className="text-[10px] font-bold text-slate-600 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                                                {activeRoom.tasks.filter(t => t.status === status).length}
                                            </span>
                                        </div>
                                        <div className="space-y-3">
                                            {activeRoom.tasks.filter(t => t.status === status).map(task => (
                                                <Card key={task.id} className="bg-slate-900/40 border-slate-800 p-4 hover:border-slate-700 transition-all group">
                                                    <p className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors capitalize">{task.title}</p>
                                                    <div className="mt-4 flex items-center justify-between">
                                                        <div className="flex -space-x-2">
                                                            <div className="h-6 w-6 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[10px] font-black text-slate-500">
                                                                {task.assignee[0]}
                                                            </div>
                                                        </div>
                                                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-slate-600 hover:text-slate-400">
                                                            <MoreVertical className="h-3.5 w-3.5" />
                                                        </Button>
                                                    </div>
                                                </Card>
                                            ))}
                                            <button className="w-full py-3 border-2 border-dashed border-slate-800/60 rounded-xl text-slate-600 hover:border-indigo-500/30 hover:text-indigo-400 transition-all font-bold text-xs flex items-center justify-center gap-2">
                                                <Plus className="h-4 w-4" /> Add Task
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeRoomTab === 'members' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeRoom.members.map(member => (
                                    <Card key={member.id} className="bg-slate-900/40 border-slate-800 p-5 flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center text-white font-black border border-slate-700 shadow-lg">
                                                {member.name[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-200 group-hover:text-white">{member.name}</h4>
                                                <p className="text-[10px] uppercase font-black text-indigo-400 tracking-widest">{member.role}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button variant="ghost" className="h-9 w-9 p-0 bg-slate-800 hover:bg-slate-700">
                                                <MessageSquare className="h-4 w-4 text-slate-400" />
                                            </Button>
                                            <Button variant="ghost" className="h-9 w-9 p-0 bg-slate-800 hover:bg-slate-700">
                                                <MoreVertical className="h-4 w-4 text-slate-400" />
                                            </Button>
                                        </div>
                                    </Card>
                                ))}
                                <button className="border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-slate-600 hover:border-indigo-500/30 hover:text-indigo-400 transition-all space-y-2 group">
                                    <div className="h-12 w-12 rounded-full border-2 border-dashed border-slate-800 group-hover:border-indigo-500/30 flex items-center justify-center">
                                        <Plus className="h-6 w-6" />
                                    </div>
                                    <span className="font-black text-xs uppercase tracking-widest">Invite Member</span>
                                </button>
                            </div>
                        )}

                        {activeRoomTab === 'resources' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeRoom.resources.map(res => (
                                    <Card key={res.id} className="bg-slate-900/40 border-slate-800 p-5 flex items-center justify-between hover:border-indigo-500/30 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-indigo-400 transition-colors">
                                                <LinkIcon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-200 group-hover:text-white">{res.title}</h4>
                                                <p className="text-[10px] uppercase font-black text-slate-600 tracking-[0.2em]">{res.type}</p>
                                            </div>
                                        </div>
                                        <Button variant="ghost" className="h-9 w-9 p-0 hover:bg-slate-800 text-slate-400 hover:text-white">
                                            <ArrowLeft className="h-5 w-5 rotate-180" />
                                        </Button>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="w-full lg:w-80 space-y-6">
                        <Card className="bg-slate-900/60 border-slate-800 p-6 space-y-6">
                            <div className="space-y-2">
                                <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Hackathon Progress</h4>
                                <div className="flex items-center justify-between text-xs font-bold">
                                    <span className="text-slate-400">Project Milestone</span>
                                    <span className="text-white">45%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 w-[45%]" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Active Mentorship</h4>
                                <div className="bg-indigo-600/10 rounded-2xl p-4 border border-indigo-500/20 text-center space-y-3">
                                    <p className="text-[11px] font-bold text-slate-400 px-2 line-clamp-2">No mentor assigned to this project yet.</p>
                                    <Button size="sm" className="w-full bg-indigo-600 text-[11px] h-9 rounded-xl font-black">Find Mentor</Button>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-800 space-y-4">
                                <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Quick Links</h4>
                                <div className="space-y-2">
                                    <Button variant="ghost" className="w-full justify-start text-[11px] font-bold text-slate-400 hover:text-white hover:bg-slate-800 h-9">Hackathon Rules</Button>
                                    <Button variant="ghost" className="w-full justify-start text-[11px] font-bold text-slate-400 hover:text-white hover:bg-slate-800 h-9">Project Submission</Button>
                                    <Button variant="ghost" className="w-full justify-start text-[11px] font-bold text-slate-400 hover:text-white hover:bg-slate-800 h-9">Team Settings</Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="relative min-h-screen pb-20">
            <GradientBackground />
            <div className="relative z-10 px-4 md:px-8 max-w-[1400px] mx-auto pt-6">
                {!selectedRoomId && renderHeader()}

                {selectedRoomId ? renderRoom() : (
                    <>
                        {currentView === 'hackathons' && renderHackathons()}
                        {currentView === 'formation' && renderFormation()}
                        {currentView === 'mentors' && renderMentors()}
                        {currentView === 'doubts' && (
                            <div className="py-20 text-center space-y-6 animate-fade-in-up">
                                <HelpCircle className="h-16 w-16 text-slate-800 mx-auto" />
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">Community Doubt Support</h3>
                                    <p className="text-slate-400 font-medium max-w-sm mx-auto">Access 24/7 technical support from developers worldwide.</p>
                                </div>
                                <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 font-black px-10 h-14 rounded-2xl shadow-xl shadow-indigo-600/20">
                                    Open Dashboard
                                </Button>
                            </div>
                        )}

                        {/* Quick Access to Team Rooms */}
                        {!selectedRoomId && mockTeamRooms && (
                            <div className="mt-20 space-y-6">
                                <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Your Active Teams</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {Object.values(mockTeamRooms).map(room => (
                                        <Card
                                            key={room.id}
                                            className="group cursor-pointer bg-slate-900 shadow-xl border-slate-800/80 p-6 flex items-center justify-between hover:border-indigo-500/50 transition-all duration-300"
                                            onClick={() => {
                                                setSelectedRoomId(room.id);
                                                setCurrentView('room');
                                            }}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="h-14 w-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                                                    <Terminal className="h-7 w-7" />
                                                </div>
                                                <div>
                                                    <h4 className="text-lg font-black text-white uppercase tracking-tight">{room.teamName}</h4>
                                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{room.members.length} Members</p>
                                                </div>
                                            </div>
                                            <div className="h-10 w-10 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all text-slate-600">
                                                <ChevronRight className="h-5 w-5" />
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};
