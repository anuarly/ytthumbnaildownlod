
import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                        About ytthumbnaildownlod.com
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                        We believe that accessing YouTube thumbnails should be simple and straightforward. ytthumbnaildownlod.com was created to provide a fast, free, and user-friendly tool for content creators, marketers, designers, and anyone who needs to quickly grab a high-quality thumbnail from a YouTube video.
                    </p>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Our mission is to maintain a reliable service that respects user privacy and provides a valuable resource to the creative community. We are not affiliated with YouTube or Google.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
