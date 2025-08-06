
import React from 'react';

interface AdPlaceholderProps {
    message: string;
}

const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ message }) => {
    return (
        <div className="my-8 flex items-center justify-center h-24 md:h-48 w-full bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
            <div className="text-center text-gray-400 dark:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                <p className="text-sm font-medium mt-1">{message}</p>
                <p className="text-xs">AdSense Ad Unit</p>
            </div>
        </div>
    );
};

export default AdPlaceholder;
