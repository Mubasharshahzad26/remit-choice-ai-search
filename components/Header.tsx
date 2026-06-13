import React, { useState } from 'react';
import { SunIcon, MoonIcon, AlertIcon } from './Icons';
import LeadFormModal from './LeadFormModal';

interface HeaderProps {
    theme: string;
    toggleTheme: () => void;
    onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, onGoHome }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <header className="flex flex-col sm:flex-row justify-between items-center pb-4 mb-4 border-b border-gray-200 dark:border-gray-700/50">
                <div className="flex items-center gap-3 mb-4 sm:mb-0">
                     <button onClick={onGoHome} aria-label="Go to Home" className="cursor-pointer text-2xl sm:text-3xl font-bold text-primary">
                        Remit Choice Hub
                     </button>
                </div>
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="relative p-2 rounded-full text-light-text-secondary dark:text-dark-text-secondary hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        aria-label="Get rate alerts"
                    >
                        <AlertIcon className="w-5 h-5" />
                        <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-accent ring-2 ring-light-bg dark:ring-dark-bg"></span>
                    </button>
                     <div id="google_translate_element_wrapper">
                        <div id="google_translate_element"></div>
                     </div>
                     <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full text-light-text-secondary dark:text-dark-text-secondary hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        aria-label="Toggle theme"
                     >
                        {theme === 'light' ? (
                            <MoonIcon className="w-5 h-5" />
                        ) : (
                            <SunIcon className="w-5 h-5" />
                        )}
                     </button>
                </div>
            </header>
            <LeadFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Get Rate Alerts"
                description="Sign up to receive email notifications when your desired exchange rate becomes available."
            />
        </>
    );
};
