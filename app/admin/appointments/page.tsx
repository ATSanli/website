'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { formatDateTime } from '@/lib/utils';

interface Appointment {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  productInterest: string;
  preferredDate: string;
  preferredTime: string;
  status: string;
  createdAt: string;
}

const statusOptions = [
  'New',
  'Contacted',
  'Appointment Confirmed',
  'Measurement Done',
  'Quote Sent',
  'Completed',
  'Cancelled',
];

const statusStyles: Record<string, string> = {
  New: 'bg-[#082A55] text-white',
  Contacted: 'bg-[#C99A3E] text-white',
  'Appointment Confirmed': 'bg-green-100 text-green-700',
  'Measurement Done': 'bg-blue-100 text-blue-700',
  'Quote Sent': 'bg-purple-100 text-purple-700',
  Completed: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function AppointmentsList() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);

  const fetchAppointments = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const url = statusFilter
        ? `/api/admin/appointments?status=${encodeURIComponent(statusFilter)}`
        : '/api/admin/appointments';

      const response = await fetch(url, {
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch appointments.');
      }

      const data = await response.json();
      setAppointments(Array.isArray(data?.appointments) ? data.appointments : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load appointments.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const filteredAppointments = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    if (!keyword) return appointments;

    return appointments.filter((appointment) => {
      const fullText = [
        appointment.firstName,
        appointment.lastName,
        appointment.phone,
        appointment.email,
        appointment.city,
        appointment.productInterest,
        appointment.status,
      ]
        .join(' ')
        .toLowerCase();

      return fullText.includes(keyword);
    });
  }, [appointments, searchTerm]);

  const stats = useMemo(() => {
    return {
      total: appointments.length,
      new: appointments.filter((item) => item.status === 'New').length,
      confirmed: appointments.filter((item) => item.status === 'Appointment Confirmed').length,
      completed: appointments.filter((item) => item.status === 'Completed').length,
    };
  }, [appointments]);

  return (
    <div className="min-h-screen bg-[#F7F2EA]">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8 lg:py-10">
        {/* Header */}
        <div className="mb-8 overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="grid grid-cols-1 gap-6 p-6 md:p-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#C99A3E]">
                Lead Management
              </p>

              <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#082A55] md:text-4xl">
                Consultation Requests
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#64748B]">
                View, search, filter and manage all appointment and quote requests
                submitted from the website.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href="/admin/dashboard"
                className="rounded-full border border-[#E6E1D8] bg-[#F7F2EA] px-5 py-3 text-center text-sm font-bold text-[#082A55] transition hover:border-[#C99A3E]/60 hover:bg-white"
              >
                Dashboard
              </Link>

              <Link
                href="/admin/curtain-showcase"
                className="rounded-full border border-[#E6E1D8] bg-[#F7F2EA] px-5 py-3 text-center text-sm font-bold text-[#082A55] transition hover:border-[#C99A3E]/60 hover:bg-white"
              >
                Curtain Showcase
              </Link>

              <Link
                href="/"
                target="_blank"
                className="rounded-full border border-[#E6E1D8] bg-white px-5 py-3 text-center text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA] sm:col-span-2"
              >
                View Website
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total Requests" value={stats.total} />
          <StatCard label="New Requests" value={stats.new} />
          <StatCard label="Confirmed" value={stats.confirmed} />
          <StatCard label="Completed" value={stats.completed} />
        </div>

        {/* Controls */}
        <div className="mb-6 rounded-[2rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_18px_50px_rgba(4,27,56,0.08)]">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <label className="mb-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                Search Requests
              </label>

              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name, phone, email, city, product..."
                className="w-full rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3 text-sm font-medium text-[#082A55] outline-none transition placeholder:text-[#64748B] focus:border-[#C99A3E] focus:bg-white"
              />
            </div>

            <button
              type="button"
              onClick={fetchAppointments}
              className="rounded-full border border-[#E6E1D8] bg-white px-6 py-3 text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
            >
              Refresh
            </button>
          </div>

          {/* Status Filters */}
          <div className="mt-5 flex flex-wrap gap-2">
            <FilterButton
              active={!statusFilter}
              label="All"
              onClick={() => setStatusFilter('')}
            />

            {statusOptions.map((status) => (
              <FilterButton
                key={status}
                active={statusFilter === status}
                label={status}
                onClick={() => setStatusFilter(status)}
              />
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-4">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="h-24 animate-pulse rounded-[1.5rem] bg-white/70"
              />
            ))}
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-10 text-center shadow-[0_18px_50px_rgba(4,27,56,0.08)]">
            <p className="text-xl font-bold text-[#082A55]">
              No appointments found.
            </p>

            <p className="mt-2 text-sm text-[#64748B]">
              Try changing the status filter or search keyword.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)] lg:block">
              <table className="w-full">
                <thead className="bg-[#F7F2EA]">
                  <tr>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Preferred</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </tr>
                </thead>

                <tbody>
                  {filteredAppointments.map((appointment) => (
                    <tr
                      key={appointment.id}
                      className="border-t border-[#E6E1D8] transition hover:bg-[#F7F2EA]/55"
                    >
                      <td className="px-5 py-5">
                        <p className="font-bold text-[#082A55]">
                          {appointment.firstName} {appointment.lastName}
                        </p>

                        <p className="mt-1 text-xs font-medium text-[#64748B]">
                          Submitted {safeFormatDate(appointment.createdAt)}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        <div className="space-y-1 text-sm">
                          <a
                            href={`tel:${appointment.phone}`}
                            className="block font-bold text-[#082A55] hover:underline"
                          >
                            {appointment.phone}
                          </a>

                          <a
                            href={`mailto:${appointment.email}`}
                            className="block max-w-[190px] truncate text-[#64748B] hover:text-[#082A55] hover:underline"
                          >
                            {appointment.email}
                          </a>
                        </div>
                      </td>

                      <td className="px-5 py-5 text-sm font-semibold text-[#334155]">
                        {appointment.city || '-'}
                      </td>

                      <td className="px-5 py-5">
                        <span className="rounded-full border border-[#E6E1D8] bg-white px-3 py-1 text-xs font-bold text-[#082A55]">
                          {appointment.productInterest || 'Not specified'}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <p className="text-sm font-bold text-[#082A55]">
                          {safeFormatDate(appointment.preferredDate)}
                        </p>

                        <p className="mt-1 text-xs font-semibold text-[#64748B]">
                          {appointment.preferredTime || 'Time not selected'}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        <StatusBadge status={appointment.status} />
                      </td>

                      <td className="px-5 py-5">
                        <Link
                          href={`/admin/appointments/${appointment.id}`}
                          className="inline-flex rounded-full bg-[#082A55] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#041B38]"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="grid grid-cols-1 gap-4 lg:hidden">
              {filteredAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="rounded-[1.6rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_18px_45px_rgba(4,27,56,0.08)]"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#082A55]">
                        {appointment.firstName} {appointment.lastName}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#64748B]">
                        {appointment.city || 'No city'}
                      </p>
                    </div>

                    <StatusBadge status={appointment.status} />
                  </div>

                  <div className="space-y-3 rounded-2xl bg-[#F7F2EA] p-4">
                    <InfoRow label="Phone" value={appointment.phone} href={`tel:${appointment.phone}`} />
                    <InfoRow label="Email" value={appointment.email} href={`mailto:${appointment.email}`} />
                    <InfoRow label="Product" value={appointment.productInterest || 'Not specified'} />
                    <InfoRow
                      label="Preferred"
                      value={`${safeFormatDate(appointment.preferredDate)} / ${
                        appointment.preferredTime || 'No time'
                      }`}
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <a
                      href={`tel:${appointment.phone}`}
                      className="rounded-full border border-[#E6E1D8] bg-white px-4 py-3 text-center text-sm font-bold text-[#082A55] transition hover:bg-[#F7F2EA]"
                    >
                      Call
                    </a>

                    <Link
                      href={`/admin/appointments/${appointment.id}`}
                      className="rounded-full bg-[#082A55] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#041B38]"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function safeFormatDate(value?: string) {
  if (!value) return '-';

  try {
    return formatDateTime(value);
  } catch {
    return value;
  }
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_18px_45px_rgba(4,27,56,0.08)]">
      <p className="text-3xl font-bold tracking-[-0.04em] text-[#082A55]">
        {value}
      </p>

      <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#64748B]">
        {label}
      </p>
    </div>
  );
}

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-bold transition ${
        active
          ? 'bg-[#082A55] text-white shadow-[0_12px_25px_rgba(8,42,85,0.18)]'
          : 'border border-[#E6E1D8] bg-white text-[#082A55] hover:bg-[#F7F2EA]'
      }`}
    >
      {label}
    </button>
  );
}

function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-[0.16em] text-[#082A55]">
      {children}
    </th>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] ${
        statusStyles[status] || 'bg-slate-100 text-slate-700'
      }`}
    >
      {status || 'Unknown'}
    </span>
  );
}

function InfoRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#64748B]">
        {label}
      </p>

      {href ? (
        <a
          href={href}
          className="mt-1 block break-words text-sm font-bold text-[#082A55] hover:underline"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 break-words text-sm font-bold text-[#082A55]">
          {value}
        </p>
      )}
    </div>
  );
}