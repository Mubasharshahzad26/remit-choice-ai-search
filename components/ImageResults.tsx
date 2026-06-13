import React, { useState } from 'react';
import type { SiteIndexItem } from '../types';

interface ImageResultsProps {
    results: SiteIndexItem[];
    query: string;
}

const Highlight: React.FC<{ text: string; query: string }> = ({ text, query }) => {
    if (!query) return <>{text}</>;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
        <>
            {parts.map((part, i) =>
                part.toLowerCase() === query.toLowerCase() ? (
                    <span key={i} className="font-bold">{part}</span>
                ) : (
                    part
                )
            )}
        </>
    );
};

// Sub-component to handle image state individually
const ImageResultItem: React.FC<{ result: SiteIndexItem; query: string }> = ({ result, query }) => {
    const [imageFailed, setImageFailed] = useState(false);

    const handleImageError = () => {
        setImageFailed(true);
    };

    return (
        <a 
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-light-card dark:bg-dark-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
        >
            <div className="w-full h-32">
                {imageFailed ? (
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <svg className="w-10 h-10 text-gray-400 dark:text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"></path>
                        </svg>
                    </div>
                ) : (
                    <img
                        src={result.imageUrl}
                        alt={result.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={handleImageError}
                    />
                )}
            </div>
            <div className="p-2">
                 <p className="text-xs text-light-text dark:text-dark-text truncate">
                    <Highlight text={result.title} query={query} />
                 </p>
                 <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{new URL(result.url).hostname}</p>
            </div>
        </a>
    );
};


export const ImageResults: React.FC<ImageResultsProps> = ({ results, query }) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {results.map((result, index) => (
                <ImageResultItem 
                    key={`${result.url}-${index}`}
                    result={result}
                    query={query}
                />
            ))}
        </div>
    );
};