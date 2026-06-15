'use client';

import Link from 'next/link';
import { siteConfig } from '@/lib/config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="container-max py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">{siteConfig.brandName}</h3>
            <p className="opacity-80 text-sm leading-relaxed">
              Premium window treatments with personalized service and professional installation in
              Chicago and surrounding areas.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blinds" className="opacity-80 hover:opacity-100 transition">
                  Blinds
                </Link>
              </li>
              <li>
                <Link href="/shades" className="opacity-80 hover:opacity-100 transition">
                  Shades
                </Link>
              </li>
              <li>
                <Link href="/curtains" className="opacity-80 hover:opacity-100 transition">
                  Curtains
                </Link>
              </li>
              <li>
                <Link href="/drapery" className="opacity-80 hover:opacity-100 transition">
                  Drapery
                </Link>
              </li>
              <li>
                <Link href="/motorization" className="opacity-80 hover:opacity-100 transition">
                  Motorization
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="opacity-80 hover:opacity-100 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="opacity-80 hover:opacity-100 transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="opacity-80 hover:opacity-100 transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="opacity-70 text-xs uppercase tracking-wide">Phone</p>
                <a href={`tel:${siteConfig.phone}`} className="font-semibold hover:opacity-80">
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <p className="opacity-70 text-xs uppercase tracking-wide">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="font-semibold hover:opacity-80">
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <p className="opacity-70 text-xs uppercase tracking-wide">Location</p>
                <p className="font-semibold">{siteConfig.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="container-max py-6 flex flex-col md:flex-row items-center justify-between text-sm opacity-70">
          <p>
            © {currentYear} {siteConfig.businessName}. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:opacity-100">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:opacity-100">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
