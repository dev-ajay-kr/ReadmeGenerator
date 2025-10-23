import React from 'react';

export const Header = () => {
    return (
        <header className="bg-slate-900/70 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700">
            <div className="container mx-auto px-4 py-4">
                <h1 className="text-2xl font-bold text-cyan-400">
                    AI GitHub Profile README Generator
                </h1>
                <p className="text-slate-400">
                    Craft the perfect GitHub profile that stands out.
                </p>
            </div>
        </header>
    );
};