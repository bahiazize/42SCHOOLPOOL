import React from 'react';
import type { PiscineItem, Status } from '../types';

interface ExerciseCardProps {
    item: PiscineItem;
    status: Status;
    onClick: () => void;
}

const statusConfig = {
    'not-started': { text: 'Not Started', color: 'border-stone-600', dot: 'bg-stone-600' },
    'in-progress': { text: 'In Progress', color: 'border-amber-500', dot: 'bg-amber-500' },
    'completed': { text: 'Completed', color: 'border-emerald-500', dot: 'bg-emerald-500' },
};

const ExerciseCard: React.FC<ExerciseCardProps> = ({ item, status, onClick }) => {
    const config = statusConfig[status];
    
    const description = (item.readme || '...')
        .split('\n')
        .find(line => line.trim().length > 0 && !line.trim().startsWith('#') && !line.trim().startsWith('=')) 
        ?.replace(/[\*\-`_]/g, '')
        .trim()
        .substring(0, 100) + '...'
        || 'Click to see details...';

    return (
        <div 
            className={`bg-stone-900 rounded-lg shadow-xl p-5 flex flex-col justify-between border-l-4 ${config.color} transition-all duration-300 hover:shadow-cyan-400/10 hover:border-l-cyan-400 hover:-translate-y-1 cursor-pointer`}
            onClick={onClick}
        >
            <div>
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl text-white group-hover:text-teal-400">{item.title}</h3>
                    <span className="text-xs font-medium text-cyan-400 bg-stone-800 px-2.5 py-1 rounded-full whitespace-nowrap">{item.day || item.level}</span>
                </div>
                <p className="text-sm text-stone-400 mb-4 h-12">{description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {(item.skills || []).slice(0, 3).map(skill => (
                        <span key={skill} className="bg-stone-800 text-stone-300 text-xs font-medium px-2.5 py-0.5 rounded-full">{skill}</span>
                    ))}
                </div>
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-stone-800">
                 <span className="flex items-center text-sm font-medium text-stone-300 whitespace-nowrap">
                    <span className={`w-3 h-3 ${config.dot} rounded-full mr-2`}></span>
                    {config.text}
                </span>
                <button className="text-sm text-teal-400 font-semibold hover:text-teal-300 transition-colors">
                    View Details &rarr;
                </button>
            </div>
        </div>
    );
};

export default ExerciseCard;