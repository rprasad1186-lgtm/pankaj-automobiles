'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import {
  Package,
  Wrench,
  ShoppingCart,
  CalendarCheck,
  IndianRupee,
  Plus,
  ArrowRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';

const ORDER_STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-indigo-100 text-indigo-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

const BOOKING_STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  'in-progress': 'bg-indigo-100 text-indigo-800',
  completed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

function StatusBadge({ status, styleMap }) {
  const normalized = String(status || 'pending').toLowerCase();
  const classes = styleMap[normalized] || 'bg-gray-100 text-gray-800';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${classes}`}
    >
      {normalized}
    </span>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    productsCount: 0,
    servicesCount: 0,
    ordersCount: 0,
    bookingsCount: 0,
    totalRevenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const [productsRes, servicesRes, ordersRes, bookingsRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/services'),
          fetch('/api/orders'),
          fetch('/api/bookings'),
        ]);

        const [productsData, servicesData, ordersData, bookingsData] =
          await Promise.all([
            productsRes.json(),
            servicesRes.json(),
            ordersRes.json(),
            bookingsRes.json(),
          ]);

        if (!isMounted) return;

        const products = Array.isArray(productsData?.products)
          ? productsData.products
          : [];
        const services = Array.isArray(servicesData?.services)
          ? servicesData.services
          : [];
        const orders = Array.isArray(ordersData?.orders) ? ordersData.orders : [];
        const bookings = Array.isArray(bookingsData?.bookings)
          ? bookingsData.bookings
          : [];

        const totalRevenue = orders
          .filter((order) => String(order.status || '').toLowerCase() !== 'cancelled')
          .reduce((sum, order) => sum + (Number(order.totalAmount) || 0), 0);

        setStats({
          productsCount: products.length,
          servicesCount: services.length,
          ordersCount: orders.length,
          bookingsCount: bookings.length,
          totalRevenue,
        });

        setRecentOrders(orders.slice(0, 5));
        setRecentBookings(bookings.slice(0, 5));
      } catch (err) {
        if (!isMounted) return;
        setError(err?.message || 'Failed to load dashboard data.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      isMounted = false;
    };
  }, []);

  const statCards = [
    {
      label: 'Total Products',
      value: stats.productsCount,
      icon: Package,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Total Services',
      value: stats.servicesCount,
      icon: Wrench,
      iconBg: 'bg-purple-50 text-purple-600',
    },
    {
      label: 'Total Orders',
      value: stats.ordersCount,
      icon: ShoppingCart,
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Total Bookings',
      value: stats.bookingsCount,
      icon: CalendarCheck,
      iconBg: 'bg-teal-50 text-teal-600',
    },
    {
      label: 'Total Revenue',
      value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <AdminShell>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header & Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
              Overview of Pankaj Automobiles products, services, orders, and bookings.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add New Product
            </Link>
            <Link
              href="/admin/services/new"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add New Service
            </Link>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-3" />
            <p className="text-sm">Fetching store metrics...</p>
          </div>
        ) : (
          <>
            {/* Summary Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex items-center gap-4"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {card.label}
                      </p>
                      <p className="text-xl font-bold text-gray-900 mt-1 truncate">
                        {card.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Recent Orders & Recent Bookings */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="text-base font-semibold text-gray-900">
                    Recent Orders
                  </h2>
                  <Link
                    href="/admin/orders"
                    className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    View all
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {recentOrders.length === 0 ? (
                  <div className="p-8 text-center text-sm text-gray-500">
                    No orders placed yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                          <th className="px-6 py-3 font-medium">Customer</th>
                          <th className="px-6 py-3 font-medium">Amount</th>
                          <th className="px-6 py-3 font-medium">Status</th>
                          <th className="px-6 py-3 font-medium">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {recentOrders.map((order) => (
                          <tr key={order._id} className="hover:bg-gray-50">
                            <td className="px-6 py-3.5">
                              <p className="font-medium text-gray-900">
                                {order.customerName}
                              </p>
                              <p className="text-xs text-gray-500">{order.email}</p>
                            </td>
                            <td className="px-6 py-3.5 font-semibold text-gray-900">
                              ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
                            </td>
                            <td className="px-6 py-3.5">
                              <StatusBadge
                                status={order.status}
                                styleMap={ORDER_STATUS_STYLES}
                              />
                            </td>
                            <td className="px-6 py-3.5 text-gray-500 whitespace-nowrap">
                              {order.createdAt
                                ? new Date(order.createdAt).toLocaleDateString('en-IN')
                                : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Recent Bookings */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="text-base font-semibold text-gray-900">
                    Recent Bookings
                  </h2>
                  <Link
                    href="/admin/bookings"
                    className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    View all
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {recentBookings.length === 0 ? (
                  <div className="p-8 text-center text-sm text-gray-500">
                    No service bookings yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                          <th className="px-6 py-3 font-medium">Customer</th>
                          <th className="px-6 py-3 font-medium">Service</th>
                          <th className="px-6 py-3 font-medium">Status</th>
                          <th className="px-6 py-3 font-medium">Schedule</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {recentBookings.map((booking) => (
                          <tr key={booking._id} className="hover:bg-gray-50">
                            <td className="px-6 py-3.5">
                              <p className="font-medium text-gray-900">
                                {booking.customerName}
                              </p>
                              <p className="text-xs text-gray-500">
                                {booking.vehicleNumber}
                              </p>
                            </td>
                            <td className="px-6 py-3.5 text-gray-700">
                              {booking.serviceName}
                            </td>
                            <td className="px-6 py-3.5">
                              <StatusBadge
                                status={booking.status}
                                styleMap={BOOKING_STATUS_STYLES}
                              />
                            </td>
                            <td className="px-6 py-3.5 text-gray-500 whitespace-nowrap">
                              {booking.preferredDate
                                ? new Date(booking.preferredDate).toLocaleDateString(
                                    'en-IN'
                                  )
                                : '—'}
                              {booking.preferredTime ? ` • ${booking.preferredTime}` : ''}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}
