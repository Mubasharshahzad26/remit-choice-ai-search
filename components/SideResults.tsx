
import React from 'react';
import type { SiteIndexItem } from '../types';
import { SideResultItem } from './SideResultItem';

interface SideResultsProps {
    results: SiteIndexItem[];
}

export const SideResults: React.FC<SideResultsProps> = ({ results }) => {
    if (!results || results.length === 0) {
        return null;
    }

    return (
        <div className="bg-light-card dark:bg-dark-card rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="p-4">
                {results.map((result, index) => (
                    <SideResultItem 
                        key={`${result.url}-${index}`} 
                        result={result} 
                        isLast={index === results.length - 1} 
                    />
                ))}
            </div>
        </div>
    );
};
