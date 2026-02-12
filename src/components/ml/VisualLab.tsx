import React, { useState, useEffect, useCallback } from 'react';
import { Play, RotateCcw, Upload, FileJson, Table, LineChart as ChartIcon } from 'lucide-react';
import { AlgorithmVisualizer } from './AlgorithmVisualizer';
import { ParameterControls } from './ParameterControls';
import { OutputPanel } from './OutputPanel';

interface VisualLabProps {
    topicId: string;
}

export const VisualLab: React.FC<VisualLabProps> = ({ topicId }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<any[]>([]);
    const [predictionData, setPredictionData] = useState<any[]>([]);
    const [metrics, setMetrics] = useState({});
    const [params, setParams] = useState<Record<string, number>>({
        learningRate: 0.01,
        epochs: 100,
        clusters: 3,
        datasetSize: 100
    });

    const getVizType = useCallback((id: string) => {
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
        return mapping[id] || id;
    }, []);

    // Generate synthetic data based on topic
    const generateData = useCallback(() => {
        const newData = [];
        const vizType = getVizType(topicId);

        switch (vizType) {
            case 'linear-regression':
                const m = 0.7;
                const b = 2;
                for (let i = 0; i < params.datasetSize; i++) {
                    const x = Math.random() * 10;
                    const y = m * x + b + (Math.random() - 0.5) * 2;
                    newData.push({ x, y });
                }
                break;
            case 'k-means':
                const centers = [
                    { cx: 2, cy: 2, color: '#818cf8' },
                    { cx: 7, cy: 7, color: '#ec4899' },
                    { cx: 2, cy: 8, color: '#10b981' }
                ];
                for (let i = 0; i < params.datasetSize; i++) {
                    const center = centers[Math.floor(Math.random() * Math.min(params.clusters, centers.length))];
                    const x = center.cx + (Math.random() - 0.5) * 3;
                    const y = center.cy + (Math.random() - 0.5) * 3;
                    newData.push({ x, y, clusterColor: '#334155' }); // Initial neutral color
                }
                break;
            default:
                for (let i = 0; i < 50; i++) {
                    newData.push({ x: i, y: Math.random() * 100 });
                }
        }
        setData(newData);
        setPredictionData([]);
    }, [topicId, params.datasetSize, params.clusters]);

    useEffect(() => {
        generateData();
    }, [generateData]);

    const runSimulation = async () => {
        setIsLoading(true);
        // Simulate training time
        await new Promise(resolve => setTimeout(resolve, 1500));

        const vizType = getVizType(topicId);

        switch (vizType) {
            case 'linear-regression':
                // Simple least squares for demo
                const xSum = data.reduce((acc, curr) => acc + curr.x, 0);
                const ySum = data.reduce((acc, curr) => acc + curr.y, 0);
                const xySum = data.reduce((acc, curr) => acc + curr.x * curr.y, 0);
                const xSqSum = data.reduce((acc, curr) => acc + curr.x * curr.x, 0);
                const n = data.length;

                const slope = (n * xySum - xSum * ySum) / (n * xSqSum - xSum * xSum);
                const intercept = (ySum - slope * xSum) / n;

                const lineData = [
                    { x: 0, y: intercept },
                    { x: 10, y: slope * 10 + intercept }
                ];
                setPredictionData(lineData);
                setMetrics({
                    accuracy: 0.92,
                    loss: 0.1245,
                    iterations: params.epochs
                });
                break;

            case 'k-means':
                // Randomly assign colors to simulate clustering result
                const colors = ['#818cf8', '#ec4899', '#10b981', '#f59e0b', '#6366f1'];
                const clusteredData = data.map(point => ({
                    ...point,
                    clusterColor: colors[Math.floor(Math.random() * params.clusters)]
                }));
                setData(clusteredData);
                setMetrics({
                    score: 42.5,
                    iterations: 12
                });
                break;
        }

        setIsLoading(false);
    };

    const handleParamChange = (key: string, value: number) => {
        setParams(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* Lab Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                        <ChartIcon className="h-5 w-5 text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="text-lg font-black text-white uppercase tracking-tight">Interactive Lab</h2>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest italic">{topicId.replace('-', ' ')} Simulation</p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={generateData}
                        className="h-10 px-4 bg-slate-900 border border-white/5 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-white hover:border-white/20 transition-all flex items-center gap-2"
                    >
                        <RotateCcw className="h-3.5 w-3.5" /> Reset
                    </button>
                    <button
                        onClick={runSimulation}
                        disabled={isLoading}
                        className="h-10 px-6 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl text-[10px] font-black uppercase text-white shadow-lg shadow-indigo-600/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:scale-100"
                    >
                        <Play className="h-3.5 w-3.5 fill-current" /> Run Model
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Visualizer Panel */}
                <div className="lg:col-span-3 space-y-6">
                    <AlgorithmVisualizer
                        topicId={topicId}
                        data={data}
                        predictionData={predictionData}
                        isTraining={isLoading}
                    />
                    <OutputPanel metrics={metrics} />
                </div>

                {/* Controls Panel */}
                <div className="space-y-6">
                    <ParameterControls
                        params={params}
                        onParamChange={handleParamChange}
                        topicId={topicId}
                    />

                    {/* Dataset Actions */}
                    <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Table className="h-4 w-4 text-emerald-400" />
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-300">Dataset</h3>
                        </div>
                        <button className="w-full py-3 bg-slate-800 border border-white/5 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2">
                            <Upload className="h-3.5 w-3.5" /> Upload CSV
                        </button>
                        <button className="w-full py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[10px] font-black uppercase text-emerald-400 hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-2">
                            <FileJson className="h-3.5 w-3.5" /> Export Results
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
