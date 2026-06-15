"use client";

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { formatDateTime } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

interface AppointmentDetail {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  streetAddress: string;
  city: string;
  zipCode: string;
  preferredDate: string;
  preferredTime: string;
  productInterest: string;
  notes?: string;
  internalNote?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const statusOptions = [
  { value: 'New', label: 'New' },
  { value: 'Contacted', label: 'Contacted' },
  { value: 'Appointment Confirmed', label: 'Appointment Confirmed' },
  { value: 'Measurement Done', label: 'Measurement Done' },
  { value: 'Quote Sent', label: 'Quote Sent' },
  { value: 'Completed', label: 'Completed' },
  { value: 'Cancelled', label: 'Cancelled' },
];

export default function AppointmentDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [appointment, setAppointment] = useState<AppointmentDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [internalNote, setInternalNote] = useState('');

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const response = await fetch(`/api/admin/appointments/${id}`);
        if (!response.ok) throw new Error('Not found');
        const data = await response.json();
        setAppointment(data);
        setStatus(data.status);
        setInternalNote(data.internalNote || '');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchAppointment();
  }, [id]);

  const handleSave = async () => {
    if (!appointment) return;

    setIsSaving(true);
    try {
      const response = await fetch(`/api/admin/appointments/${appointment.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, internalNote }),
      });

      if (!response.ok) throw new Error('Failed to update');
      alert('Appointment updated successfully');
    } catch (error) {
      alert('Failed to update appointment');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCall = () => {
    if (appointment) {
      window.location.href = `tel:${appointment.phone}`;
    }
  };

  const handleEmail = () => {
    if (appointment) {
      window.location.href = `mailto:${appointment.email}`;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Appointment not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-primary">
              {appointment.firstName} {appointment.lastName}
            </h1>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => router.back()}
            >
              Back
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8 space-y-6">
        {/* Quick Actions */}
        <div className="flex gap-2 flex-wrap">
          <Button size="sm" onClick={handleCall}>
            📞 Call
          </Button>
          <Button size="sm" variant="secondary" onClick={handleEmail}>
            ✉️ Email
          </Button>
        </div>

        {/* Customer Information */}
        <Card elevated>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-primary mb-4">Customer Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted mb-1">Full Name</p>
                <p className="font-semibold text-text">
                  {appointment.firstName} {appointment.lastName}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted mb-1">Phone</p>
                <p className="font-semibold">
                  <a href={`tel:${appointment.phone}`} className="text-primary hover:underline">
                    {appointment.phone}
                  </a>
                </p>
              </div>

              <div>
                <p className="text-sm text-muted mb-1">Email</p>
                <p className="font-semibold">
                  <a href={`mailto:${appointment.email}`} className="text-primary hover:underline">
                    {appointment.email}
                  </a>
                </p>
              </div>

              <div>
                <p className="text-sm text-muted mb-1">City</p>
                <p className="font-semibold text-text">{appointment.city}</p>
              </div>

              <div className="md:col-span-2">
                <p className="text-sm text-muted mb-1">Address</p>
                <p className="font-semibold text-text">
                  {appointment.streetAddress}, {appointment.city} {appointment.zipCode}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Consultation Details */}
        <Card elevated>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-primary mb-4">Consultation Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted mb-1">Product Interest</p>
                <p className="font-semibold text-text">{appointment.productInterest}</p>
              </div>

              <div>
                <p className="text-sm text-muted mb-1">Preferred Date</p>
                <p className="font-semibold text-text">{new Date(appointment.preferredDate).toLocaleDateString()}</p>
              </div>

              <div>
                <p className="text-sm text-muted mb-1">Preferred Time</p>
                <p className="font-semibold text-text">{appointment.preferredTime}</p>
              </div>

              <div>
                <p className="text-sm text-muted mb-1">Request Date</p>
                <p className="font-semibold text-text">{formatDateTime(appointment.createdAt)}</p>
              </div>
            </div>

            {appointment.notes && (
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted mb-2">Customer Notes</p>
                <p className="text-text italic">{appointment.notes}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Status & Internal Notes */}
        <Card elevated>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-primary mb-4">Admin Notes</h2>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-text mb-2 block">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {statusOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-text mb-2 block">Internal Notes</label>
                <textarea
                  value={internalNote}
                  onChange={(e) => setInternalNote(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                  placeholder="Add internal notes here..."
                />
              </div>

              <Button
                fullWidth
                onClick={handleSave}
                loading={isSaving}
              >
                Save Changes
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
