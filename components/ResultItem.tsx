import React, { useState } from 'react';
import type { SiteIndexItem } from '../types';

interface ResultItemProps {
    result: SiteIndexItem;
    query: string;
    itemNumber: number;
}

const Highlight: React.FC<{ text: string; query: string }> = ({ text, query }) => {
    if (!query) return <>{text}</>;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
        <>
            {parts.map((part, i) =>
                part.toLowerCase() === query.toLowerCase() ? (
                    <span key={i} className="bg-primary text-white rounded-sm px-0.5">{part}</span>
                ) : (
                    part
                )
            )}
        </>
    );
};

export const ResultItem: React.FC<ResultItemProps> = ({ result, query, itemNumber }) => {
    const truncatedSnippet = result.snippet.length > 160
        ? result.snippet.substring(0, 160) + '...'
        : result.snippet;
        
    const hostname = new URL(result.url).hostname.replace('www.', '');
    const [imageFailed, setImageFailed] = useState(false);

    const handleImageError = () => {
        setImageFailed(true);
    };
        
    return (
        <div className="py-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 flex items-start gap-4">
            <span className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary pt-0.5">
                {itemNumber}.
            </span>
            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between items-start gap-4">
                <div className="flex-1 order-2 sm:order-1">
                    <a
                        href={result.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                    >
                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary truncate">
                            <Highlight text={hostname} query={query} />
                        </p>
                        <h3 className="text-lg font-medium text-primary dark:text-accent group-hover:underline mt-1">
                            <Highlight text={result.title} query={query} />
                        </h3>
                    </a>
                    <p className="mt-1 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                        <Highlight text={truncatedSnippet} query={query} />
                    </p>
                    {result.videoId && (
                        <a
                            href={result.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-2 text-sm text-red-500 font-semibold hover:underline"
                        >
                        Watch on YouTube &rarr;
                        </a>
                    )}
                </div>

                {result.imageUrl && (
                    <a 
                        href={result.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full sm:w-28 sm:ml-4 flex-shrink-0 order-1 sm:order-2"
                    >
                        {imageFailed ? (
                            <div className="w-full h-32 sm:w-28 sm:h-28 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-lg shadow-sm">
                                <svg className="w-10 h-10 text-gray-400 dark:text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"></path>
                                </svg>
                            </div>
                        ) : (
                            <img
                                src={result.imageUrl}
                                alt={result.title}
                                className="w-full h-32 sm:w-28 sm:h-28 object-cover rounded-lg shadow-sm"
                                loading="lazy"
                                onError={handleImageError}
                            />
                        )}
                    </a>
                )}
            </div>
        </div>
    );
};