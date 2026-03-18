
import React from 'react';
import type { PiscineItem, Status } from '../types';
import ExerciseCard from './ExerciseCard';

interface CardGridProps {
    items: PiscineItem[];
    statuses: Record<string, Status>;
    onCardClick: (item: PiscineItem) => void;
}

const CardGrid: React.FC<CardGridProps> = ({ items, statuses, onCardClick }) => {
    if (items.length === 0) {
        return (
            <div className="text-center py-16">
                <svg className="mx-auto h-12 w-12 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-white">No results found</h3>
                <p className="mt-1 text-sm text-stone-400">Try adjusting your search filters.</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
                <ExerciseCard 
                    key={item.id} 
                    item={item} 
                    status={statuses[item.id] || 'not-started'} 
                    onClick={() => onCardClick(item)} 
                />
            ))}
        </div>
    );
};

export default CardGrid;
