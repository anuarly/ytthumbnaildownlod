
import React from 'react';

const TermsOfService: React.FC = () => {
    return (
        <section id="terms-of-service" className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6 text-center">Terms of Service</h2>
                     <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                        <p><strong>Last updated: [August 6, 2025]</strong></p>
                        <p>
                           By using the ytthumbnaildownlod.com website ("Service"), you are agreeing to be bound by the following terms and conditions ("Terms of Service").
                        </p>
                        
                        <h3 className="font-bold mt-6">1. Use of Service</h3>
                        <p>
                            Our service provides you with the technical means to download publicly available thumbnails from YouTube. You are responsible for your use of the Service and for any content you access.
                        </p>

                        <h3 className="font-bold mt-6">2. Copyright and Responsibility</h3>
                        <p>
                            YouTube thumbnails are protected by copyright and belong to their respective owners (the content creators). This service does not grant you any rights to the content. You agree not to use downloaded thumbnails for any commercial purpose without obtaining explicit permission from the copyright holder. Using copyrighted material without permission may be illegal.
                        </p>
                        
                        <h3 className="font-bold mt-6">3. Disclaimer of Warranties</h3>
                        <p>
                            The Service is provided on an "as is" and "as available" basis. ytthumbnaildownlod.com makes no warranty that the service will meet your requirements or be available on an uninterrupted, secure, or error-free basis.
                        </p>

                        <h3 className="font-bold mt-6">4. Limitation of Liability</h3>
                        <p>
                           In no event shall ytthumbnaildownlod.com be liable for any direct, indirect, incidental, special, consequential or exemplary damages, including but not limited to, damages for loss of profits, goodwill, use, data or other intangible losses, resulting from the use or the inability to use the service.
                        </p>
                        
                        <h3 className="font-bold mt-6">5. Changes to Terms</h3>
                        <p>
                            We reserve the right to modify these terms from time to time at our sole discretion. Therefore, you should review this page periodically. Your continued use of the Website or our service after any such change constitutes your acceptance of the new Terms.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TermsOfService;
