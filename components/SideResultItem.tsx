import React, { useState } from 'react';
import type { SiteIndexItem } from '../types';

interface SideResultItemProps {
    result: SiteIndexItem;
    isLast: boolean;
}

export const SideResultItem: React.FC<SideResultItemProps> = ({ result, isLast }) => {
    const hostname = new URL(result.url).hostname.replace('www.', '');
    const [imageFailed, setImageFailed] = useState(false);

    const handleImageError = () => {
        setImageFailed(true);
    };

    return (
        <a
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`block group ${!isLast ? 'pb-4 mb-4 border-b border-gray-200 dark:border-gray-700' : ''}`}
        >
            <div className="flex gap-4">
                <div className="flex-1">
                    <h3 className="font-semibold text-primary group-hover:underline">
                        {result.title}
                    </h3>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                        {result.snippet.substring(0, 80)}...
                    </p>
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-2">
                        {hostname}
                    </p>
                </div>
                {result.imageUrl && (
                    <>
                        {imageFailed ? (
                             <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 flex-shrink-0 flex items-center justify-center rounded-lg">
                                <svg className="w-8 h-8 text-gray-400 dark:text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"></path>
                                </svg>
                            </div>
                        ) : (
                            <img 
                                src={result.imageUrl} 
                                alt={result.title} 
                                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                                loading="lazy"
                                onError={handleImageError}
                            />
                        )}
                    </>
                )}
            </div>
        </a>
    );
};