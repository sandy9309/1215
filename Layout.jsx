import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // Need to install lucide-react if not available, or I'll just use text X and = for simplicity to avoid dependency issues if I can't install it easily. Wait, I should install it or use SVG. I'll use inline SVGs to be safe and fast.

const Layout = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/quiz', label: 'Carat Quiz' },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-800">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-brand-serenity/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-rosequartz to-brand-serenity flex items-center justify-center text-white font-bold text-xs">
                                SVT
                            </div>
                            <span className="font-bold text-xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-brand-serenity to-brand-rosequartz">
                                SEVENTEEN
                            </span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-brand-serenity ${location.pathname === item.path
                                            ? 'text-brand-serenity'
                                            : 'text-gray-600'
                                        }`}
                                >
                                    {item.label}
                                    {location.pathname === item.path && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-serenity rounded-full" />
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-600 hover:text-brand-serenity focus:outline-none"
                            >
                                {isMenuOpen ? (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === item.path
                                            ? 'text-brand-serenity bg-brand-serenity/10'
                                            : 'text-gray-600 hover:text-brand-serenity hover:bg-gray-50'
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-100 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} SEVENTEEN Fan Page. Made for Carats.
                    </p>
                    <div className="mt-2 flex justify-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-brand-rosequartz"></div>
                        <div className="w-3 h-3 rounded-full bg-brand-serenity"></div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
