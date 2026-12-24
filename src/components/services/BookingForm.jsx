'use client';

import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Loader2,
  Car,
  User,
  Mail,
  Phone,
  FileText,
  Hash,
  RotateCcw,
} from 'lucide-react';

const TIME_SLOTS = [
  '09:00 AM - 11:00 AM',
  '11:00 AM - 01:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
];

export default function BookingForm({ service }) {
  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  const defaultVehicleType =
    service?.serviceType === 'two-wheeler' ? 'two-wheeler' : 'car';

  const getInitialState = () => ({
    customerName: '',
    email: '',
    phone: '',
    serviceId: service?._id || '',
    serviceName: service?.name || '',
    vehicleType: defaultVehicleType,
    vehicleNumber: '',
    preferredDate: today,
    preferredTime: TIME_SLOTS[0],
    notes: '',
  });

  const [formData, setFormData] = useState(getInitialState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookingResult, setBookingResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'vehicleNumber' ? value.toUpperCase() : value,
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const digitsOnlyPhone = formData.phone.replace(/\D/g, '');
    if (digitsOnlyPhone.length < 10) {
      const msg = 'Please enter a valid phone number with at least 10 digits.';
      setError(msg);
      toast.error(msg);
      return;
    }

    if (!formData.serviceName.trim()) {
      const msg = 'Please specify the service name.';
      setError(msg);
      toast.error(msg);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        serviceId: service?._id || formData.serviceId || undefined,
        serviceName: service?.name || formData.serviceName.trim(),
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to create booking.');
      }

      const createdBooking = data.booking || data;
      setBookingResult(createdBooking);
      toast.success('Service booked successfully!');
    } catch (err) {
      const msg = err.message || 'Something went wrong while booking.';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setBookingResult(null);
    setError('');
    setFormData(getInitialState());
  };

  if (bookingResult) {
    const confirmedDate = bookingResult.preferredDate
      ? new Date(bookingResult.preferredDate).toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : formData.preferredDate;

    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Booking Confirmed!</h3>
          <p className="mt-1 text-sm text-slate-600">
            We have received your service request at Pankaj Automobiles.
          </p>
        </div>

        <div className="mb-6 space-y-3 rounded-xl bg-slate-50 p-4 text-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Booking ID</span>
            <span className="font-mono font-semibold text-slate-900">
              {bookingResult._id || 'Confirmed'}
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Service</span>
            <span className="font-semibold text-slate-900">
              {bookingResult.serviceName || formData.serviceName}
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Vehicle</span>
            <span className="font-semibold text-slate-900">
              {bookingResult.vehicleNumber || formData.vehicleNumber} (
              {(bookingResult.vehicleType || formData.vehicleType) === 'two-wheeler'
                ? 'Two-Wheeler'
                : 'Car'}
              )
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Preferred Date</span>
            <span className="font-semibold text-slate-900">{confirmedDate}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Time Slot</span>
            <span className="font-semibold text-slate-900">
              {bookingResult.preferredTime || formData.preferredTime}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBookAnother}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700"
        >
          <RotateCcw className="h-4 w-4" />
          Book Another
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-slate-900">Book This Service</h3>
        <p className="mt-1 text-sm text-slate-600">
          {service?.name
            ? `Schedule "${service.name}" at your preferred date and time.`
            : 'Fill in your vehicle and contact details to schedule a service.'}
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!service?.name && (
          <div>
            <label
              htmlFor="serviceName"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Service Name *
            </label>
            <input
              id="serviceName"
              name="serviceName"
              type="text"
              required
              value={formData.serviceName}
              onChange={handleChange}
              placeholder="e.g. Full Foam Car Wash"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="customerName"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <User className="h-4 w-4 text-slate-400" />
            Full Name *
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            required
            value={formData.customerName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Mail className="h-4 w-4 text-slate-400" />
              Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Phone className="h-4 w-4 text-slate-400" />
              Phone Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              minLength={10}
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="vehicleType"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Car className="h-4 w-4 text-slate-400" />
              Vehicle Type *
            </label>
            <select
              id="vehicleType"
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              <option value="car">Car (4-Wheeler)</option>
              <option value="two-wheeler">Two-Wheeler (Bike / Scooter)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="vehicleNumber"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Hash className="h-4 w-4 text-slate-400" />
              Vehicle Number *
            </label>
            <input
              id="vehicleNumber"
              name="vehicleNumber"
              type="text"
              required
              value={formData.vehicleNumber}
              onChange={handleChange}
              placeholder="MH 12 AB 1234"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm uppercase text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferredDate"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Calendar className="h-4 w-4 text-slate-400" />
              Preferred Date *
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              required
              min={today}
              value={formData.preferredDate}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="preferredTime"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Clock className="h-4 w-4 text-slate-400" />
              Preferred Time *
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="notes"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700"
          >
            <FileText className="h-4 w-4 text-slate-400" />
            Additional Notes (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any specific issue, pickup request, or instructions..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Confirming Booking...
            </>
          ) : (
            'Confirm Service Booking'
          )}
        </button>
      </form>
    </div>
  );
}
