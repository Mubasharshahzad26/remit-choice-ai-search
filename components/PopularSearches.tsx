import React from 'react';
import { LightbulbIcon } from './Icons';

interface PopularSearchesProps {
    popularSearches: string[];
    onTagClick: (query: string) => void;
    tip: string;
}

export const PopularSearches: React.FC<PopularSearchesProps> = ({ popularSearches, onTagClick, tip }) => {
    return (
        <div className="max-w-3xl mx-auto mt-8 p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md">
            {tip && (
                <div className="mb-6 p-4 bg-accent/10 dark:bg-accent/20 rounded-lg flex items-start gap-4">
                    <LightbulbIcon className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                        <h4 className="font-bold text-accent">Pro Tip</h4>
                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">{tip}</p>
                    </div>
                </div>
            )}
            
            <h3 className="text-lg font-semibold mb-3 text-light-text-secondary dark:text-dark-text-secondary">Popular Searches</h3>
            <div className="flex flex-wrap gap-2">
                {popularSearches.slice(0, 15).map(search => (
                    <button
                        key={search}
                        onClick={() => onTagClick(search)}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-sm rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors"
                    >
                        {search}
                    </button>
                ))}
            </div>
        </div>
    );
};
