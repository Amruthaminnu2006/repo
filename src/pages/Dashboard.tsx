import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { GradientBackground } from '../components/GradientBackground';
import { StatsCard } from '../components/StatsCard';
import { RecentActivity } from '../components/RecentActivity';
import {
    BookOpen,
    Code2,
    Trophy,
    Zap,
    ArrowRight,
    PlayCircle
} from 'lucide-react';

export const Dashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="relative min-h-full pb-10">
            <GradientBackground />

            <div className="relative z-10 pt-4 md:pt-6 px-4 md:px-8 space-y-8 max-w-[1400px] mx-auto animate-fade-in-up">
                {/* 1. Hero Welcome Section */}
                <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-slate-800 p-8 md:p-12 shadow-2xl group">
                    {/* Background Effects */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-blue-600/5 to-violet-600/10 pointer-events-none group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

                    <div className="relative flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white leading-[1.05]">
                                Welcome back, <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-blue-500 to-violet-500 drop-shadow-sm">
                                    {user?.name?.split(' ')[0] || 'Alex'}!
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-400 mt-6 leading-relaxed max-w-lg font-medium">
                                Your learning journey is accelerating. You've completed <span className="text-white font-bold underline decoration-indigo-500/50 underline-offset-4">85%</span> of your weekly goals.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-5 w-full lg:w-auto relative z-10">
                            <Button variant="gradient" className="gap-3 px-10 py-8 text-xl font-black rounded-2xl h-auto hover:scale-[1.05] transition-all duration-500 group">
                                <PlayCircle className="h-7 w-7 group-hover:rotate-12 transition-transform" />
                                Resume Learning
                            </Button>
                            <div className="flex gap-3">
                                <Button variant="outline" className="flex-1 sm:flex-none gap-2 px-7 py-8 border-slate-700 bg-slate-800/40 text-white rounded-2xl hover:bg-slate-800 hover:border-slate-600 transition-all h-auto font-bold">
                                    <Code2 className="h-6 w-6 text-indigo-400" />
                                    Practice
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Stats Overview Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatsCard
                        title="Active Courses"
                        value="4"
                        icon={BookOpen}
                        description="2 completing this week"
                    />
                    <StatsCard
                        title="Challenges"
                        value="128"
                        icon={Code2}
                        description="+12 this week"
                        trend="10.3%"
                        trendUp={true}
                    />
                    <StatsCard
                        title="Streak"
                        value="5 Days"
                        icon={Zap}
                        description="Keep it up!"
                        trend="On fire"
                        trendUp={true}
                    />
                    <StatsCard
                        title="Overall Score"
                        value="2,450"
                        icon={Trophy}
                        description="Top 5% overall"
                        trend="↑ 45"
                        trendUp={true}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* 3. Main Content Area */}
                    <div className="lg:col-span-8 space-y-10">
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-black tracking-tight text-white">Your Learning Paths</h2>
                                <Button variant="ghost" className="text-primary font-bold hover:bg-white/5">View All</Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Card className="group relative overflow-hidden p-1 border-none bg-gradient-to-br from-blue-500/20 to-transparent">
                                    <div className="bg-slate-800/80 backdrop-blur-xl p-6 rounded-[calc(1rem-1px)] h-full space-y-5">
                                        <div className="p-3.5 bg-blue-500/10 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                                            <BookOpen className="h-6 w-6 text-blue-400" />
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-xl font-bold text-white">Advanced React</h3>
                                            <p className="text-sm text-slate-400 font-medium leading-relaxed">Master modern patterns, performance, and state management.</p>
                                        </div>
                                        <Button variant="ghost" className="w-full justify-between font-bold text-blue-400 bg-blue-500/10 group-hover:bg-blue-600 group-hover:text-white transition-all rounded-xl py-6">
                                            Continue Module <ArrowRight className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </Card>

                                <Card className="group relative overflow-hidden p-1 border-none bg-gradient-to-br from-purple-500/20 to-transparent">
                                    <div className="bg-slate-800/80 backdrop-blur-xl p-6 rounded-[calc(1rem-1px)] h-full space-y-5">
                                        <div className="p-3.5 bg-purple-500/10 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                                            <Code2 className="h-6 w-6 text-purple-400" />
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-xl font-bold text-white">DSA Practice</h3>
                                            <p className="text-sm text-slate-400 font-medium leading-relaxed">Daily coding challenges to sharpen your problem solving.</p>
                                        </div>
                                        <Button variant="ghost" className="w-full justify-between font-bold text-purple-400 bg-purple-500/10 group-hover:bg-purple-600 group-hover:text-white transition-all rounded-xl py-6">
                                            Open Terminal <ArrowRight className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>

                    {/* 4. Recent Activity Panel */}
                    <div className="lg:col-span-4">
                        <RecentActivity />
                    </div>
                </div>
            </div>
        </div>
    );
};
