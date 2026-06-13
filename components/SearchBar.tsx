import React, { useState, useEffect, useRef } from 'react';
import { SearchIcon, CloseIcon, MicIcon } from './Icons';

interface SearchBarProps {
    query: string;
    setQuery: (query: string) => void;
    onSearch: (query: string) => void;
    isLoading: boolean;
}

// FIX: Add declaration for SpeechRecognition to prevent TypeScript errors.
// These are non-standard browser APIs.
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

export const SearchBar: React.FC<SearchBarProps> = ({ query, setQuery, onSearch, isLoading }) => {
    const [isListening, setIsListening] = useState(false);
    const [permissionError, setPermissionError] = useState('');
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            const recognition = recognitionRef.current;
            recognition.continuous = false;
            recognition.lang = 'en-US';
            recognition.interimResults = false;

            recognition.onstart = () => {
                setIsListening(true);
            };

            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setQuery(transcript);
                onSearch(transcript);
            };

            recognition.onerror = (event: any) => {
                if (event.error === 'not-allowed') {
                    setPermissionError('Microphone permission denied. Please allow microphone access in your browser settings to use voice search.');
                } else {
                    console.error("Speech recognition error", event.error);
                    setPermissionError('Voice search failed. Please try again.');
                }
                setIsListening(false);
            };

            recognition.onend = () => {
                setIsListening(false);
            };
        }
        
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, [onSearch, setQuery]);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    const handleClear = () => {
        setQuery('');
    };
    
    const handleVoiceSearch = () => {
        setPermissionError(''); // Clear previous errors
        if (recognitionRef.current && !isListening) {
            try {
                recognitionRef.current.start();
            } catch (error) {
                console.error("Error starting speech recognition:", error);
                setPermissionError("Could not start voice search. Please check your microphone.");
            }
        }
    };
    
    return (
        <div>
            <form onSubmit={handleSubmit} className="relative">
                <div className="relative flex items-center">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={isListening ? "Listening..." : "Search anything on Remit Choice..."}
                        className="w-full pl-5 pr-32 py-3.5 rounded-full border border-gray-300 dark:border-gray-600 bg-light-card dark:bg-dark-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow shadow-sm"
                        disabled={isListening}
                    />
                    <div className="absolute right-2 flex items-center space-x-1">
                        {query && !isListening && (
                            <button type="button" onClick={handleClear} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                                <CloseIcon className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
                            </button>
                        )}
                        {recognitionRef.current && (
                            <button type="button" onClick={handleVoiceSearch} className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 ${isListening ? 'text-red-500 animate-pulse' : 'text-light-text-secondary dark:text-dark-text-secondary'}`}>
                                <MicIcon className="w-5 h-5" />
                            </button>
                        )}
                        <button
                            type="submit"
                            disabled={isLoading || isListening}
                            className="p-2.5 rounded-full bg-primary text-white hover:bg-opacity-90 disabled:bg-gray-400 transition-colors"
                            aria-label="Search"
                        >
                            {isLoading ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                            ) : (
                                <SearchIcon className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
            </form>
            {permissionError && <p className="text-red-500 text-sm text-center mt-2">{permissionError}</p>}
        </div>
    );
};