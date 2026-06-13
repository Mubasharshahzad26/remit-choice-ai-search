import React, { useState } from 'react';

interface SubscriptionFormProps {
    title: string;
    placeholder: string;
    buttonLabel: string;
    type: string; // e.g., 'rate-alert'
}

export const SubscriptionForm: React.FC<SubscriptionFormProps> = ({ title, placeholder, buttonLabel, type }) => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (email && email.includes('@')) {
            console.log(`Subscribing ${email} to ${type}`);
            setIsSubscribed(true);
        } else {
            setError('Please enter a valid email address.');
        }
    };

    if (isSubscribed) {
        return (
            <div>
                <h4 className="font-semibold text-white">{title}</h4>
                <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                    Thanks for subscribing! We'll keep you updated at {email}.
                </p>
            </div>
        );
    }

    return (
        <div>
            <h4 className="font-semibold text-white">{title}</h4>
            <form onSubmit={handleSubmit} className="mt-2 flex flex-col sm:flex-row gap-2">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={placeholder}
                    required
                    aria-label={title}
                    className="flex-grow px-3 py-1.5 text-sm rounded-md border border-gray-300 dark:border-gray-600 bg-light-card dark:bg-dark-card focus:outline-none focus:ring-1 focus:ring-primary w-full"
                />
                <button
                    type="submit"
                    className="px-3 py-1.5 text-sm font-semibold rounded-md text-white bg-accent hover:bg-blue-700 transition-colors shadow-sm w-full sm:w-auto"
                >
                    {buttonLabel}
                </button>
            </form>
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};