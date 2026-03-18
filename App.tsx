import React, { useState, useMemo, useCallback } from 'react';
import { allData } from './constants';
import type { PiscineItem, Status, ItemCategory } from './types';
import Header from './components/Header';
import Tabs from './components/Tabs';
import FilterBar from './components/FilterBar';
import CardGrid from './components/CardGrid';
import ResourcesView from './components/ResourcesView';
import DetailModal from './components/DetailModal';
import Footer from './components/Footer';
import useLocalStorage from './hooks/useLocalStorage';

const App: React.FC = () => {
    const [currentTab, setCurrentTab] = useState<ItemCategory>('lessons');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSkill, setFilterSkill] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [selectedItem, setSelectedItem] = useState<PiscineItem | null>(null);
    const [statuses, setStatuses] = useLocalStorage<Record<string, Status>>('piscine-statuses', {});

    const allSkills = useMemo(() => {
        const skillsSet = new Set<string>();
        Object.values(allData).flat().forEach(item => {
            if ('skills' in item) {
                item.skills?.forEach(skill => skillsSet.add(skill));
            }
        });
        return Array.from(skillsSet).sort();
    }, []);

    const filteredData = useMemo(() => {
        if (currentTab === 'resources') return [];
        
        const data = allData[currentTab as Exclude<ItemCategory, 'resources'>] as PiscineItem[];

        return data.filter(item => {
            const status = statuses[item.id] || 'not-started';
            const searchMatch = !searchTerm ||
                item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (item.day || item.level || '').toLowerCase().includes(searchTerm.toLowerCase());
            const skillMatch = filterSkill === 'all' || item.skills.includes(filterSkill);
            const statusMatch = filterStatus === 'all' || status === filterStatus;
            return searchMatch && skillMatch && statusMatch;
        });
    }, [currentTab, searchTerm, filterSkill, filterStatus, statuses]);

    const progressData = useMemo(() => {
        const calculateProgress = (items: PiscineItem[]) => {
            if (!items || items.length === 0) return { percent: 0, completed: 0, total: 0 };
            const completed = items.filter(item => statuses[item.id] === 'completed').length;
            const total = items.length;
            const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
            return { percent, completed, total };
        };

        const cItems = allData.exercises.filter(ex => /^C\d{2}$/.test(ex.day || ''));
        const shellItems = allData.exercises.filter(ex => /^Shell\d{2}$/.test(ex.day || ''));

        return {
            c: calculateProgress(cItems),
            shell: calculateProgress(shellItems)
        };
    }, [statuses]);

    const handleUpdateStatus = useCallback((itemId: string, newStatus: Status) => {
        setStatuses(prev => ({
            ...prev,
            [itemId]: newStatus,
        }));
        setSelectedItem(null);
    }, [setStatuses]);

    return (
        <div className="min-h-screen bg-stone-950 flex flex-col">
            <Header progress={progressData} />
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                <Tabs currentTab={currentTab} setCurrentTab={setCurrentTab} />
                
                {currentTab !== 'resources' && (
                    <FilterBar
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        filterSkill={filterSkill}
                        setFilterSkill={setFilterSkill}
                        filterStatus={filterStatus}
                        setFilterStatus={setFilterStatus}
                        allSkills={allSkills}
                        resultsCount={filteredData.length}
                    />
                )}

                <div className="mt-6">
                    {currentTab === 'resources' ? (
                        <ResourcesView />
                    ) : (
                        <CardGrid 
                            items={filteredData} 
                            statuses={statuses} 
                            onCardClick={setSelectedItem} 
                        />
                    )}
                </div>
            </main>

            {selectedItem && (
                <DetailModal 
                    item={selectedItem}
                    status={statuses[selectedItem.id] || 'not-started'}
                    onClose={() => setSelectedItem(null)}
                    onUpdateStatus={handleUpdateStatus}
                />
            )}
            <Footer />
        </div>
    );
};

export default App;
