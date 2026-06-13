
import React from 'react';

interface FilterTabsProps {
    categories: string[];
    activeFilter: string;
    onFilterChange: (filter: string) => void;
}

export const FilterTabs: React.FC<FilterTabsProps> = ({ categories, activeFilter, onFilterChange }) => {
    return (
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
            <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => onFilterChange(category)}
                        className={`${
                            activeFilter === category
                                ? 'border-primary text-primary'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:border-gray-500'
                        } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
                    >
                        {category}
                    </button>
                ))}
            </nav>
        </div>
    );
};
