'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { appointmentFormSchema, AppointmentFormData } from '@/lib/validations';
import { trackConsultationRequest } from '@/lib/tracking';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Card from '@/components/ui/Card';

const appointmentTimes = [
  { value: 'Morning: 9 AM – 12 PM', label: 'Morning: 9 AM – 12 PM' },
  { value: 'Afternoon: 12 PM – 3 PM', label: 'Afternoon: 12 PM – 3 PM' },
  { value: 'Evening: 3 PM – 6 PM', label: 'Evening: 3 PM – 6 PM' },
  { value: 'Flexible', label: 'Flexible' },
];

const productInterests = [
  { value: 'Blinds', label: 'Blinds' },
  { value: 'Shades', label: 'Shades' },
  { value: 'Curtains', label: 'Curtains' },
  { value: 'Drapery', label: 'Drapery' },
  { value: 'Motorized Blinds', label: 'Motorized Blinds' },
  { value: 'Not Sure Yet', label: 'Not Sure Yet' },
];

interface AppointmentFormProps {
  variant?: 'full' | 'mini';
  onSuccess?: () => void;
}

export default function AppointmentForm({ variant = 'full', onSuccess }: AppointmentFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentFormSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    // Check honeypot
    if (data.honeypot) {
      setSubmitted(true);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit appointment');
      }

      // Track event
      trackConsultationRequest({
        firstName: data.firstName,
        productInterest: data.productInterest,
        city: data.city,
      });

      setSubmitted(true);
      reset();
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-3xl font-bold text-primary mb-3">Thank You!</h3>
        <p className="text-muted text-lg mb-4 max-w-md">
          Your consultation request has been received. Our team will contact you soon to confirm your appointment.
        </p>
        <p className="text-sm text-muted">
          We typically respond within 24 business hours.
        </p>
      </div>
    );
  }

  if (variant === 'mini') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            {...register('firstName')}
            placeholder="First Name"
            error={errors.firstName?.message}
          />
          <Input
            {...register('lastName')}
            placeholder="Last Name"
            error={errors.lastName?.message}
          />
        </div>
        <Input
          {...register('phone')}
          type="tel"
          placeholder="Phone Number"
          error={errors.phone?.message}
        />
        <Input
          {...register('email')}
          type="email"
          placeholder="Email"
          error={errors.email?.message}
        />
        <Button
          fullWidth
          size="lg"
          onClick={handleSubmit(onSubmit)}
          loading={isLoading}
        >
          Request Appointment
        </Button>
      </div>
    );
  }

  return (
    <Card elevated>
      <div className="p-8">
        <h3 className="text-3xl font-bold text-primary mb-2">Book Your Free Consultation</h3>
        <p className="text-muted mb-8">
          Tell us about your project and choose your preferred appointment date.
        </p>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              {...register('firstName')}
              label="First Name"
              placeholder="John"
              error={errors.firstName?.message}
            />
            <Input
              {...register('lastName')}
              label="Last Name"
              placeholder="Doe"
              error={errors.lastName?.message}
            />
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              {...register('phone')}
              label="Phone Number"
              type="tel"
              placeholder="+1 (312) 555-0123"
              error={errors.phone?.message}
            />
            <Input
              {...register('email')}
              label="Email Address"
              type="email"
              placeholder="john@example.com"
              error={errors.email?.message}
            />
          </div>

          {/* Address Fields */}
          <Input
            {...register('streetAddress')}
            label="Street Address"
            placeholder="123 Main Street"
            error={errors.streetAddress?.message}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              {...register('city')}
              label="City / Neighborhood"
              placeholder="Chicago"
              error={errors.city?.message}
            />
            <Input
              {...register('zipCode')}
              label="ZIP Code"
              placeholder="60614"
              error={errors.zipCode?.message}
            />
          </div>

          {/* Preferences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              {...register('preferredDate')}
              label="Preferred Date"
              type="date"
              error={errors.preferredDate?.message}
            />
            <Select
              {...register('preferredTime')}
              label="Preferred Time"
              options={appointmentTimes}
              error={errors.preferredTime?.message}
            />
          </div>

          {/* Product Interest */}
          <Select
            {...register('productInterest')}
            label="What are you interested in?"
            options={productInterests}
            error={errors.productInterest?.message}
          />

          {/* Notes */}
          <Textarea
            {...register('notes')}
            label="Additional Notes (Optional)"
            placeholder="Tell us about your project..."
            rows={4}
          />

          {/* Honeypot */}
          <input
            {...register('honeypot')}
            type="text"
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Submit */}
          <Button
            type="submit"
            fullWidth
            size="lg"
            loading={isLoading}
          >
            Request Appointment
          </Button>
        </form>
      </div>
    </Card>
  );
}
