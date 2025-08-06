
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gray-800 dark:bg-black text-white">
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">
                     <p className="font-bold text-lg mb-2">ytthumbnaildownlod.com</p>
                     <p className="text-gray-400">
                        This site is not affiliated with YouTube or Google. All trademarks and copyrights belong to their respective owners.
                    </p>
                    <div className="flex justify-center gap-4 my-4">
                        <a href="#legal" className="text-gray-300 hover:text-white">Privacy Policy</a>
                        <a href="#legal" className="text-gray-300 hover:text-white">Terms of Service</a>
                    </div>
                    <p className="text-gray-500 text-sm">
                        &copy; {currentYear} ytthumbnaildownlod.com. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
