'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Loader2,
  Navigation,
  MessageSquare,
} from 'lucide-react';

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const contactCards = [
  {
    title: 'Store Address',
    value: '123, Main Road, Near Bus Stand, City, State — 123456',
    icon: MapPin,
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Phone Number',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    icon: Phone,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Email Address',
    value: 'info@pankajautomobiles.com',
    href: 'mailto:info@pankajautomobiles.com',
    icon: Mail,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Working Hours',
    value: 'Mon – Sat: 9:00 AM – 8:00 PM',
    icon: Clock,
    color: 'bg-purple-50 text-purple-600',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!/^[+\d\s()-]{7,16}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      toast.success('Message sent! We will get back to you soon.');
      setFormData(initialFormState);
      setErrors({});
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50">
      {/* ─── HERO BANNER ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-indigo-100 backdrop-blur-sm">
              <MessageSquare size={15} className="text-amber-300" />
              Get In Touch
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-indigo-100 sm:text-xl">
              We&apos;d love to hear from you! Visit our store or send us a message.
            </p>
          </div>
        </div>
      </section>

      {/* ─── TWO-COLUMN CONTENT ─── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* LEFT COLUMN: Contact Info Cards + Store Location Card */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Store Information</h2>
              <p className="mt-1.5 text-sm text-gray-600">
                Drop by our store for daily essentials, genuine spare parts, or vehicle servicing.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.color}`}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500">{card.title}</h3>
                      {card.href ? (
                        <a
                          href={card.href}
                          className="mt-1 block text-base font-semibold text-gray-900 transition hover:text-indigo-600"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-base font-semibold text-gray-900">{card.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Styled Store Location Card */}
            <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 text-white shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-100">
                    <Navigation size={13} />
                    Store Location
                  </span>
                  <h3 className="mt-3 text-xl font-bold">Visit Pankaj Automobiles</h3>
                  <p className="mt-1.5 text-sm text-indigo-100">
                    123, Main Road, Near Bus Stand, City, State — 123456
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-amber-300">
                  <MapPin size={24} />
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between text-xs text-indigo-100">
                  <span>Landmark</span>
                  <span className="font-semibold text-white">Near Central Bus Stand</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-indigo-100">
                  <span>Parking &amp; Service Bay</span>
                  <span className="font-semibold text-emerald-300">Available On-Site</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md sm:p-8 lg:p-10">
              <h2 className="text-2xl font-bold text-gray-900">Send Us a Message</h2>
              <p className="mt-1.5 text-sm text-gray-600">
                Have a question about a product, spare part, or vehicle service? Fill out the form
                below and we&apos;ll respond promptly.
              </p>

              {isSubmitted && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" />
                  <div className="flex-1 text-sm">
                    <p className="font-semibold">Thank you for reaching out!</p>
                    <p className="mt-0.5 text-emerald-700">
                      Your message has been received. Our team will get back to you soon.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-semibold text-emerald-700 underline hover:text-emerald-900"
                  >
                    Send another
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 ${
                        errors.name
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="rahul@example.com"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 ${
                        errors.email
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 ${
                        errors.phone
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Product inquiry or service booking"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 ${
                        errors.subject
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    className={`mt-1.5 w-full resize-y rounded-xl border px-4 py-3 text-sm text-gray-900 outline-none transition focus:ring-2 ${
                      errors.message
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-300 focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
