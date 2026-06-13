import React, { useState, useEffect } from 'react';
import { SENDING_COUNTRIES, RECIPIENT_COUNTRIES } from '../constants';

const API_URL = 'https://v6.exchangerate-api.com/v6/086a61b6b80435283d59234d/latest/USD';

export const CurrencyConverter: React.FC = () => {
    const [sendAmount, setSendAmount] = useState<number | string>(100);
    const [fromCurrency, setFromCurrency] = useState('GBP');
    const [toCurrency, setToCurrency] = useState('PKR');
    const [recipientAmount, setRecipientAmount] = useState<string>('');
    const [exchangeRate, setExchangeRate] = useState('');
    const [rates, setRates] = useState<{ [key: string]: number } | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRates = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error('Failed to fetch exchange rates. Please try again later.');
                }
                const data = await response.json();
                if (data.result === 'success') {
                    setRates(data.conversion_rates);
                } else {
                    throw new Error('Could not retrieve valid rate data.');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unknown error occurred.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRates();
    }, []);

    useEffect(() => {
        if (!rates) return;

        const calculateConversion = () => {
            const amount = typeof sendAmount === 'string' ? parseFloat(sendAmount) : sendAmount;
            if (isNaN(amount) || amount <= 0) {
                setRecipientAmount('');
                setExchangeRate('');
                return;
            }

            const fromRate = rates[fromCurrency]; // Rate relative to USD
            const toRate = rates[toCurrency];     // Rate relative to USD

            if (fromRate && toRate) {
                const convertedAmount = (amount / fromRate) * toRate;
                setRecipientAmount(convertedAmount.toFixed(2));

                const directRate = toRate / fromRate;
                setExchangeRate(`1 ${fromCurrency} = ${directRate.toFixed(4)} ${toCurrency}`);
            } else {
                setRecipientAmount('N/A');
                setExchangeRate('Rate not available');
            }
        };

        calculateConversion();
    }, [sendAmount, fromCurrency, toCurrency, rates]);

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSendAmount(e.target.value);
    };

    if (isLoading) {
        return (
            <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-gray-200 dark:border-gray-700 h-[400px] flex justify-center items-center">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
            </div>
        )
    }

    if (error) {
         return (
            <div className="p-6 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg shadow-md border border-red-200 dark:border-red-800 h-[400px] flex justify-center items-center text-center">
                <p>{error}</p>
            </div>
        )
    }

    return (
        <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-center mb-6 text-light-text dark:text-dark-text">
                Instant Currency Converter
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                {/* Send Amount */}
                <div>
                    <label htmlFor="send-amount" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">You send</label>
                    <div className="mt-1 relative rounded-md shadow-sm">
                        <input
                            type="number"
                            name="send-amount"
                            id="send-amount"
                            value={sendAmount}
                            onChange={handleAmountChange}
                            className="w-full pl-4 pr-24 py-3 rounded-md border border-gray-300 dark:border-gray-600 bg-light-card dark:bg-dark-card focus:outline-none focus:ring-1 focus:ring-primary"
                            placeholder="0.00"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center">
                            <select
                                id="from-currency"
                                name="from-currency"
                                value={fromCurrency}
                                onChange={e => setFromCurrency(e.target.value)}
                                className="h-full py-0 pl-2 pr-8 border-transparent bg-transparent text-light-text-secondary dark:text-dark-text-secondary focus:ring-primary rounded-md"
                            >
                                {SENDING_COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Recipient Amount */}
                <div>
                    <label htmlFor="recipient-amount" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Recipient gets</label>
                    <div className="mt-1 relative rounded-md shadow-sm">
                         <input
                            type="text"
                            name="recipient-amount"
                            id="recipient-amount"
                            value={recipientAmount}
                            readOnly
                            className="w-full pl-4 pr-24 py-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 cursor-not-allowed"
                            placeholder="0.00"
                        />
                         <div className="absolute inset-y-0 right-0 flex items-center">
                            <select
                                id="to-currency"
                                name="to-currency"
                                value={toCurrency}
                                onChange={e => setToCurrency(e.target.value)}
                                className="h-full py-0 pl-2 pr-8 border-transparent bg-transparent text-light-text-secondary dark:text-dark-text-secondary focus:ring-primary rounded-md"
                            >
                                {RECIPIENT_COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.flag} {c.code}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
            <div className="text-center mt-4">
                 <p className="text-sm font-semibold text-primary">{exchangeRate}</p>
                 <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">
                    Live rates are for informational purposes. Final rate may vary.
                </p>
            </div>
            <div className="my-6 border-t border-gray-200 dark:border-gray-700"></div>
            <div className="text-center mt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
                <a
                    href="https://www.remitchoice.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full sm:w-auto px-8 py-3 text-base font-bold rounded-md text-white bg-brand-orange hover:bg-opacity-90 transition-colors shadow-lg transform hover:scale-105"
                >
                    Check live rate
                </a>
                <a
                    href="https://www.remitchoice.com/mobileapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full sm:w-auto px-8 py-3 text-base font-bold rounded-md text-white bg-primary hover:bg-opacity-90 transition-colors shadow-lg transform hover:scale-105"
                >
                    Send Money Now
                </a>
            </div>
        </div>
    );
};