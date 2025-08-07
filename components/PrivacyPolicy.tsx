
import React from 'react';

const PrivacyPolicy: React.FC = () => {
    return (
        <section id="privacy-policy" className="py-16 bg-white dark:bg-dark-secondary">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6 text-center">Privacy Policy</h2>
                    <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                        <p><strong>Last updated: [August 6, 2025]</strong></p>
                        <p>
                            Welcome to ytthumbnaildownlod.com. We respect your privacy and are committed to protecting it. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
                        </p>
                        
                        <h3 className="font-bold mt-6">1. Information We Collect</h3>
                        <p>
                            We do not collect any personal information from you, such as your name, email address, or IP address. Our service is designed to be used anonymously. The only data we process is the YouTube URL you provide to fetch the thumbnail, which is not stored.
                        </p>

                        <h3 className="font-bold mt-6">2. Cookies and Tracking Technologies</h3>
                        <p>
                            We may use cookies from third-party partners like Google AdSense for advertising purposes. These cookies are used to serve ads based on a user's prior visits to your website or other websites. You can opt out of personalized advertising by visiting Ads Settings.
                        </p>
                        
                        <h3 className="font-bold mt-6">3. How We Use Your Information</h3>
                        <p>
                            Since we do not collect personal information, we do not use it. The YouTube URL you enter is used only for the single purpose of retrieving the publicly available thumbnail from YouTube's servers.
                        </p>

                        <h3 className="font-bold mt-6">4. Third-Party Services</h3>
                        <p>
                           Our website may contain links to other websites. We are not responsible for the privacy practices of other websites. We encourage you to be aware when you leave our site and to read the privacy statements of each and every website that collects personally identifiable information. This Privacy Policy applies solely to information collected by this Website.
                        </p>
                        
                        <h3 className="font-bold mt-6">5. Changes to This Privacy Policy</h3>
                        <p>
                            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
                        </p>
                        
                        <h3 className="font-bold mt-6">6. Contact Us</h3>
                        <p>
                            If you have any questions about this Privacy Policy, please <a href="#contact" className="text-primary hover:underline">contact us</a>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrivacyPolicy;
