'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';

interface DashboardStats {
  newRequests: number;
  todayRequests: number;
  pendingFollowUps: number;
  confirmedAppointments: number;
  completedRequests: number;
}

const defaultStats: DashboardStats = {
  newRequests: 0,
  todayRequests: 0,
  pendingFollowUps: 0,
  confirmedAppointments: 0,
  completedRequests: 0,
};

export default function AdminDashboard() {
  const router = useRouter();

  const [stats, setStats] = useState<DashboardStats>(defaultStats);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalRequests = useMemo(() => {
    return (
      stats.newRequests +
      stats.todayRequests +
      stats.pendingFollowUps +
      stats.confirmedAppointments +
      stats.completedRequests
    );
  }, [stats]);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/admin/stats', {
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch dashboard stats.');
        }

        const data = await response.json();

        setStats({
          newRequests: Number(data?.newRequests) || 0,
          todayRequests: Number(data?.todayRequests) || 0,
          pendingFollowUps: Number(data?.pendingFollowUps) || 0,
          confirmedAppointments: Number(data?.confirmedAppointments) || 0,
          completedRequests: Number(data?.completedRequests) || 0,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F2EA]">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8 lg:py-10">
        {/* Top Header */}
        <div className="mb-8 overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="grid grid-cols-1 gap-6 p-6 md:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#C99A3E]">
                EBlind Store Admin
              </p>

              <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#082A55] md:text-4xl">
                Admin Dashboard
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#64748B]">
                Manage appointment requests, homepage curtain showcase content,
                and quickly access all important admin areas from one place.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href="/"
                target="_blank"
                className="rounded-full border border-[#E6E1D8] bg-[#F7F2EA] px-5 py-3 text-center text-sm font-bold text-[#082A55] transition hover:border-[#C99A3E]/60 hover:bg-white"
              >
                View Website
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="rounded-full border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
              >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Loading */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="h-40 animate-pulse rounded-[1.5rem] bg-white/70"
              />
            ))}
          </div>
        ) : (
          <>
            {/* Main Stats */}
            <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
              <StatCard
                label="New Requests"
                value={stats.newRequests}
                tag="New"
                tone="navy"
              />

              <StatCard
                label="Today’s Requests"
                value={stats.todayRequests}
                tag="Today"
                tone="gold"
              />

              <StatCard
                label="Pending Follow-ups"
                value={stats.pendingFollowUps}
                tag="Pending"
                tone="yellow"
              />

              <StatCard
                label="Confirmed Appointments"
                value={stats.confirmedAppointments}
                tag="Confirmed"
                tone="green"
              />

              <StatCard
                label="Completed"
                value={stats.completedRequests}
                tag="Done"
                tone="slate"
              />
            </div>

            {/* Control Center */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_0.85fr]">
              {/* Admin Navigation */}
              <div className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
                <div className="border-b border-[#E6E1D8] p-6">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                    Control Center
                  </p>

                  <h2 className="text-2xl font-bold text-[#082A55]">
                    Admin Shortcuts
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    Use these shortcuts to manage the website from one central
                    dashboard.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2">
                  <AdminShortcut
                    href="/admin/appointments"
                    icon="📅"
                    title="Appointments"
                    description="View, filter, and manage all quote requests."
                    badge={`${stats.newRequests} new`}
                    primary
                  />

                  <AdminShortcut
                    href="/admin/curtain-showcase"
                    icon="🪟"
                    title="Curtain Showcase"
                    description="Manage homepage curtain animation images."
                    badge="Homepage"
                  />

                  <AdminShortcut
                    href="/admin/gallery"
                    icon="🖼️"
                    title="Project Gallery"
                    description="Upload and manage homepage project gallery images."
                    badge="Gallery"
                  />

                  <AdminShortcut
                    href="/admin/catalog"
                    icon="📦"
                    title="Catalog Management"
                    description="Manage product categories, product pages and images."
                    badge="Products"
                  />

                  <AdminShortcut
                    href="/#appointment"
                    icon="📝"
                    title="Quote Form"
                    description="Open the public appointment form section."
                    badge="Website"
                    external
                  />

                  <AdminShortcut
                    href="/"
                    icon="🌐"
                    title="Public Website"
                    description="Preview the live homepage experience."
                    badge="Preview"
                    external
                  />
                </div>
              </div>

              {/* Summary Panel */}
              <div className="space-y-6">
                <div className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-[#082A55] text-white shadow-[0_24px_70px_rgba(4,27,56,0.16)]">
                  <div className="p-6">
                    <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                      Business Snapshot
                    </p>

                    <h2 className="font-serif text-4xl font-bold leading-tight">
                      {totalRequests}
                    </h2>

                    <p className="mt-2 text-sm font-medium text-white/70">
                      Total dashboard activity based on current request statuses.
                    </p>

                    <div className="mt-6 space-y-3">
                      <ProgressRow
                        label="New Requests"
                        value={stats.newRequests}
                        total={Math.max(totalRequests, 1)}
                      />

                      <ProgressRow
                        label="Pending Follow-ups"
                        value={stats.pendingFollowUps}
                        total={Math.max(totalRequests, 1)}
                      />

                      <ProgressRow
                        label="Confirmed"
                        value={stats.confirmedAppointments}
                        total={Math.max(totalRequests, 1)}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_50px_rgba(4,27,56,0.08)]">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                    Recommended Next Step
                  </p>

                  <h3 className="text-xl font-bold text-[#082A55]">
                    Start with new appointment requests.
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#64748B]">
                    Check new requests first, then update follow-up and confirmed
                    appointment statuses.
                  </p>

                  <Link href="/admin/appointments" className="mt-5 block">
                    <Button fullWidth variant="primary">
                      Open Appointments
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  tag,
  tone,
}: {
  label: string;
  value: number;
  tag: string;
  tone: 'navy' | 'gold' | 'yellow' | 'green' | 'slate';
}) {
  const toneClasses = {
    navy: 'bg-[#082A55] text-white',
    gold: 'bg-[#C99A3E] text-white',
    yellow: 'bg-yellow-100 text-yellow-700',
    green: 'bg-green-100 text-green-700',
    slate: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="group rounded-[1.5rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(4,27,56,0.12)]">
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] ${toneClasses[tone]}`}
      >
        {tag}
      </span>

      <p className="mt-5 text-4xl font-bold tracking-[-0.04em] text-[#082A55]">
        {value}
      </p>

      <p className="mt-1 text-sm font-medium text-[#64748B]">{label}</p>
    </div>
  );
}

function AdminShortcut({
  href,
  icon,
  title,
  description,
  badge,
  primary = false,
  external = false,
}: {
  href: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
  primary?: boolean;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      className={`group rounded-[1.5rem] border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(4,27,56,0.12)] ${
        primary
          ? 'border-[#082A55] bg-[#082A55] text-white'
          : 'border-[#E6E1D8] bg-[#F7F2EA] hover:bg-white'
      }`}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full text-xl shadow-sm ${
            primary ? 'bg-white/15' : 'bg-white'
          }`}
        >
          {icon}
        </div>

        <span
          className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ${
            primary
              ? 'bg-[#C99A3E] text-white'
              : 'bg-white text-[#082A55]'
          }`}
        >
          {badge}
        </span>
      </div>

      <h3
        className={`text-lg font-bold ${
          primary ? 'text-white' : 'text-[#082A55]'
        }`}
      >
        {title}
      </h3>

      <p
        className={`mt-2 text-sm leading-6 ${
          primary ? 'text-white/70' : 'text-[#64748B]'
        }`}
      >
        {description}
      </p>

      <p
        className={`mt-5 text-xs font-extrabold uppercase tracking-[0.16em] ${
          primary ? 'text-[#C99A3E]' : 'text-[#C99A3E]'
        }`}
      >
        Open →
      </p>
      
    </Link>
  );
}

function ProgressRow({
  label,
  value,
  total,
}: {
  label: string;
  value: number;
  total: number;
}) {
  const width = Math.min(100, Math.round((value / total) * 100));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-white/80">{label}</span>
        <span className="font-bold text-[#C99A3E]">{value}</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[#C99A3E]"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}