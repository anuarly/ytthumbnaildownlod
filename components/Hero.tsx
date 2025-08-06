
import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="py-20 md:py-32 bg-white dark:bg-dark-secondary">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
                    The Ultimate YouTube Thumbnail Downloader
                </h1>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                    Instantly download any YouTube video thumbnail in Full HD (1080p), HD (720p), SD, and more. Free, fast, and no watermarks.
                </p>
                <a 
                    href="#downloader" 
                    className="inline-block bg-primary text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-primary-hover transition-transform transform hover:scale-105"
                >
                    Start Downloading Now
                </a>
            </div>
        </section>
    );
};

export default Hero;
