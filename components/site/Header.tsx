'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig, navigation } from '@/lib/config';
import Button from '@/components/ui/Button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handlePhoneClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = `tel:${siteConfig.phone}`;
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container-max">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary">
              EBlind<span className="text-accent">.</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-text hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={handlePhoneClick}
              className="flex items-center text-primary hover:text-dark font-semibold transition-colors"
              title="Call us"
            >
              📞
              <span className="ml-2 hidden lg:inline">{siteConfig.phone}</span>
            </button>
            <Link href="#appointment">
              <Button size="sm">{siteConfig.primaryCTA}</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-background transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-border">
            <nav className="flex flex-col space-y-2 py-4">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-text hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col space-y-2 pt-4 border-t border-border">
              <button
                onClick={(e) => {
                  handlePhoneClick(e);
                  setIsMenuOpen(false);
                }}
                className="w-full px-4 py-2 text-left text-primary font-semibold hover:bg-background rounded transition-colors"
              >
                📞 {siteConfig.phone}
              </button>
              <Link
                href="#appointment"
                className="w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button fullWidth size="sm">
                  {siteConfig.primaryCTA}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
