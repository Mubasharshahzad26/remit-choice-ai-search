import React from 'react';

interface SpellCheckProps {
    suggestedQuery: string;
    onSuggestionClick: (query: string) => void;
}

export const SpellCheck: React.FC<SpellCheckProps> = ({ suggestedQuery, onSuggestionClick }) => {
    return (
        <div className="max-w-3xl mx-auto -mt-4 mb-6 text-sm">
             <p className="text-light-text-secondary dark:text-dark-text-secondary">
                Did you mean: <button onClick={() => onSuggestionClick(suggestedQuery)} className="font-semibold text-primary hover:underline">{suggestedQuery}</button>?
             </p>
        </div>
    );
};
