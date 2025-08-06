
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Downloader from './components/Downloader';
import Features from './components/Features';
import HowTo from './components/HowTo';
import Faq from './components/Faq';
import About from './components/About';
import AdPlaceholder from './components/AdPlaceholder';
import Footer from './components/Footer';
import Legal from './components/Legal';

const App: React.FC = () => {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (savedTheme) {
            setTheme(savedTheme);
        } else if (prefersDark) {
            setTheme('dark');
        }
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header theme={theme} toggleTheme={toggleTheme} />
            <main className="flex-grow">
                <Hero />
                <div className="container mx-auto px-4">
                     <AdPlaceholder message="Top Ad Placement - High Visibility" />
                </div>
                <Downloader />
                <Features />
                <div className="container mx-auto px-4">
                     <AdPlaceholder message="Content-Integrated Ad" />
                </div>
                <HowTo />
                <Faq />
                <About />
                <Legal />
            </main>
            <Footer />
        </div>
    );
};

export default App;
