'use client';

import { useEffect, useMemo, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import toast from 'react-hot-toast';
import {
  CalendarCheck,
  Trash2,
  Phone,
  Car,
  Clock,
  Calendar,
  Loader2,
  FileText,
} from 'lucide-react';

const BOOKING_STATUSES = [
  'all',
  'pending',
  'confirmed',
  'completed',
  'cancelled',
];

const STATUS_BADGE_CLASSES = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch bookings');
      }
      setBookings(data.bookings || []);
    } catch (err) {
      toast.error(err.message || 'Could not load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filteredBookings = useMemo(() => {
    if (statusFilter === 'all') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      setUpdatingId(bookingId);
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update status');
      }
      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status: newStatus }
            : booking
        )
      );
      toast.success(`Booking status updated to ${newStatus}`);
    } catch (err) {
      toast.error(err.message || 'Could not update booking status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (bookingId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this booking?'
    );
    if (!confirmed) return;

    try {
      setDeletingId(bookingId);
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to delete booking');
      }
      setBookings((prev) =>
        prev.filter((booking) => booking._id !== bookingId)
      );
      toast.success('Booking deleted');
    } catch (err) {
      toast.error(err.message || 'Could not delete booking');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Service Bookings
          </h1>
          <p className="text-sm text-slate-500">
            Manage vehicle service appointments and schedules
          </p>
        </div>

        {/* Status Pills */}
        <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          {BOOKING_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
                statusFilter === status
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {loading ? (
          <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
            <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <CalendarCheck className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900">
              No bookings found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              No bookings match the selected status filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredBookings.map((booking) => {
              const badgeClass =
                STATUS_BADGE_CLASSES[booking.status] ||
                'bg-slate-100 text-slate-700 border-slate-200';

              return (
                <div
                  key={booking._id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${badgeClass}`}
                        >
                          {booking.status}
                        </span>
                        <span className="text-sm font-semibold text-indigo-600">
                          {booking.serviceName}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900">
                        {booking.customerName}
                      </h3>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          {booking.phone}
                        </span>
                        <span className="inline-flex items-center gap-1 capitalize">
                          <Car className="h-3.5 w-3.5 text-slate-400" />
                          {booking.vehicleType} •{' '}
                          <span className="font-mono font-semibold uppercase text-slate-800">
                            {booking.vehicleNumber}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {booking.preferredDate
                            ? new Date(booking.preferredDate).toLocaleDateString(
                                'en-IN',
                                {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                }
                              )
                            : 'N/A'}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {booking.preferredTime}
                        </span>
                      </div>

                      {booking.notes && (
                        <p className="mt-2 inline-flex items-start gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                          <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                          {booking.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <select
                        value={booking.status}
                        disabled={updatingId === booking._id}
                        onChange={(e) =>
                          handleStatusChange(booking._id, e.target.value)
                        }
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold capitalize text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
                      >
                        {BOOKING_STATUSES.filter((s) => s !== 'all').map(
                          (status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          )
                        )}
                      </select>

                      <button
                        type="button"
                        disabled={deletingId === booking._id}
                        onClick={() => handleDelete(booking._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
