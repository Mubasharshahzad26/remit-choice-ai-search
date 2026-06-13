import React from 'react';
import type { SiteIndexItem } from '../types';
import { VideoResultItem } from './VideoResultItem';

interface VideoResultsProps {
    videos: SiteIndexItem[];
}

export const VideoResults: React.FC<VideoResultsProps> = ({ videos }) => {
    if (!videos || videos.length === 0) {
        return null;
    }

    return (
        <div className="mt-8">
            <h2 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">Videos</h2>
            <div className="border-t border-gray-200 dark:border-gray-700">
                {videos.map((video, index) => (
                    <VideoResultItem key={`${video.videoId}-${index}`} result={video} />
                ))}
            </div>
        </div>
    );
};
