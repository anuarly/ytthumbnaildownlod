
import React, { useState } from 'react';
import { Thumbnail } from '../types';

interface ThumbnailCardProps {
    videoId: string;
    thumbnail: Thumbnail;
    index: number;
}

const ThumbnailCard: React.FC<ThumbnailCardProps> = ({ videoId, thumbnail, index }) => {
    const imageUrl = `https://i.ytimg.com/vi/${videoId}/${thumbnail.code}.jpg`;
    const [isDownloading, setIsDownloading] = useState(false);
    const [imageError, setImageError] = useState(false);

    const handleDownload = async () => {
        setIsDownloading(true);
        try {
            const response = await fetch(imageUrl);
            if (!response.ok) {
                throw new Error('Image not found');
            }
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `yt-thumbnail-${videoId}-${thumbnail.quality.toLowerCase()}.jpg`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            alert(`Could not download ${thumbnail.quality} thumbnail. It might not be available for this video.`);
        } finally {
            setIsDownloading(false);
        }
    };
    
    const handleImageError = () => {
        setImageError(true);
    };

    const animationDelay = `${index * 75}ms`;

    if (imageError) {
        return null; // Don't render a card if the image doesn't exist
    }

    return (
        <div 
            className="bg-white dark:bg-dark-secondary rounded-lg shadow-md p-4 flex flex-col text-center transition-transform transform hover:-translate-y-1 opacity-0 animate-fade-in"
            style={{ animationFillMode: 'forwards', animationDelay }}
        >
            <style>
                {`
                    @keyframes fade-in {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fade-in {
                        animation-name: fade-in;
                        animation-duration: 0.5s;
                        animation-timing-function: ease-out;
                    }
                `}
            </style>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white">{thumbnail.quality}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{thumbnail.resolution}</p>
            <div className="w-full aspect-video bg-gray-200 dark:bg-gray-700 rounded-md mb-4 overflow-hidden">
                <img src={imageUrl} alt={`${thumbnail.quality} thumbnail`} className="w-full h-full object-cover" onError={handleImageError} />
            </div>
            <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full mt-auto px-4 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-hover disabled:bg-red-300 transition-colors"
            >
                {isDownloading ? 'Downloading...' : 'Download'}
            </button>
        </div>
    );
};

export default ThumbnailCard;
