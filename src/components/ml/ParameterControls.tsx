import React from 'react';
import { Settings2 } from 'lucide-react';

interface ParameterControlsProps {
    params: any;
    onParamChange: (key: string, value: number) => void;
    topicId: string;
}

export const ParameterControls: React.FC<ParameterControlsProps> = ({ params, onParamChange, topicId }) => {
    const getVizType = (id: string) => {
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
    };

    const vizType = getVizType(topicId);

    // Define parameters based on vizType
    const getControls = () => {
        switch (vizType) {
            case 'linear-regression':
            case 'logistic-regression':
                return [
                    { key: 'learningRate', label: 'Learning Rate', min: 0.001, max: 0.5, step: 0.001 },
                    { key: 'epochs', label: 'Epochs', min: 10, max: 1000, step: 10 },
                    { key: 'batchSize', label: 'Batch Size', min: 1, max: 100, step: 1 }
                ];
            case 'k-means':
                return [
                    { key: 'clusters', label: 'Number of Clusters (K)', min: 2, max: 8, step: 1 },
                    { key: 'maxIterations', label: 'Max Iterations', min: 10, max: 100, step: 5 }
                ];
            case 'decision-trees':
                return [
                    { key: 'maxDepth', label: 'Max Depth', min: 1, max: 20, step: 1 },
                    { key: 'minSamplesSplit', label: 'Min Samples Split', min: 2, max: 50, step: 1 }
                ];
            default:
                return [
                    { key: 'datasetSize', label: 'Dataset Size', min: 50, max: 500, step: 10 }
                ];
        }
    };

    const controls = getControls();

    return (
        <div className="space-y-6 p-4 bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 mb-4">
                <Settings2 className="h-4 w-4 text-indigo-400" />
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-300">Lab Parameters</h3>
            </div>

            <div className="space-y-5">
                {controls.map((control) => (
                    <div key={control.key} className="space-y-3">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                                {control.label}
                            </label>
                            <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                                {params[control.key] || control.min}
                            </span>
                        </div>
                        <input
                            type="range"
                            min={control.min}
                            max={control.max}
                            step={control.step}
                            value={params[control.key] || control.min}
                            onChange={(e) => onParamChange(control.key, parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
