import React, { useState, useMemo } from 'react';
import { CalculatorIcon, ResetIcon } from './Icons';

const CURRENCIES = ['GBP', 'EUR', 'USD', 'CAD', 'AUD', 'PKR', 'INR', 'BDT', 'NPR'];

const ExpenseInput: React.FC<{ label: string; name: string; value: string; currency: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = 
({ label, name, value, currency, onChange }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">{label}</label>
        <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-light-text-secondary dark:text-dark-text-secondary">{currency}</span>
            <input
                type="number"
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder="0.00"
                className="form-input pl-12"
            />
        </div>
    </div>
);


export const SavingsCalculator: React.FC = () => {
    const [currency, setCurrency] = useState('GBP');
    const [income, setIncome] = useState<string>('3000');
    const [expenses, setExpenses] = useState({
        rent: '1200',
        utilities: '150',
        groceries: '400',
        transport: '100',
        entertainment: '200',
        remittances: '300',
        other: '50',
    });

    const handleExpenseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        // Allow empty string but prevent negative numbers
        if (value === '' || parseFloat(value) >= 0) {
            setExpenses(prev => ({ ...prev, [name]: value }));
        }
    };
    
    const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        if (value === '' || parseFloat(value) >= 0) {
            setIncome(value);
        }
    };


    const totalExpenses = useMemo(() => {
        return Object.values(expenses).reduce((sum, value) => sum + (parseFloat(value) || 0), 0);
    }, [expenses]);

    const savings = useMemo(() => {
        return (parseFloat(income) || 0) - totalExpenses;
    }, [income, totalExpenses]);

    const handleReset = () => {
        setIncome('');
        setExpenses({ rent: '', utilities: '', groceries: '', transport: '', entertainment: '', remittances: '', other: '' });
    };
    
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
    };

    return (
        <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center gap-3 mb-2">
                <CalculatorIcon className="w-7 h-7 text-primary" />
                <h2 className="text-2xl font-bold text-center text-light-text dark:text-dark-text">
                    Calculate Your Monthly Savings
                </h2>
            </div>
            <p className="text-center text-light-text-secondary dark:text-dark-text-secondary mb-6">
                Plan your finances and see how much you can save each month.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Inputs Column */}
                <div className="space-y-4">
                    <div>
                        <label htmlFor="income" className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-1">Monthly Income</label>
                         <div className="flex items-center rounded-md border border-gray-300 dark:border-gray-600 bg-light-card dark:bg-dark-card focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-shadow shadow-sm">
                            <select
                                id="currency"
                                name="currency"
                                value={currency}
                                onChange={e => setCurrency(e.target.value)}
                                className="pl-3 pr-2 py-2 border-0 border-r border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-0"
                            >
                                {CURRENCIES.map(c => <option key={c}>{c}</option>)}
                            </select>
                            <input
                                type="number"
                                id="income"
                                name="income"
                                value={income}
                                onChange={handleIncomeChange}
                                placeholder="3000.00"
                                className="w-full px-3 py-2 border-0 bg-transparent focus:outline-none focus:ring-0"
                            />
                        </div>
                    </div>

                    <h3 className="text-lg font-semibold pt-4 text-light-text dark:text-dark-text">Monthly Expenses</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <ExpenseInput label="Rent / Mortgage" name="rent" value={expenses.rent} currency={currency} onChange={handleExpenseChange} />
                        <ExpenseInput label="Utilities" name="utilities" value={expenses.utilities} currency={currency} onChange={handleExpenseChange} />
                        <ExpenseInput label="Groceries" name="groceries" value={expenses.groceries} currency={currency} onChange={handleExpenseChange} />
                        <ExpenseInput label="Transportation" name="transport" value={expenses.transport} currency={currency} onChange={handleExpenseChange} />
                        <ExpenseInput label="Entertainment" name="entertainment" value={expenses.entertainment} currency={currency} onChange={handleExpenseChange} />
                        <ExpenseInput label="Remittances" name="remittances" value={expenses.remittances} currency={currency} onChange={handleExpenseChange} />
                        <ExpenseInput label="Other" name="other" value={expenses.other} currency={currency} onChange={handleExpenseChange} />
                    </div>
                </div>

                {/* Results Column */}
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg flex flex-col justify-center items-center text-center">
                    <div>
                        <p className="text-lg font-medium text-light-text-secondary dark:text-dark-text-secondary">Total Monthly Expenses</p>
                        <p className="text-3xl font-bold text-brand-orange mt-1">
                            {currency} {formatCurrency(totalExpenses)}
                        </p>
                    </div>
                    <div className="my-6 w-full border-t border-gray-200 dark:border-gray-700"></div>
                    <div>
                        <p className="text-lg font-medium text-light-text-secondary dark:text-dark-text-secondary">Estimated Monthly Savings</p>
                         <p className={`text-4xl font-extrabold mt-1 ${savings >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                            {currency} {formatCurrency(savings)}
                         </p>
                    </div>
                     <button
                        onClick={handleReset}
                        className="mt-8 flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md text-white bg-primary hover:bg-opacity-90 transition-colors"
                    >
                        <ResetIcon className="w-4 h-4" />
                        Reset Calculator
                    </button>
                </div>
            </div>
        </div>
    );
};