import React from 'react';
import type { Status } from '../types';

interface FilterBarProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    filterSkill: string;
    setFilterSkill: (skill: string) => void;
    filterStatus: string;
    setFilterStatus: (status: Status | 'all') => void;
    allSkills: string[];
    resultsCount: number;
}

const FilterBar: React.FC<FilterBarProps> = ({
    searchTerm, setSearchTerm,
    filterSkill, setFilterSkill,
    filterStatus, setFilterStatus,
    allSkills, resultsCount
}) => {
    return (
        <div className="bg-stone-900 p-4 rounded-lg shadow-lg my-6 border border-stone-800">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
                <input
                    id="search-input"
                    type="text"
                    placeholder="Search for an item..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="col-span-1 md:col-span-2 p-3 bg-stone-800 border border-stone-700 rounded-lg text-stone-200 focus:ring-2 focus:ring-teal-400 focus:outline-none transition"
                />

                <select
                    id="filter-skill"
                    value={filterSkill}
                    onChange={(e) => setFilterSkill(e.target.value)}
                    className="p-3 bg-stone-800 border border-stone-700 rounded-lg text-stone-200 focus:ring-2 focus:ring-teal-400 focus:outline-none transition"
                >
                    <option value="all">All Skills</option>
                    {allSkills.map(skill => (
                        <option key={skill} value={skill}>{skill}</option>
                    ))}
                </select>

                <select
                    id="filter-status"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as Status | 'all')}
                    className="p-3 bg-stone-800 border border-stone-700 rounded-lg text-stone-200 focus:ring-2 focus:ring-teal-400 focus:outline-none transition"
                >
                    <option value="all">All Statuses</option>
                    <option value="not-started">Not Started</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
            <div className="mt-4 text-left">
                <p className="text-sm text-stone-400">
                    <span className="font-bold text-teal-400">{resultsCount}</span> {resultsCount === 1 ? 'item' : 'items'} found
                </p>
            </div>
        </div>
    );
};

export default FilterBar;