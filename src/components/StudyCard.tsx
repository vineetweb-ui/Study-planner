import React from 'react';
import type { StudyPlan } from '../models';
import { Badge } from './Badge';

interface StudyCardProps {
    plan: StudyPlan;
    onUpdateProgress: (id: number, newProgress: number) => void;
    onDelete: (id: number) => void;
}

export const StudyCard: React.FC<StudyCardProps> = ({ plan, onUpdateProgress, onDelete }) => {

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const width = rect.width;
        const percentage = Math.round((x / width) * 100);
        const newProgress = Math.max(0, Math.min(100, percentage));
        onUpdateProgress(plan.id, newProgress);
    };

    return (
        <div className="group relative bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
            {/* Decorative gradient blob - Updated for dark theme */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

            {/* Delete Button - Updated colors */}
            <button
                onClick={(e) => { e.stopPropagation(); onDelete(plan.id); }}
                className="absolute top-4 right-4 p-1.5 rounded-full text-slate-500 hover:bg-slate-800 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200 z-20"
                title="Delete Plan"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4 pr-8">
                    <Badge variant={plan.priority}>{plan.priority}</Badge>
                    <span className="text-xs font-medium text-slate-400 bg-slate-800/80 px-2 py-1 rounded-md border border-slate-700">
                        {plan.duration}
                    </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100 mb-1 group-hover:text-indigo-400 transition-colors">
                    {plan.title}
                </h3>
                <p className="text-sm text-slate-400 mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                    {plan.subject}
                </p>

                <div className="space-y-2 group/progress cursor-pointer" onClick={handleProgressClick}>
                    <div className="flex justify-between text-xs font-medium text-slate-400 select-none">
                        <span>Progress</span>
                        <span className="group-hover/progress:text-indigo-400 transition-colors">{plan.progress}%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden relative border border-slate-700/50">
                        {/* Hover guide */}
                        <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover/progress:opacity-100 transition-opacity" />

                        <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-300 ease-out group-hover:brightness-125 shadow-[0_0_15px_rgba(99,102,241,0.5)] relative"
                            style={{ width: `${plan.progress}%` }}
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover/progress:opacity-100 shadow-md" />
                        </div>
                    </div>
                    <p className="text-[10px] text-slate-500 text-right opacity-0 group-hover/progress:opacity-100 transition-opacity h-0">Click to update</p>
                </div>
            </div>
        </div>
    );
};
