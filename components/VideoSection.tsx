import React from 'react';
import type { SiteIndexItem } from '../types';
import { PlayIcon } from './Icons';

interface VideoSectionProps {
    videos: SiteIndexItem[];
}

export const VideoSection: React.FC<VideoSectionProps> = ({ videos }) => {
    if (!videos || videos.length === 0) {
        return null;
    }

    // Only take the first 3 videos for the homepage
    const featuredVideos = videos.slice(0, 3);

    return (
        <div className="mt-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-light-text dark:text-dark-text">
                Helpful Video Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredVideos.map(video => (
                    <div key={video.videoId} className="bg-light-card dark:bg-dark-card rounded-lg overflow-hidden shadow-md group transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
                        <a href={video.url} target="_blank" rel="noopener noreferrer" className="relative block w-full h-48 bg-black">
                            <img
                                src={video.imageUrl}
                                alt={video.title}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center transition-opacity duration-300 group-hover:bg-opacity-50">
                                <PlayIcon className="w-16 h-16 text-white text-opacity-80 drop-shadow-lg" />
                            </div>
                        </a>
                        <div className="p-4 flex flex-col flex-grow">
                            <h3 className="text-base font-semibold text-light-text dark:text-dark-text group-hover:text-primary dark:group-hover:text-accent transition-colors">
                                <a href={video.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                    {video.title}
                                </a>
                            </h3>
                            <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary flex-grow">
                                {video.snippet}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};