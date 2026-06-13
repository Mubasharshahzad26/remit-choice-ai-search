import React from 'react';
import type { SiteIndexItem } from '../types';

interface OfferCardProps {
    offer: SiteIndexItem;
}

export const OfferCard: React.FC<OfferCardProps> = ({ offer }) => {
    const getStatus = (): { text: string; color: string } | null => {
        const now = new Date();
        const start = offer.startDate ? new Date(offer.startDate + 'T00:00:00') : null;
        const end = offer.endDate ? new Date(offer.endDate + 'T23:59:59') : null;

        if (start && start > now) {
            return { text: 'Upcoming', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' };
        }
        
        if (end && end < now) {
            return { text: 'Expired', color: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' };
        }
        
        // Only show 'Active' if there's at least one date and it's not upcoming or expired
        if (start || end) {
             return { text: 'Active', color: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' };
        }
        
        // No status badge for evergreen offers (no dates)
        return null;
    };

    const status = getStatus();

    return (
        <a 
            href={offer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block bg-light-card dark:bg-dark-card p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
        >
            {status && (
                <span className={`absolute top-4 right-4 text-xs font-semibold px-2.5 py-0.5 rounded-full ${status.color}`}>
                    {status.text}
                </span>
            )}
            <div className="flex-grow">
                <h3 className="text-lg font-bold text-accent group-hover:underline pr-16">
                    {offer.title}
                </h3>
                <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {offer.snippet}
                </p>
            </div>
            {(offer.startDate || offer.endDate) && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center text-xs">
                        <div>
                            <span className="text-gray-500 dark:text-gray-400 font-medium block uppercase tracking-wider">Start Date</span>
                            <p className="font-semibold text-green-600 dark:text-green-400 mt-1">{offer.startDate || 'N/A'}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-gray-500 dark:text-gray-400 font-medium block uppercase tracking-wider">End Date</span>
                            <p className="font-semibold text-red-500 dark:text-red-400 mt-1">{offer.endDate || 'N/A'}</p>
                        </div>
                    </div>
                </div>
            )}
        </a>
    );
};