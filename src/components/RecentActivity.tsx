import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './Card';
import { Button } from './Button';
import { CheckCircle2, Trophy, Users, BookOpen } from 'lucide-react';

interface ActivityItem {
    id: string;
    type: 'quiz' | 'problem' | 'group' | 'course';
    title: string;
    time: string;
}

const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
        case 'quiz': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
        case 'problem': return <Trophy className="h-5 w-5 text-yellow-500" />;
        case 'group': return <Users className="h-5 w-5 text-blue-500" />;
        case 'course': return <BookOpen className="h-5 w-5 text-purple-500" />;
        default: return <CheckCircle2 className="h-5 w-5 text-gray-500" />;
    }
};

export const RecentActivity: React.FC = () => {
    const activities: ActivityItem[] = [
        { id: '1', type: 'problem', title: 'Solved "Two Sum" challenge', time: '2 hours ago' },
        { id: '2', type: 'course', title: 'Completed "React Hooks" module', time: '5 hours ago' },
        { id: '3', type: 'group', title: 'Joined "Frontend Masters" group', time: '1 day ago' },
        { id: '4', type: 'quiz', title: 'Scored 90% in JS Basics', time: '2 days ago' },
    ];

    return (
        <Card className="border-slate-700 bg-slate-800/50 backdrop-blur-xl h-full shadow-xl">
            <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold text-white tracking-tight">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-0">
                    {activities.map((activity, index) => (
                        <div key={activity.id} className="relative flex group">
                            {/* Timeline line */}
                            {index < activities.length - 1 && (
                                <div className="absolute left-[19px] top-10 bottom-0 w-[2px] bg-slate-700 group-hover:bg-indigo-500/30 transition-colors" />
                            )}

                            <div className="flex flex-col items-center mr-4 relative z-10">
                                <div className="p-2.5 bg-slate-800 rounded-xl shadow-sm border border-slate-700 group-hover:border-indigo-500/50 transition-all duration-300 group-hover:shadow-glow">
                                    {getActivityIcon(activity.type)}
                                </div>
                            </div>
                            <div className="pt-1.5 pb-8">
                                <p className="text-sm font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors duration-300">{activity.title}</p>
                                <p className="text-xs font-medium text-slate-500 mt-1 flex items-center">
                                    <span className="w-1 h-1 rounded-full bg-slate-600 mr-2" />
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <Button variant="ghost" className="w-full mt-2 text-indigo-400 hover:bg-indigo-400/10 font-semibold text-sm">
                    View Full History
                </Button>
            </CardContent>
        </Card>
    );
};
