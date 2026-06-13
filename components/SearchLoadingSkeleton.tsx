
import React from 'react';
import { SparkleIcon } from './Icons';

const AiSummarySkeleton: React.FC = () => (
    <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
            <SparkleIcon className="w-7 h-7 text-primary" />
            <h2 className="text-2xl font-bold text-light-text dark:text-dark-text">AI Overview</h2>
        </div>
        <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
        </div>
    </div>
);

export const SearchLoadingSkeleton: React.FC = () => {
    return (
        <div>
            <AiSummarySkeleton />
        </div>
    );
};
