
import React from 'react';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white dark:bg-dark-secondary rounded-lg shadow-lg p-6 text-center transition-all duration-300 hover:shadow-2xl hover:scale-105">
        <div className="mx-auto mb-4 flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
);

const Features: React.FC = () => {
    return (
        <section id="features" className="py-16 bg-white dark:bg-dark-secondary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Why Choose Our Tool?</h2>
                    <p className="text-lg text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
                        We provide a simple, powerful, and reliable service for all your thumbnail needs.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1-1m6 0l-1 1" /></svg>}
                        title="All Qualities"
                        description="Download thumbnails in all available resolutions, from Full HD (1080p) to the smallest size."
                    />
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                        title="Lightning Fast"
                        description="Our optimized tool fetches and displays thumbnails in a blink of an eye. No waiting around."
                    />
                    <FeatureCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6.364-3.636L5 12m-.707-7.071L5 6m1.636-1.929L7 5m10 0l-1.636 1.071M19 6l-.636.929M19 12l-.636.929M19 15l-.636.929M12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>}
                        title="Completely Free"
                        description="Our service is 100% free to use with no hidden costs or sign-up requirements. Just paste and download."
                    />
                </div>
            </div>
        </section>
    );
};

export default Features;
