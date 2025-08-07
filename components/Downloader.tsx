
import React, { useState, useCallback } from 'react';
import { Thumbnail } from '../types';
import ThumbnailCard from './ThumbnailCard';
import ThumbnailSkeleton from './ThumbnailSkeleton';

const THUMBNAIL_QUALITIES: Thumbnail[] = [
    { quality: 'Max-Res', resolution: '1920x1080', code: 'maxresdefault' },
    { quality: 'HD', resolution: '1280x720', code: 'sddefault' },
    { quality: 'High', resolution: '480x360', code: 'hqdefault' },
    { quality: 'Medium', resolution: '320x180', code: 'mqdefault' },
    { quality: 'Default', resolution: '120x90', code: 'default' },
];

const extractVideoId = (inputUrl: string): string | null => {
    if (!inputUrl) return null;
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = inputUrl.match(regex);
    return match ? match[1] : null;
};

const Downloader: React.FC = () => {
    const [url, setUrl] = useState('');
    const [videoId, setVideoId] = useState<string | null>(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const handleFetch = useCallback(() => {
        const id = extractVideoId(url);
        if (id) {
            setIsLoading(true);
            setError('');
            setVideoId(null); // Clear previous results
            // Simulate network request and image loading time
            setTimeout(() => {
                setVideoId(id);
                setIsLoading(false);
            }, 700);
        } else {
            setError('Please enter a valid YouTube URL.');
            setVideoId(null);
        }
    }, [url]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleFetch();
    };
    
    return (
        <section id="downloader" className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto bg-white dark:bg-dark-secondary p-6 sm:p-8 rounded-2xl shadow-xl">
                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">
                        Paste Your YouTube Link
                    </h2>
                    <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
                        Click the button below to get your thumbnails.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => {
                                    setUrl(e.target.value);
                                    if(error) setError('');
                                }}
                                placeholder="https://www.youtube.com/watch?v=..."
                                className="w-full px-4 py-3 text-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                            />
                            {url && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUrl('');
                                        setVideoId(null);
                                        setError('');
                                    }}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                    aria-label="Clear input"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            )}
                        </div>
                        <button 
                            type="submit"
                            className="w-full bg-primary text-white font-bold text-lg px-8 py-3 rounded-lg shadow-lg hover:bg-primary-hover transition-transform transform hover:scale-105 disabled:bg-red-400 disabled:cursor-not-allowed"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Fetching...' : 'Get Thumbnails'}
                        </button>
                    </form>
                    {error && <p className="text-red-500 text-center mt-4 font-semibold">{error}</p>}
                </div>
                
                {(isLoading || videoId) && (
                    <div className="mt-12">
                        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Available Thumbnails</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, index) => <ThumbnailSkeleton key={index} />)
                            ) : (
                                videoId && THUMBNAIL_QUALITIES.map((thumb, index) => (
                                    <ThumbnailCard key={thumb.code} videoId={videoId} thumbnail={thumb} index={index} />
                                ))
                            )}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Downloader;
