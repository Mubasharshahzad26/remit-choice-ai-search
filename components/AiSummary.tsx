
import React from 'react';
import { SparkleIcon } from './Icons';

interface AiSummaryProps {
    summary: string;
    isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-3">
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
    </div>
);


export const AiSummary: React.FC<AiSummaryProps> = ({ summary, isLoading }) => {
    return (
        <div className="mb-6">
             <div className="flex items-center gap-3 mb-4">
                <SparkleIcon className="w-7 h-7 text-primary" />
                <h2 className="text-2xl font-bold text-light-text dark:text-dark-text">AI Overview</h2>
             </div>
            <div className="text-light-text dark:text-dark-text text-base leading-relaxed space-y-4">
                {isLoading && !summary ? (
                    <LoadingSkeleton />
                ) : (
                    <div className="prose prose-blue dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: summary }}></div>
                )}
            </div>
        </div>
    );
};
