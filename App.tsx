

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { PopularSearches } from './components/PopularSearches';
import { AiSummary } from './components/AiSummary';
import { FilterTabs } from './components/FilterTabs';
import { ResultsList } from './components/ResultsList';
import { Pagination } from './components/Pagination';
import { Footer } from './components/Footer';
import { CurrencyConverter } from './components/CurrencyConverter';
import { ImageResults } from './components/ImageResults';
import { fetchAiSummary } from './services/geminiService';
// FIX: Import RECIPIENT_COUNTRIES to resolve reference error.
import { SITE_INDEX, POPULAR_SEARCHES, CATEGORIES, HELPFUL_TIPS, SPELL_CHECK_DICTIONARY, WEBSITE_CATEGORIES, RECIPIENT_COUNTRIES } from './constants';
import type { SiteIndexItem } from './types';
import { SurveyForm } from './components/SurveyForm';
import { SavingsCalculator } from './components/SavingsCalculator';
import { VideoSection } from './components/VideoSection';
import { SearchLoadingSkeleton } from './components/SearchLoadingSkeleton';
import { SpellCheck } from './components/SpellCheck';
import { VideoResults } from './components/VideoResults';
import { VideoResultItem } from './components/VideoResultItem';

const processedSiteIndex: SiteIndexItem[] = SITE_INDEX;


// Levenshtein distance function for fuzzy search
const levenshtein = (s1: string, s2: string): number => {
    s1 = s1.toLowerCase();
    s2 = s2.toLowerCase();
    const costs = [];
    for (let i = 0; i <= s1.length; i++) {
        let lastValue = i;
        for (let j = 0; j <= s2.length; j++) {
            if (i === 0) {
                costs[j] = j;
            } else {
                if (j > 0) {
                    let newValue = costs[j - 1];
                    if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
                        newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                    }
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
        }
        if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
};

const App: React.FC = () => {
    const [query, setQuery] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState('');
    const [allResults, setAllResults] = useState<SiteIndexItem[]>([]);
    const [activeFilter, setActiveFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [aiSummary, setAiSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showInitial, setShowInitial] = useState(true);
    const [isAiMode] = useState(true); // AI Mode is now the default for richer summaries
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('theme') || 'light';
    });
    const [randomTip, setRandomTip] = useState('');
    const [spellCheckSuggestion, setSpellCheckSuggestion] = useState<string | null>(null);


    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);
    
    useEffect(() => {
        // Get today's date in YYYY-MM-DD format
        const today = new Date().toISOString().split('T')[0];
        
        // Check localStorage for a stored tip and its date
        const storedTipData = localStorage.getItem('dailyTip');
        if (storedTipData) {
            const { tip, date } = JSON.parse(storedTipData);
            if (date === today) {
                // If the stored tip is for today, use it
                setRandomTip(tip);
                return;
            }
        }

        // If no tip is stored for today, get a new one
        const newTip = HELPFUL_TIPS[Math.floor(Math.random() * HELPFUL_TIPS.length)];
        setRandomTip(newTip);
        
        // Store the new tip and today's date in localStorage
        localStorage.setItem('dailyTip', JSON.stringify({ tip: newTip, date: today }));

    }, []);

    const performSearch = useCallback(async (searchQuery: string) => {
        if (!searchQuery) return;

        setShowInitial(false);
        setIsLoading(true);
        setSubmittedQuery(searchQuery);
        setAllResults([]);
        setAiSummary('');
        setCurrentPage(1);
        setActiveFilter('All');
        setSpellCheckSuggestion(null);
        
        // Spell check logic
        const queryWords = searchQuery.toLowerCase().split(' ').filter(w => w.length > 2);
        let hasMisspelling = false;
        const correctedWords = queryWords.map(word => {
            if (SPELL_CHECK_DICTIONARY.has(word)) {
                return word;
            }
            let bestMatch = word;
            let minDistance = 2; // Max distance for a suggestion
            
            for (const dictWord of SPELL_CHECK_DICTIONARY) {
                const distance = levenshtein(word, dictWord);
                if (distance < minDistance) {
                    minDistance = distance;
                    bestMatch = dictWord;
                }
            }
            if (bestMatch !== word) {
                hasMisspelling = true;
            }
            return bestMatch;
        });

        if (hasMisspelling) {
            const suggestedQuery = correctedWords.join(' ');
            if (suggestedQuery !== searchQuery.toLowerCase()) {
                setSpellCheckSuggestion(suggestedQuery);
            }
        }
        
        const normalizeString = (str: string): string =>
            str
                .toLowerCase()
                .replace(/['’]/g, '') // Remove apostrophes
                .replace(/[^\w\s]/g, ' ') // Replace other punctuation with space
                .replace(/\s+/g, ' ') // Collapse multiple spaces
                .trim();
        
        const normalizedQuery = normalizeString(searchQuery);
        const searchTerms = normalizedQuery.split(' ').filter(t => t.length > 1);
        const FUZZY_THRESHOLD = 2; // Max allowed distance for a fuzzy match
        
        let mentionedCountry: string | null = null;
        for (const country of RECIPIENT_COUNTRIES) {
            if (searchQuery.toLowerCase().includes(country.name.toLowerCase())) {
                mentionedCountry = country.name.toLowerCase();
                break;
            }
        }

        const filteredResults = processedSiteIndex.map((item, index) => {
            const title = String(item.title);
            const keywords = String(item.keywords);
            const snippet = String(item.snippet);
            const fullText = `${title} ${keywords} ${snippet} ${item.category}`;

            const normalizedTitle = normalizeString(title);
            const normalizedKeywords = normalizeString(keywords);
            const normalizedSnippet = normalizeString(snippet);
            const normalizedFullText = normalizeString(fullText);
            
            let score = 0;
            
            // Priority 1: Country matching. If a country is mentioned, it's the most important factor.
            if (mentionedCountry) {
                const itemIdentifier = `${normalizedTitle} ${item.url.toLowerCase()} ${normalizedKeywords}`;
                if (itemIdentifier.includes(mentionedCountry)) {
                    score += 1000; // Massive boost for matching the mentioned country.
                } else if (item.category === 'Countries') {
                    // If a specific country is mentioned, and this item is for a DIFFERENT country, it's irrelevant.
                    return { ...item, score: -1, originalIndex: index }; // Disqualify it.
                }
            }

            // Priority 2: Enhanced Phrase & Exact Matching.
            // Give a massive score for a full, exact match in the title. This is the highest signal.
            if (normalizedTitle.includes(normalizedQuery)) {
                score += 2000;
            }
            // If not a full title match, check for partial phrases, starting with the longest.
            // This handles queries like "Father's Day offer" when the title is just "Father's Day...".
            else {
                const queryTerms = normalizedQuery.split(' ');
                if (queryTerms.length > 1) {
                    for (let i = queryTerms.length; i > 1; i--) {
                        const subPhrase = queryTerms.slice(0, i).join(' ');
                        if (normalizedTitle.includes(subPhrase)) {
                            score += 400 * i; // e.g., "fathers day" match from "fathers day offer"
                            break;
                        }
                        if (normalizedKeywords.includes(subPhrase)) {
                            score += 200 * i;
                            break;
                        }
                    }
                }
            }

            // Add scores for full phrase match in other fields
            if (normalizedKeywords.includes(normalizedQuery)) {
                score += 500;
            }
            if (normalizedFullText.includes(normalizedQuery)) {
                score += 100;
            }

            // Priority 3: All search terms present (can be out of order)
            const allTermsInTitle = searchTerms.every(term => normalizedTitle.includes(term));
            if (allTermsInTitle) {
                score += 50;
            } else {
                const allTermsPresent = searchTerms.every(term => normalizedFullText.includes(term));
                if (allTermsPresent) {
                    score += 30;
                }
            }

            // Priority 4: Individual term scoring (weighted by location)
            searchTerms.forEach(term => {
                if (normalizedTitle.includes(term)) score += 20;
                else if (normalizedKeywords.includes(term)) score += 15;
                else if (normalizedSnippet.includes(term)) score += 5;
                else if (normalizedFullText.includes(term)) score += 2;
            });
            
            // Priority 5: Fuzzy search for typos (small bonus)
            searchTerms.forEach(term => {
                const itemTerms = keywords.toLowerCase().split(', ');
                itemTerms.forEach(itemTerm => {
                    if (levenshtein(term, itemTerm) <= FUZZY_THRESHOLD) {
                        score += 5; 
                    }
                });
            });

            return { ...item, score, originalIndex: index };
        }).filter(item => item.score > 0).sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score; // Primary sort: score descending
            }
            return a.originalIndex - b.originalIndex; // Secondary sort (for stability): original index ascending
        });
        
        setAllResults(filteredResults);
        
        try {
            const topResult = filteredResults.length > 0 ? { url: filteredResults[0].url, title: filteredResults[0].title } : null;
            const summary = await fetchAiSummary(searchQuery, isAiMode, topResult);
            setAiSummary(summary || '');
        } catch (error) {
            console.error("AI summary failed:", error);
            setAiSummary('');
        } finally {
            setIsLoading(false);
        }
    }, [isAiMode]);


    const handleSearchSubmit = (searchQuery: string) => {
        setQuery(searchQuery);
        performSearch(searchQuery);
    };
    
    const handleSuggestionClick = (newQuery: string) => {
        setQuery(newQuery);
        performSearch(newQuery);
    };
    
    const handleTagClick = (tagQuery: string) => {
        setQuery(tagQuery);
        performSearch(tagQuery);
    };

    const handleFilterChange = (filter: string) => {
        setActiveFilter(filter);
        setCurrentPage(1);
    };

    const handleGoHome = () => {
        setShowInitial(true);
        setQuery('');
        setSubmittedQuery('');
        setAllResults([]);
        setAiSummary('');
        setSpellCheckSuggestion(null);
        setCurrentPage(1);
    };

    const initialPageVideos = processedSiteIndex.filter(item => item.category === 'Videos');

    const topVideoResults = useMemo(() => allResults.filter(item => item.category === 'Videos'), [allResults]);
    const nonVideoResults = useMemo(() => allResults.filter(item => item.category !== 'Videos'), [allResults]);

    const currentResults = useMemo(() => {
        if (activeFilter === 'All') {
            return nonVideoResults;
        }
        if (activeFilter === 'Website') {
            return allResults.filter(r => WEBSITE_CATEGORIES.includes(r.category));
        }
        if (activeFilter === 'Videos') {
            return topVideoResults;
        }
        if (activeFilter === 'Offers') {
            return allResults.filter(r => r.category === 'Offers');
        }
        return allResults.filter(r => r.category === activeFilter);
    }, [activeFilter, allResults, nonVideoResults, topVideoResults]);

    const totalPages = Math.ceil(currentResults.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedResults = currentResults.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const allResultsFound = allResults.length > 0;

    return (
        <div className="min-h-screen flex flex-col">
            {/*
              FIX: Replaced the deprecated <marquee> tag with a CSS animation.
              The <marquee> tag is not supported in JSX and is considered obsolete.
              This modern approach uses CSS keyframes to create a compatible and continuous scrolling effect.
            */}
            <style>
                {`
                    @keyframes marquee {
                        from { transform: translateX(0); }
                        to { transform: translateX(-50%); }
                    }
                    .marquee-content {
                        animation: marquee 20s linear infinite;
                        display: flex;
                        white-space: nowrap;
                    }
                    .marquee-content:hover {
                        animation-play-state: paused;
                    }
                `}
            </style>
            <div className="bg-primary text-white py-2 text-sm font-medium overflow-hidden">
                <div className="marquee-content">
                    <a href="https://www.remitchoice.com/mobileapp" target="_blank" rel="noopener noreferrer" className="hover:underline text-white flex-shrink-0 px-4">
                        Download our Mobile App for better experience
                    </a>
                    <a href="https://www.remitchoice.com/mobileapp" target="_blank" rel="noopener noreferrer" className="hover:underline text-white flex-shrink-0 px-4" aria-hidden="true">
                        Download our Mobile App for better experience
                    </a>
                </div>
            </div>
            <main className="flex-grow max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full">
                <Header theme={theme} toggleTheme={toggleTheme} onGoHome={handleGoHome} />

                 {showInitial && (
                    <div className="max-w-3xl mx-auto mt-8 mb-6 text-center">
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-primary mb-3 tracking-tight">
                            INSTANT Information Hub
                        </h1>
                        <p className="text-lg sm:text-xl font-medium text-light-text-secondary dark:text-dark-text-secondary mb-5">
                            Quick answers, right at your fingertips.
                        </p>
                        <p className="text-base text-light-text-secondary dark:text-dark-text-secondary leading-relaxed">
                            Welcome to the Remit Choice Instant Information Hub, your one-stop destination for fast, reliable answers about sending money worldwide. Our goal is to make your experience seamless, keeping you informed and in control with real-time updates and instant support.
                        </p>
                    </div>
                )}

                <div className="max-w-3xl mx-auto my-8">
                    <SearchBar 
                        query={query}
                        setQuery={setQuery}
                        onSearch={handleSearchSubmit} 
                        isLoading={isLoading}
                    />
                </div>
                
                {!showInitial && spellCheckSuggestion && (
                    <SpellCheck suggestedQuery={spellCheckSuggestion} onSuggestionClick={handleSuggestionClick} />
                )}

                {showInitial && (
                    <div className="max-w-3xl mx-auto">
                        <PopularSearches 
                            popularSearches={POPULAR_SEARCHES} 
                            onTagClick={handleTagClick}
                            tip={randomTip}
                        />
                        <div className="mt-12">
                            <h2 className="text-3xl font-bold text-center mb-6 text-light-text dark:text-dark-text">
                                Save your money via Instant Currency Converter
                            </h2>
                           <CurrencyConverter />
                        </div>
                        <VideoSection videos={initialPageVideos} />
                        <div className="mt-12">
                           <SavingsCalculator />
                        </div>
                        <div className="mt-8">
                           <SurveyForm />
                        </div>
                    </div>
                )}


                {!showInitial && (
                    <div>
                        {isLoading && !allResults.length && !aiSummary ? (
                            <SearchLoadingSkeleton />
                        ) : (
                            <>
                                {(isLoading || aiSummary) && (
                                    <AiSummary summary={aiSummary} isLoading={isLoading} />
                                )}
                            
                                {allResults.length > 0 && (
                                    <div className="mt-8">
                                        <FilterTabs
                                            categories={CATEGORIES}
                                            activeFilter={activeFilter}
                                            onFilterChange={handleFilterChange}
                                        />
                                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                                            About {currentResults.length} results for "{submittedQuery}"
                                        </p>
                                    </div>
                                )}

                                {!isLoading && submittedQuery && !allResultsFound && !aiSummary && (
                                    <p className="text-center text-light-text-secondary dark:text-dark-text-secondary mt-8">
                                        No results found for "{submittedQuery}". Try another search.
                                    </p>
                                )}

                                {activeFilter === 'Images' ? (
                                    <ImageResults results={currentResults} query={submittedQuery} />
                                ) : activeFilter === 'Videos' ? (
                                    <div>
                                        {paginatedResults.map((video, index) => (
                                            <VideoResultItem key={`${video.videoId}-${index}`} result={video} />
                                        ))}
                                    </div>
                                ) : (
                                    <ResultsList results={paginatedResults} query={submittedQuery} startIndex={startIndex} />
                                )}
                                
                                {totalPages > 1 && activeFilter !== 'Images' && (
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={setCurrentPage}
                                    />
                                )}

                                {(allResultsFound || aiSummary) && !isLoading && (
                                    <div className="text-center mt-10">
                                        <button
                                            onClick={handleGoHome}
                                            className="px-6 py-2 bg-primary text-white font-semibold rounded-md hover:bg-opacity-90 transition-colors shadow-sm"
                                        >
                                            &larr; Back to Dashboard
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default App;