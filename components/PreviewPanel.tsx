import React, { useState } from 'react';

export const PreviewPanel = ({ markdown }) => {
    const [copyButtonText, setCopyButtonText] = useState('Copy Markdown');

    const handleCopy = () => {
        navigator.clipboard.writeText(markdown);
        setCopyButtonText('Copied!');
        setTimeout(() => setCopyButtonText('Copy Markdown'), 2000);
    };

    return (
        <div className="p-4 rounded-lg bg-gray-900 border border-slate-700 h-full max-h-[calc(100vh-150px)] flex flex-col">
            <div className="flex-shrink-0 flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-slate-300">README.md Preview</h3>
                <button 
                    onClick={handleCopy}
                    className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-slate-600 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-gray-900"
                >
                    {copyButtonText}
                </button>
            </div>
            <div className="flex-grow bg-slate-800 rounded-md p-4 overflow-auto">
                <pre className="text-sm whitespace-pre-wrap font-mono text-slate-300">
                    {markdown}
                </pre>
            </div>
        </div>
    );
};