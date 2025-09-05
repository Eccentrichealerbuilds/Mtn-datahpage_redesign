import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BundleFilters from './components/BundleFilters';
import BundleGrid from './components/BundleGrid';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';
export function App() {
  return <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-yellow-50 dark:from-slate-900 dark:to-yellow-950 font-sans transition-colors duration-300">
        <Header />
        <Hero />
        <main className="container mx-auto px-4 py-8 relative z-10">
          <BundleFilters />
          <BundleGrid />
          <HowItWorks />
          <FAQ />
        </main>
        <Footer />
      </div>
    </ThemeProvider>;
}