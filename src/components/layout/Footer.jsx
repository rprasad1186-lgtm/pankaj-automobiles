import Link from 'next/link';
import {
  Car,
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  Camera,
  MessageCircle,
  Play,
} from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Daily Products', href: '/products' },
  { name: 'Auto Products', href: '/automobiles/products' },
  { name: 'Auto Services', href: '/automobiles/services' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const services = [
  'Car Washing',
  'Car Repairing',
  'Two-Wheeler Services',
  'Auto Parts & Accessories',
];

const socialLinks = [
  { name: 'Facebook', icon: Globe, href: '#' },
  { name: 'Instagram', icon: Camera, href: '#' },
  { name: 'Twitter', icon: MessageCircle, href: '#' },
  { name: 'YouTube', icon: Play, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-500 transition-colors">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-tight">
                  Pankaj
                </span>
                <span className="text-xs font-medium text-indigo-400 leading-tight -mt-0.5">
                  Automobiles
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Your trusted partner for daily essentials and automobile services.
              Quality products, expert care, and exceptional service — all under
              one roof.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-gray-400 hover:text-indigo-400 transition-colors cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-indigo-400 shrink-0" />
                <span className="text-sm text-gray-400">
                  123, Main Road, Near Bus Stand,
                  <br />
                  City, State — 123456
                </span>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@pankajautomobiles.com"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  info@pankajautomobiles.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="text-sm text-gray-400">
                  Mon – Sat: 9:00 AM – 8:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-center text-sm text-gray-500">
            © 2024 Pankaj Automobiles. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
