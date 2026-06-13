
import React from 'react';

interface InitialStateProps {
    popularSearches: string[];
    onTagClick: (query: string) => void;
}

export const InitialState: React.FC<InitialStateProps> = ({ popularSearches, onTagClick }) => {
    return (
        <div className="max-w-3xl mx-auto mt-8 p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md">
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
