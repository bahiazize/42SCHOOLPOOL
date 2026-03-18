import React, { useState, useEffect } from 'react';
import type { PiscineItem, Status } from '../types';
import CodeBlock from './CodeBlock';

interface DetailModalProps {
    item: PiscineItem;
    status: Status;
    onClose: () => void;
    onUpdateStatus: (itemId: string, newStatus: Status) => void;
}

const DetailTabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => {
    return (
        <button
            onClick={onClick}
            className={`py-2 px-4 font-medium rounded-t-lg transition-colors duration-200 ${
                active ? 'bg-stone-700 text-white' : 'bg-stone-800 text-stone-400 hover:bg-stone-700/50'
            }`}
        >
            {children}
        </button>
    );
};

const DetailModal: React.FC<DetailModalProps> = ({ item, status, onClose, onUpdateStatus }) => {
    const [activeTab, setActiveTab] = useState<'instructions' | 'solution'>('instructions');
    
    useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, [onClose]);


    return (
        <div
            className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-stone-900 rounded-lg shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden border border-stone-700"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex justify-between items-center p-4 border-b border-stone-700 flex-shrink-0">
                    <h2 className="text-2xl font-bold text-white">{item.title}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full text-stone-400 hover:bg-stone-700 hover:text-white transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </header>

                <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
                    {/* Main Content */}
                    <main className="flex-grow lg:w-2/3 p-6 overflow-y-auto">
                        <div className="flex space-x-1 mb-4 border-b border-stone-700">
                            <DetailTabButton active={activeTab === 'instructions'} onClick={() => setActiveTab('instructions')}>
                                Instructions (Readme)
                            </DetailTabButton>
                            {item.solution && (
                                <DetailTabButton active={activeTab === 'solution'} onClick={() => setActiveTab('solution')}>
                                    Solution
                                </DetailTabButton>
                            )}
                        </div>
                        
                        <div className={activeTab === 'instructions' ? 'block' : 'hidden'}>
                            <div className="prose prose-invert prose-stone max-w-none p-4 bg-stone-800/50 rounded-md text-stone-300" style={{direction: 'ltr'}}>
                                <pre className="whitespace-pre-wrap font-mono text-sm">{item.readme}</pre>
                            </div>
                        </div>
                        <div className={activeTab === 'solution' ? 'block' : 'hidden'}>
                            {item.solution && <CodeBlock code={item.solution} />}
                        </div>
                    </main>

                    {/* Sidebar */}
                    <aside className="w-full lg:w-1/3 bg-stone-900/50 border-t lg:border-t-0 lg:border-l border-stone-700 p-6 space-y-6 overflow-y-auto flex-shrink-0">
                        <div className="p-4 bg-stone-800 rounded-lg">
                            <h4 className="text-lg font-semibold text-teal-400 mb-4">Status</h4>
                            <div className="flex flex-col space-y-2">
                                {(['not-started', 'in-progress', 'completed'] as Status[]).map(s => (
                                    <button
                                        key={s}
                                        onClick={() => onUpdateStatus(item.id, s)}
                                        className={`font-bold py-2 px-4 rounded-lg transition-colors text-white ${
                                            s === 'not-started' ? 'bg-stone-600 hover:bg-stone-500' :
                                            s === 'in-progress' ? 'bg-amber-600 hover:bg-amber-500' :
                                            'bg-emerald-600 hover:bg-emerald-500'
                                        } ${status === s ? 'ring-2 ring-offset-2 ring-offset-stone-800 ring-white' : ''}`}
                                    >
                                        {s === 'not-started' ? 'Not Started' : s === 'in-progress' ? 'In Progress' : 'Completed'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 bg-stone-800 rounded-lg">
                            <h4 className="text-lg font-semibold text-teal-400 mb-2">Skills</h4>
                            <div className="flex flex-wrap gap-2">
                                {item.skills?.length > 0 ? item.skills.map(skill => (
                                    <span key={skill} className="bg-stone-700 text-cyan-300 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>
                                )) : <span className="text-stone-400">N/A</span>}
                            </div>
                        </div>
                        
                        <div className="p-4 bg-stone-800 rounded-lg">
                            <h4 className="text-lg font-semibold text-teal-400 mb-2">Outcome</h4>
                            <p className="text-stone-300 text-sm">{item.outcome || 'N/A'}</p>
                        </div>
                        
                        <div className="p-4 bg-stone-800 rounded-lg">
                            <h4 className="text-lg font-semibold text-teal-400 mb-2">Resources</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm">
                                {item.resources?.length > 0 ? item.resources.map(res => (
                                    <li key={res.name}><a href={res.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">{res.name}</a></li>
                                )) : <li className="text-stone-400 list-none">No specific resources</li>}
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default DetailModal;