import React from 'react';
import type { SiteIndexItem } from '../types';
import { PlayIcon } from './Icons';

interface VideoResultItemProps {
    result: SiteIndexItem;
}

export const VideoResultItem: React.FC<VideoResultItemProps> = ({ result }) => {
    const hostname = new URL(result.url).hostname.replace('www.', '');

    return (
        <div className="py-4 flex flex-col sm:flex-row items-start gap-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
            <a
                href={result.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block w-full sm:w-40 sm:h-24 bg-black rounded-lg overflow-hidden flex-shrink-0 group"
            >
                <img
                    src={result.imageUrl}
                    alt={result.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center transition-opacity duration-300 group-hover:bg-opacity-40">
                    <PlayIcon className="w-10 h-10 text-white text-opacity-80 drop-shadow-lg" />
                </div>
            </a>
            <div className="flex-1">
                <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                >
                    <h3 className="text-lg font-medium text-primary dark:text-accent group-hover:underline">
                        {result.title}
                    </h3>
                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary truncate mt-1">
                        {hostname}
                    </p>
                </a>
                <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {result.snippet}
                </p>
            </div>
        </div>
    );
};
