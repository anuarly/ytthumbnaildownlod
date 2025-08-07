
import React from 'react';

const ThumbnailSkeleton: React.FC = () => {
    return (
        <div className="bg-white dark:bg-dark-secondary rounded-lg shadow-md p-4 flex flex-col text-center animate-pulse">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-md w-3/4 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-1/2 mx-auto mb-4"></div>
            <div className="w-full aspect-video bg-gray-300 dark:bg-gray-700 rounded-md mb-4"></div>
            <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded-md w-full mt-auto"></div>
        </div>
    );
};

export default ThumbnailSkeleton;
