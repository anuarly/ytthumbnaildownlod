
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Downloader from './components/Downloader';
import Features from './components/Features';
import HowTo from './components/HowTo';
import Faq from './components/Faq';
import About from './components/About';
import Footer from './components/Footer';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import BackToTopButton from './components/BackToTopButton';

const App: React.FC = () => {
    const [theme, setTheme] = useState('light');
    const [page, setPage] = useState(window.location.hash || '#home');

    // Theme management effect
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
        setTheme(initialTheme);
        document.documentElement.classList.toggle('dark', initialTheme === 'dark');
        localStorage.setItem('theme', initialTheme);
    }, []);

    const toggleTheme = () => {
        setTheme(prevTheme => {
            const newTheme = prevTheme === 'light' ? 'dark' : 'light';
            document.documentElement.classList.toggle('dark', newTheme === 'dark');
            localStorage.setItem('theme', newTheme);
            return newTheme;
        });
    };

    // Page routing effect based on URL hash
    useEffect(() => {
        const handleHashChange = () => {
            setPage(window.location.hash || '#home');
            window.scrollTo(0, 0); // Scroll to top on page change
        };
        window.addEventListener('hashchange', handleHashChange);
        handleHashChange(); // Set initial page
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const renderPage = () => {
        switch(page) {
            case '#contact':
                return <Contact />;
            case '#privacy-policy':
                return <PrivacyPolicy />;
            case '#terms-of-service':
                return <TermsOfService />;
            default:
                return (
                    <>
                        <Hero />
                        <Downloader />
                        <Features />
                        <HowTo />
                        <Faq />
                        <About />
                    </>
                );
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header theme={theme} toggleTheme={toggleTheme} />
            <main className="flex-grow">
                {renderPage()}
            </main>
            <Footer />
            <BackToTopButton />
        </div>
    );
};

export default App;
