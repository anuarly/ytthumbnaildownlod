
import React from 'react';

const Step: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
    <div className="flex">
        <div className="flex flex-col items-center mr-4">
            <div>
                <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-primary text-white">
                    <span className="font-bold">{number}</span>
                </div>
            </div>
            <div className="w-px h-full bg-gray-300 dark:bg-gray-600"></div>
        </div>
        <div className="pb-8">
            <p className="mb-2 text-xl font-bold text-gray-900 dark:text-white">{title}</p>
            <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </div>
    </div>
);

const HowTo: React.FC = () => {
    return (
        <section id="guide" className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">How It Works</h2>
                    <p className="text-lg text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
                        Downloading a YouTube thumbnail is as easy as 1-2-3.
                    </p>
                </div>
                <div className="max-w-2xl mx-auto">
                    <Step 
                        number="1" 
                        title="Copy YouTube URL" 
                        description="Go to YouTube, find the video you want the thumbnail from, and copy its URL from your browser's address bar."
                    />
                    <Step 
                        number="2" 
                        title="Paste the Link" 
                        description="Come back to our site and paste the copied URL into the input box at the top of the page."
                    />
                     <div className="flex">
                        <div className="flex flex-col items-center mr-4">
                            <div>
                                <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-primary text-white">
                                    <span className="font-bold">3</span>
                                </div>
                            </div>
                        </div>
                        <div className="pb-8">
                            <p className="mb-2 text-xl font-bold text-gray-900 dark:text-white">Download Your Thumbnail</p>
                            <p className="text-gray-600 dark:text-gray-400">Click 'Get Thumbnails' and we'll show you all available thumbnail sizes. Choose the one you need and click 'Download'."</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowTo;
