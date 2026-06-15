"use client";

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

interface DashboardStats {
  newRequests: number;
  todayRequests: number;
  pendingFollowUps: number;
  confirmedAppointments: number;
  completedRequests: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/admin/stats');
        if (!response.ok) {
          throw new Error('Failed to fetch stats');
        }
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load stats');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted">Loading...</p>
          </div>
        ) : stats ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              <Card>
                <div className="p-6">
                  <Badge variant="primary" className="mb-2">
                    New
                  </Badge>
                  <p className="text-3xl font-bold text-primary">{stats.newRequests}</p>
                  <p className="text-sm text-muted">New Requests</p>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <Badge variant="accent" className="mb-2">
                    Today
                  </Badge>
                  <p className="text-3xl font-bold text-accent">{stats.todayRequests}</p>
                  <p className="text-sm text-muted">Today's Requests</p>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <Badge variant="warning" className="mb-2">
                    Pending
                  </Badge>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pendingFollowUps}</p>
                  <p className="text-sm text-muted">Pending Follow-ups</p>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <Badge variant="success" className="mb-2">
                    Confirmed
                  </Badge>
                  <p className="text-3xl font-bold text-green-600">{stats.confirmedAppointments}</p>
                  <p className="text-sm text-muted">Confirmed Appointments</p>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <Badge className="mb-2">Complete</Badge>
                  <p className="text-3xl font-bold text-primary">{stats.completedRequests}</p>
                  <p className="text-sm text-muted">Completed</p>
                </div>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card elevated>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-primary mb-4">Quick Actions</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/admin/appointments" className="flex-1">
                    <Button fullWidth variant="primary">
                      View All Appointments
                    </Button>
                  </Link>
                  <Link href="/" className="flex-1">
                    <Button fullWidth variant="secondary">
                      Back to Website
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </>
        ) : null}
      </div>
    </div>
  );
}
