
import React, { useState, useCallback } from 'react';
import { Thumbnail } from '../types';
import ThumbnailCard from './ThumbnailCard';

const THUMBNAIL_QUALITIES: Thumbnail[] = [
    { quality: 'Max-Res', resolution: '1920x1080', code: 'maxresdefault' },
    { quality: 'HD', resolution: '1280x720', code: 'sddefault' },
    { quality: 'High', resolution: '480x360', code: 'hqdefault' },
    { quality: 'Medium', resolution: '320x180', code: 'mqdefault' },
    { quality: 'Default', resolution: '120x90', code: 'default' },
];

const Downloader: React.FC = () => {
    const [url, setUrl] = useState('');
    const [videoId, setVideoId] = useState<string | null>(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const extractVideoId = (inputUrl: string): string | null => {
        if (!inputUrl) return null;
        const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
        const match = inputUrl.match(regex);
        return match ? match[1] : null;
    };

    const handleFetch = useCallback(() => {
        setError('');
        setIsLoading(true);
        const id = extractVideoId(url);

        if (id) {
            setVideoId(id);
            setTimeout(() => setIsLoading(false), 500); // Simulate network delay
        } else {
            setError('Invalid or unsupported YouTube URL. Please check and try again.');
            setVideoId(null);
            setIsLoading(false);
        }
    }, [url]);

    const handleClear = () => {
        setUrl('');
        setVideoId(null);
        setError('');
        setIsLoading(false);
    };

    return (
        <section id="downloader" className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto bg-white dark:bg-dark-secondary p-6 sm:p-8 rounded-2xl shadow-xl">
                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">
                        Paste Your YouTube Link
                    </h2>
                    <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
                        Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 mb-2">
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className="flex-grow w-full px-4 py-3 text-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                        />
                        <button
                            onClick={handleFetch}
                            disabled={isLoading}
                            className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-hover disabled:bg-red-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                        >
                            {isLoading ? (
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : "Fetch"}
                        </button>
                         {videoId && (
                             <button
                                onClick={handleClear}
                                className="w-full sm:w-auto px-6 py-3 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition-colors"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                    {error && <p className="text-red-500 text-center mt-4">{error}</p>}
                </div>
                
                {videoId && (
                    <div className="mt-12">
                        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Available Thumbnails</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {THUMBNAIL_QUALITIES.map((thumb) => (
                                <ThumbnailCard key={thumb.code} videoId={videoId} thumbnail={thumb} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Downloader;
