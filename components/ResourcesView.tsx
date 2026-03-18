import React from 'react';
import type { ResourceLink } from '../types';

const resources: ResourceLink[] = [
    { name: "Official `make` Manual", url: "https://www.gnu.org/software/make/manual/make.html" },
    { name: "man 2 write - Understanding the `write` function", url: "https://linux.die.net/man/2/write" },
    { name: "man 3 malloc - Understanding memory allocation", url: "https://linux.die.net/man/3/malloc" },
    { name: "Regular Expressions Info - Useful for Shell exercises", url: "https://www.regular-expressions.info/" },
    { name: "Fibonacci Sequence Explained", url: "https://www.mathsisfun.com/numbers/fibonacci-sequence.html" },
    { name: "GradeMe - Exam simulator for practice", url: "https://grademe.fr/" },
    { name: "42 CheatSheet by agavrel", url: "https://github.com/agavrel/42_CheatSheet" },
    { name: "Visualizing Git Concepts", url: "https://git-school.github.io/visualizing-git/" },
    { name: "Learn C Programming", url: "https://www.programiz.com/c-programming" },
    { name: "Shell Scripting Tutorial", url: "https://www.shellscript.sh/" },
];

const ResourceItem: React.FC<{ resource: ResourceLink }> = ({ resource }) => (
    <li className="bg-stone-900 p-4 rounded-lg border border-stone-800 hover:border-teal-500 transition-all duration-200">
        <a 
            href={resource.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex justify-between items-center group"
        >
            <span className="font-medium text-cyan-400 group-hover:text-cyan-300">{resource.name}</span>
            <svg className="w-5 h-5 text-stone-500 group-hover:text-cyan-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </a>
    </li>
);

const ResourcesView: React.FC = () => {
    return (
        <div className="bg-stone-900/50 p-6 rounded-lg shadow-lg border border-stone-800">
            <h2 className="text-3xl font-bold text-teal-400 mb-4">Helpful Resources</h2>
            <p className="mb-8 text-stone-300">
                Here is a collection of resources that will help you on your journey. They have been compiled from various READMEs and general experience to help you succeed.
            </p>
            <ul className="space-y-4">
                {resources.map(res => <ResourceItem key={res.name} resource={res} />)}
            </ul>
        </div>
    );
};

export default ResourcesView;