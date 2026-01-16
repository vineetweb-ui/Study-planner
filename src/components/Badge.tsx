import React from 'react';
import type { Priority } from '../models';

interface BadgeProps {
    children: React.ReactNode;
    variant?: Priority | 'default';
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className = '' }) => {
    const getVariantStyles = (v: Priority | 'default') => {
        switch (v) {
            case 'High':
                return 'bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]';
            case 'Medium':
                return 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]';
            case 'Low':
                return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]';
            default:
                return 'bg-slate-800 text-slate-400 border-slate-700';
        }
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getVariantStyles(variant)} ${className}`}>
            {children}
        </span>
    );
};
