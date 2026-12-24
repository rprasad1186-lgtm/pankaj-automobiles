'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Car,
  Phone,
  Mail,
  Clock,
  Search,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  Shield,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Daily Products', href: '/products/daily' },
  {
    name: 'Automobiles',
    href: '/automobiles',
    dropdown: [
      { name: 'Services', href: '/automobiles/services' },
      { name: 'Products', href: '/automobiles/products' },
    ],
  },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('daily');
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const searchInputRef = useRef(null);
  const { getCartCount } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = mounted ? getCartCount() : 0;

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu and search bar on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    const basePath =
      searchCategory === 'auto' ? '/automobiles/products' : '/products/daily';
    const targetUrl = trimmed
      ? `${basePath}?search=${encodeURIComponent(trimmed)}`
      : basePath;
    setSearchOpen(false);
    router.push(targetUrl);
  };

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top Info Bar */}
      <div className="bg-gray-900 text-gray-300 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10">
            <div className="flex items-center gap-6">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 98765 43210</span>
              </a>
              <a
                href="mailto:info@pankajautomobiles.com"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>info@pankajautomobiles.com</span>
              </a>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Mon – Sat: 9:00 AM – 8:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-lg' : 'shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-gray-900 leading-tight">
                  Pankaj
                </span>
                <span className="text-xs font-medium text-indigo-600 leading-tight -mt-0.5">
                  Automobiles
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.name} className="relative">
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      onMouseEnter={() => setDropdownOpen(true)}
                      className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive(link.href)
                          ? 'text-amber-600 bg-amber-50'
                          : 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                      }`}
                    >
                      {link.name}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Dropdown */}
                    {dropdownOpen && (
                      <div
                        onMouseLeave={() => setDropdownOpen(false)}
                        className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200"
                      >
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className={`block px-4 py-2.5 text-sm transition-colors ${
                              isActive(sub.href)
                                ? 'text-amber-600 bg-amber-50'
                                : 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? 'text-indigo-600 bg-indigo-50'
                        : 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                className={`p-2 rounded-full transition-colors ${
                  searchOpen
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
                aria-label="Search"
                aria-expanded={searchOpen}
              >
                {searchOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
              </button>

              <Link
                href="/cart"
                className="relative p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>

              <Link
                href="/admin"
                className="hidden md:flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors px-2 py-1 rounded"
                aria-label="Admin"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar Dropdown */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-gray-50/95 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                {/* Category Quick-Toggle */}
                <div className="inline-flex rounded-lg bg-gray-200/80 p-1 shrink-0 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setSearchCategory('daily')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                      searchCategory === 'daily'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Daily Products
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchCategory('auto')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                      searchCategory === 'auto'
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Auto Products
                  </button>
                </div>

                {/* Search Input & Submit */}
                <div className="relative flex-1 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search daily products, toys, umbrellas, car parts..."
                      aria-label="Search products"
                      className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm transition active:scale-95 shrink-0 ${
                      searchCategory === 'auto'
                        ? 'bg-amber-500 hover:bg-amber-600'
                        : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    Search
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-1 border-t border-gray-100 bg-gray-50">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.name}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center justify-between w-full px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? 'text-amber-600 bg-amber-100'
                        : 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                    }`}
                  >
                    {link.name}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {dropdownOpen && (
                    <div className="ml-4 mt-1 space-y-1">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                            isActive(sub.href)
                              ? 'text-amber-600 bg-amber-100'
                              : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
                          }`}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'text-indigo-600 bg-indigo-100'
                      : 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}

            {/* Mobile-only extras */}
            <div className="border-t border-gray-200 pt-3 mt-3 space-y-1">
              <Link
                href="/admin"
                className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <Shield className="w-4 h-4" />
                Admin Panel
              </Link>
            </div>

            {/* Mobile Info */}
            <div className="border-t border-gray-200 pt-3 mt-3 space-y-2 text-sm text-gray-500">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 px-3"
              >
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
              <a
                href="mailto:info@pankajautomobiles.com"
                className="flex items-center gap-2 px-3"
              >
                <Mail className="w-4 h-4" />
                info@pankajautomobiles.com
              </a>
              <div className="flex items-center gap-2 px-3">
                <Clock className="w-4 h-4" />
                Mon – Sat: 9:00 AM – 8:00 PM
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
