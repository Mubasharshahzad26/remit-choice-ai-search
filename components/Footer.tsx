import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { SubscriptionForm } from './SubscriptionForm';

export const Footer: React.FC = () => {
    return (
        <footer id="footer-subscribe" className="w-full bg-dark-bg text-dark-text-secondary mt-12 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-700">
                    <div className="lg:col-span-1">
                        <h3 className="text-lg font-bold text-white mb-2">Remit Choice</h3>
                        <p className="text-sm max-w-sm">
                            A fast and secure digital money transfer service for all your remittance needs.
                        </p>
                    </div>
                    <div className="lg:col-span-1">
                        <SubscriptionForm 
                            title="Stay Updated & Get Rate Alerts"
                            placeholder="your.email@example.com"
                            buttonLabel="Subscribe"
                            type="newsletter"
                        />
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                     <div className="flex flex-wrap gap-4 justify-center order-2 sm:order-1">
                        {SOCIAL_LINKS.map(({ name, url, icon: Icon }) => (
                            <a
                                key={name}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Remit Choice on ${name}`}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <Icon className="w-6 h-6" />
                            </a>
                        ))}
                    </div>
                     <p className="text-center sm:text-right text-sm text-gray-400 order-1 sm:order-2">
                        © {new Date().getFullYear()} Remit Choice. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};
