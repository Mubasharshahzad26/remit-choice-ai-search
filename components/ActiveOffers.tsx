import React, { useState, useMemo, useEffect } from 'react';
import { OfferCard } from './OfferCard';
import type { SiteIndexItem } from '../types';

interface ActiveOffersProps {
    offers: SiteIndexItem[];
    initialFilter?: string;
}

export const ActiveOffers: React.FC<ActiveOffersProps> = ({ offers, initialFilter = 'Active' }) => {
    const [activeFilter, setActiveFilter] = useState(initialFilter);

    useEffect(() => {
        setActiveFilter(initialFilter);
    }, [initialFilter]);
    
    const filteredOffers = useMemo(() => {
        const now = new Date();

        const isOfferUpcoming = (offer: SiteIndexItem) => {
            if (!offer.startDate) return false;
            // Treat date string as local date to avoid timezone issues
            const start = new Date(offer.startDate + 'T00:00:00');
            return now < start;
        };

        const isOfferPast = (offer: SiteIndexItem) => {
             if (!offer.endDate) return false;
             const end = new Date(offer.endDate + 'T23:59:59'); // Check against the end of the day
             return now > end;
        };
        
        // An offer is "Active" if it's not explicitly in the future or in the past.
        // This includes ongoing offers without any dates.
        const isOfferActive = (offer: SiteIndexItem) => {
            return !isOfferUpcoming(offer) && !isOfferPast(offer);
        }

        let filtered: SiteIndexItem[];

        switch(activeFilter) {
            case 'All':
                filtered = offers;
                break;
            case 'Active':
                filtered = offers.filter(isOfferActive);
                break;
            case 'Inactive':
                // Inactive is now defined as Past or Upcoming offers.
                filtered = offers.filter(offer => !isOfferActive(offer));
                break;
            case 'Upcoming':
                filtered = offers.filter(isOfferUpcoming);
                break;
            case 'Past':
                 filtered = offers.filter(isOfferPast);
                break;
            default:
                filtered = offers;
        }

        return filtered.sort((a, b) => {
            const dateA = a.startDate ? new Date(a.startDate).getTime() : 0;
            const dateB = b.startDate ? new Date(b.startDate).getTime() : 0;
            return dateB - dateA; // Sort by most recent start date
        });

    }, [offers, activeFilter]);

    const handleFilterClick = (filter: string) => {
        if (filter === 'Date') {
            if (activeFilter === 'Upcoming') {
                setActiveFilter('Past');
            } else if (activeFilter === 'Past') {
                setActiveFilter('All');
            } else {
                setActiveFilter('Upcoming');
            }
        } else {
            setActiveFilter(filter);
        }
    };

    const getDateButtonText = () => {
        if (activeFilter === 'Upcoming') return 'Upcoming';
        if (activeFilter === 'Past') return 'Past';
        return 'Date';
    };

    const filterButtons = ['All', 'Active', 'Inactive', 'Country', 'Date'];

    return (
        <div className="max-w-7xl mx-auto">
             <div className="flex flex-wrap items-center gap-2 mb-6">
                {filterButtons.map(filter => {
                    const isDateActive = filter === 'Date' && ['Upcoming', 'Past'].includes(activeFilter);
                    const buttonText = filter === 'Date' ? getDateButtonText() : filter;
                    
                    return (
                        <button
                            key={filter}
                            onClick={() => handleFilterClick(filter)}
                            disabled={filter === 'Country'} // Only Country is disabled now
                            className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors ${
                                activeFilter === filter || isDateActive
                                    ? 'bg-accent text-white border-accent'
                                    : 'bg-transparent text-light-text-secondary dark:text-dark-text-secondary border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed'
                            }`}
                        >
                            {buttonText}
                        </button>
                    );
                })}
            </div>
            
            {filteredOffers.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredOffers.map((offer, index) => (
                        <OfferCard key={`${offer.url}-${index}`} offer={offer} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-light-text-secondary dark:text-dark-text-secondary mt-8 py-10">
                    No {activeFilter.toLowerCase()} offers found.
                </p>
            )}
        </div>
    );
};