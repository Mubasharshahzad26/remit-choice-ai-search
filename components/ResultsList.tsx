import React from 'react';
import type { SiteIndexItem } from '../types';
import { ResultItem } from './ResultItem';

interface ResultsListProps {
    results: SiteIndexItem[];
    query: string;
    startIndex: number;
}

export const ResultsList: React.FC<ResultsListProps> = ({ results, query, startIndex }) => {
    return (
        <div>
            {results.map((result, index) => (
                <ResultItem
                    key={`${result.url}-${index}`}
                    result={result}
                    query={query}
                    itemNumber={startIndex + index + 1}
                />
            ))}
        </div>
    );
};
