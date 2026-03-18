import React, { useState, useCallback } from 'react';

const highlightSyntax = (code: string) => {
    // First, escape basic HTML entities to prevent code from breaking the HTML structure.
    const escapedCode = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Define token patterns. The order is important as the first match wins.
    // More specific patterns (like comments, strings) should come before general ones (like keywords).
    const patterns = {
        comment: /(\/\*[\s\S]*?\*\/|\/\/[^\n\r]*|#[^\n\r]*)/,
        string: /("[^"]*"|'[^']*')/,
        preprocessor: /^(#include\s*[<"][^>"]+[>"]|#define\s*.*)/m,
        functionCall: /(\b[a-zA-Z_]\w*)\s*(?=\()/,
        variable: /(\$[A-Z_][A-Z_0-9]*|\$\d|\$@|\$#|\$\*)/,
        keyword: /\b(void|int|char|return|while|if|else|struct|typedef|unsigned|long|const|static|size_t|ifconfig|grep|awk|cat|tr|sed|find|echo|groups|cut|rev|sort|mkdir|chmod|ln|touch|truncate|git|ar|rm|gcc|make)\b/,
        number: /\b([0-9]+|42)\b/,
        operator: /([|&;=<>!+\-*/%]+)/,
    };

    // Combine all regexes into a single regex using named capture groups.
    // The 'g' flag ensures all occurrences are matched, not just the first.
    const combinedRegex = new RegExp(
        Object.entries(patterns)
            .map(([key, value]) => `(?<${key}>${value.source})`)
            .join('|'),
        'g'
    );

    // Use .replace() with a callback function. The callback receives details about the match,
    // including the crucial named capture groups object.
    return escapedCode.replace(combinedRegex, (...args) => {
        // Fix: Add type assertion to `groups` to prevent `match` from being inferred as `unknown`.
        const groups = args[args.length - 1] as Record<string, string | undefined>; // The last argument is the named groups object.
        
        // Find which named group was captured and apply the corresponding style.
        for (const [tokenType, match] of Object.entries(groups)) {
            if (match !== undefined) {
                switch (tokenType) {
                    case 'comment':
                        return `<span class="text-stone-500">${match}</span>`;
                    case 'string':
                        return `<span class="text-sky-300">${match}</span>`;
                    case 'preprocessor':
                        return `<span class="text-pink-400">${match}</span>`;
                    case 'functionCall':
                        return `<span class="text-violet-400">${match}</span>`;
                    case 'variable':
                        return `<span class="text-amber-300">${match}</span>`;
                    case 'keyword':
                        return `<span class="text-pink-400">${match}</span>`;
                    case 'number':
                        return `<span class="text-sky-300">${match}</span>`;
                    case 'operator':
                        return `<span class="text-pink-400">${match}</span>`;
                    default:
                        return match; // Should not be reached if a group is defined and matches
                }
            }
        }
        return args[0]; // Fallback if no named group is found (should not happen with this regex)
    });
};


interface CodeBlockProps {
    code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(() => {
        navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    }, [code]);

    const highlightedCode = highlightSyntax(code);

    return (
        <div className="relative bg-stone-900 rounded-lg overflow-hidden border border-stone-700">
            <button
                onClick={handleCopy}
                className="absolute top-3 right-3 bg-stone-700 hover:bg-stone-600 text-white text-xs font-bold py-1 px-3 rounded-md z-10 transition-colors"
            >
                {copied ? 'Copied!' : 'Copy'}
            </button>
            <pre className="text-left ltr p-4 text-sm text-stone-200 overflow-auto" style={{ direction: 'ltr' }}>
                <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
            </pre>
        </div>
    );
};

export default CodeBlock;