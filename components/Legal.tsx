
import React from 'react';

const Legal: React.FC = () => {
    return (
        <section id="legal" className="py-16 bg-white dark:bg-dark-secondary">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                     <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                        Legal Information
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Please review our policies to understand how we operate. For your own website, you should replace this placeholder text with your own detailed Privacy Policy and Terms of Service. Creating these pages is crucial for AdSense approval.
                    </p>
                    <div className="flex justify-center gap-4">
                        <a href="#privacy-policy" className="text-primary hover:underline">Privacy Policy (placeholder)</a>
                        <span className="text-gray-400">|</span>
                        <a href="#terms-of-service" className="text-primary hover:underline">Terms of Service (placeholder)</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Legal;
