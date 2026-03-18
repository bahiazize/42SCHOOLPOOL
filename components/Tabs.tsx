import React from 'react';
import type { ItemCategory } from '../types';

interface TabButtonProps {
    id: ItemCategory;
    label: string;
    isActive: boolean;
    onClick: (id: ItemCategory) => void;
    icon: React.ReactElement;
}

const TabButton: React.FC<TabButtonProps> = ({ id, label, isActive, onClick, icon }) => {
    const activeClasses = 'text-teal-400 border-teal-400';
    const inactiveClasses = 'text-stone-400 border-transparent hover:text-white hover:border-stone-500';

    return (
        <button
            onClick={() => onClick(id)}
            className={`group flex items-center space-x-2 py-4 px-3 text-base font-medium border-b-2 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );
};

interface TabsProps {
    currentTab: ItemCategory;
    setCurrentTab: (tab: ItemCategory) => void;
}

const Tabs: React.FC<TabsProps> = ({ currentTab, setCurrentTab }) => {
    const tabs: { id: ItemCategory; label: string; icon: React.ReactElement }[] = [
        {
            id: 'lessons',
            label: 'C Lessons',
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 011.056 0l4-1.818a1 1 0 000-1.84l-4-1.818zM2 9.051l7.056 3.182a1 1 0 00.888 0L17 9.051a1 1 0 000-1.84l-7-3a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84zM18 11.232l-7.444 3.382a1 1 0 01-.888 0L2 11.232a1 1 0 00-.944 1.295l7 5a1 1 0 00.944 0l7-5a1 1 0 00-.944-1.295z" /></svg>
        },
        {
            id: 'exercises',
            label: 'Exercises',
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
        },
        {
            id: 'exams',
            label: 'Exams',
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
        },
        {
            id: 'rush',
            label: 'Rush Projects',
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0118 15v3h-2zM4.75 12.094A5.973 5.973 0 004 15v3H2v-3a3.005 3.005 0 011.25-2.906z" /></svg>
        },
        {
            id: 'resources',
            label: 'Resources',
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 005.5 16c1.255 0 2.443-.29 3.5-.804V4.804zM14.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 0014.5 16c1.255 0 2.443-.29 3.5-.804v-10A7.968 7.968 0 0014.5 4z" /></svg>
        }
    ];

    return (
        <nav className="bg-stone-900/50 backdrop-blur-sm shadow-md -mt-px sticky top-[88px] z-40 border-b border-stone-800">
            <div className="max-w-7xl mx-auto flex px-4 space-x-6 overflow-x-auto">
                {tabs.map(tab => (
                    <TabButton 
                        key={tab.id} 
                        id={tab.id}
                        label={tab.label}
                        isActive={currentTab === tab.id}
                        onClick={setCurrentTab}
                        icon={tab.icon}
                    />
                ))}
            </div>
        </nav>
    );
};

export default Tabs;
