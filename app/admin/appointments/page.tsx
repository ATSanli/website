"use client";

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatDateTime } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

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

const statusColors: Record<string, 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error'> = {
  'New': 'primary',
  'Contacted': 'accent',
  'Appointment Confirmed': 'success',
  'Measurement Done': 'secondary',
  'Quote Sent': 'secondary',
  'Completed': 'success',
  'Cancelled': 'error',
};

export default function AppointmentsList() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const url = statusFilter
          ? `/api/admin/appointments?status=${statusFilter}`
          : '/api/admin/appointments';
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setAppointments(data.appointments);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointments();
  }, [statusFilter]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-primary">Consultation Requests</h1>
            <Link href="/admin/dashboard">
              <Button variant="secondary" size="sm">
                Back to Dashboard
              </Button>
            </Link>
          </div>

          {/* Filter */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setStatusFilter('')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                !statusFilter
                  ? 'bg-primary text-white'
                  : 'bg-white border border-border text-primary hover:bg-background'
              }`}
            >
              All
            </button>
            {['New', 'Contacted', 'Appointment Confirmed', 'Completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  statusFilter === status
                    ? 'bg-primary text-white'
                    : 'bg-white border border-border text-primary hover:bg-background'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted">Loading appointments...</p>
          </div>
        ) : appointments.length === 0 ? (
          <Card>
            <div className="p-8 text-center">
              <p className="text-muted text-lg">No appointments found</p>
            </div>
          </Card>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold text-primary">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-primary">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-primary">City</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-primary">Product</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-primary">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-primary">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-primary">Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr key={apt.id} className="bg-white border-b border-border hover:bg-background transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-text">
                        {apt.firstName} {apt.lastName}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="text-primary hover:underline cursor-pointer">
                          <a href={`tel:${apt.phone}`}>{apt.phone}</a>
                        </p>
                        <p className="text-muted">
                          <a href={`mailto:${apt.email}`} className="hover:underline">
                            {apt.email}
                          </a>
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text">{apt.city}</td>
                    <td className="px-6 py-4 text-sm text-text">{apt.productInterest}</td>
                    <td className="px-6 py-4 text-sm text-muted">
                      {formatDateTime(apt.preferredDate)}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={statusColors[apt.status] || 'secondary'} size="sm">
                        {apt.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Link href={`/admin/appointments/${apt.id}`}>
                        <Button variant="secondary" size="sm">
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
