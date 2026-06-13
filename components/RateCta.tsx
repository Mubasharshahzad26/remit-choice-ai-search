import React from 'react';
import { GlobeIcon } from './Icons';

export const RateCta: React.FC = () => {
    return (
        <div className="mt-6 p-4 bg-light-card dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-lg flex flex-col sm:flex-row items-center justify-between shadow-md transform hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-center mb-3 sm:mb-0 text-center sm:text-left">
                <div className="p-3 bg-primary/10 rounded-full mr-4">
                   <GlobeIcon className="w-7 h-7 text-primary" />
                </div>
                <p className="font-semibold text-lg text-light-text dark:text-dark-text">
                    Looking for our latest exchange rates?
                </p>
            </div>
            <a
                href="https://www.remitchoice.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 px-6 py-2.5 text-sm font-bold rounded-md text-white bg-brand-orange hover:bg-opacity-90 transition-colors shadow-lg transform hover:scale-105"
            >
                Check Our Live Rates Today
            </a>
        </div>
    );
};
