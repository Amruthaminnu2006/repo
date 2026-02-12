import React from 'react';
import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    ZAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Line,
    ComposedChart,
    Cell
} from 'recharts';

interface AlgorithmVisualizerProps {
    topicId: string;
    data: any[];
    predictionData?: any[];
    isTraining: boolean;
}

const getVizType = (topicId: string) => {
    const mapping: Record<string, string> = {
        'ml-basics': 'linear-regression',
        'supervised-learning': 'linear-regression',
        'linear-regression': 'linear-regression',
        'logistic-regression': 'linear-regression',
        'decision-trees': 'linear-regression',
        'unsupervised-learning': 'k-means',
        'k-means': 'k-means',
        'neural-networks': 'neural-networks',
        'cnn-basics': 'neural-networks',
        'nlp-intro': 'neural-networks'
    };
    return mapping[topicId] || topicId;
};

export const AlgorithmVisualizer: React.FC<AlgorithmVisualizerProps> = ({ topicId, data, predictionData, isTraining }) => {
    const vizType = getVizType(topicId);

    const renderVisual = () => {
        switch (vizType) {
            case 'linear-regression':
                return (
                    <ResponsiveContainer width="100%" height={300}>
                        <ComposedChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis type="number" dataKey="x" name="Feature" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis type="number" dataKey="y" name="Target" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                itemStyle={{ color: '#818cf8', fontSize: '10px' }}
                            />
                            <Scatter name="Data Points" data={data} fill="#818cf8" opacity={0.6} />
                            {predictionData && (
                                <Line
                                    type="monotone"
                                    dataKey="y"
                                    data={predictionData}
                                    stroke="#ec4899"
                                    strokeWidth={3}
                                    dot={false}
                                    activeDot={false}
                                    animationDuration={isTraining ? 0 : 500}
                                />
                            )}
                        </ComposedChart>
                    </ResponsiveContainer>
                );

            case 'k-means':
                const clusters = predictionData || [];
                return (
                    <ResponsiveContainer width="100%" height={300}>
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis type="number" dataKey="x" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis type="number" dataKey="y" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                itemStyle={{ fontSize: '10px' }}
                            />
                            <Scatter name="Clusters" data={data} fill="#8884d8">
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.clusterColor || '#818cf8'} />
                                ))}
                            </Scatter>
                            {predictionData && predictionData.map((centroid, idx) => (
                                <Scatter
                                    key={`centroid-${idx}`}
                                    name="Centroid"
                                    data={[centroid]}
                                    fill="#ffffff"
                                    shape="cross"
                                />
                            ))}
                        </ScatterChart>
                    </ResponsiveContainer>
                );

            case 'neural-networks':
                return (
                    <div className="flex items-center justify-center gap-12 p-8">
                        {[5, 4, 1].map((nodes, i) => (
                            <div key={i} className="flex flex-col gap-4 relative">
                                {[...Array(nodes)].map((_, j) => (
                                    <div
                                        key={j}
                                        className={cn(
                                            "h-5 w-5 rounded-full border-2 transition-all duration-300 relative z-10",
                                            isTraining
                                                ? "bg-indigo-500 border-indigo-400 animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                                                : "bg-slate-800 border-slate-700"
                                        )}
                                    />
                                ))}
                                {i < 2 && (
                                    <div className="absolute left-full top-0 h-full w-12 flex items-center justify-center -z-0">
                                        <div className="w-full h-[1px] bg-gradient-to-r from-indigo-500/20 to-transparent" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                );

            default:
                return (
                    <div className="h-full flex items-center justify-center text-slate-500 text-xs font-bold uppercase tracking-widest">
                        Visualizing {topicId}...
                    </div>
                );
        }
    };

    return (
        <div className="relative w-full h-[350px] bg-slate-900/60 border border-white/5 rounded-3xl backdrop-blur-xl p-4 flex flex-col items-center justify-center overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {isTraining && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/40 backdrop-blur-sm">
                    <div className="h-10 w-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4" />
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 animate-pulse">Training Model...</p>
                </div>
            )}

            {renderVisual()}
        </div>
    );
};
