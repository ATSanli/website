'use client';

import { useState } from 'react';
import DatePicker from 'react-datepicker';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { appointmentFormSchema, AppointmentFormData } from '@/lib/validations';
import { trackConsultationRequest } from '@/lib/tracking';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Card from '@/components/ui/Card';

const appointmentTimes = [
  { value: 'Preferred time', label: 'Preferred time' },
  { value: 'Morning: 9 AM – 12 PM', label: 'Morning: 9 AM – 12 PM' },
  { value: 'Afternoon: 12 PM – 3 PM', label: 'Afternoon: 12 PM – 3 PM' },
  { value: 'Evening: 3 PM – 6 PM', label: 'Evening: 3 PM – 6 PM' },
  { value: 'Flexible', label: 'Flexible' },
];

const productInterests = [
  { value: 'Product Interests', label: 'Product Interests' },
  { value: 'Blinds', label: 'Blinds' },
  { value: 'Shades', label: 'Shades' },
  { value: 'Curtains', label: 'Curtains' },
  { value: 'Drapery', label: 'Drapery' },
  { value: 'Motorized Blinds', label: 'Motorized Blinds' },
  { value: 'Not Sure Yet', label: 'Not Sure Yet' },
];

interface AppointmentFormProps {
  variant?: 'full' | 'mini' | 'hero' | 'compact';
  onSuccess?: () => void;
  submitLabel?: string;
}

export default function AppointmentForm({
  variant = 'full',
  onSuccess,
  submitLabel,
}: AppointmentFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      streetAddress: '',
      city: '',
      zipCode: '',
      preferredDate: '',
      preferredTime: 'Preferred time',
      productInterest: 'Product Interests',
      notes: '',
      honeypot: '',
    },
  });

  const isCompact =
    variant === 'mini' || variant === 'hero' || variant === 'compact';

  const parseUSDate = (value?: string | null) => {
    if (!value) return null;

    if (value.includes('/')) {
      const [month, day, year] = value.split('/').map(Number);

      if (!month || !day || !year) return null;

      const date = new Date(year, month - 1, day);
      date.setHours(0, 0, 0, 0);

      if (Number.isNaN(date.getTime())) return null;

      return date;
    }

    if (value.includes('-')) {
      const [year, month, day] = value.split('-').map(Number);

      if (!month || !day || !year) return null;

      const date = new Date(year, month - 1, day);
      date.setHours(0, 0, 0, 0);

      if (Number.isNaN(date.getTime())) return null;

      return date;
    }

    return null;
  };

  const formatUSDate = (date: Date) => {
    const cleanDate = new Date(date);
    cleanDate.setHours(0, 0, 0, 0);

    const month = String(cleanDate.getMonth() + 1).padStart(2, '0');
    const day = String(cleanDate.getDate()).padStart(2, '0');
    const year = cleanDate.getFullYear();

    return `${month}/${day}/${year}`;
  };

  const onSubmit = async (data: AppointmentFormData) => {
    if (data.honeypot) {
      setSubmitted(true);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const payload: AppointmentFormData = {
        ...data,
        lastName: data.lastName || '',
        streetAddress: data.streetAddress || '',
        city: data.city || 'Chicago',
        preferredTime: data.preferredTime || '',
        productInterest: data.productInterest || '',
        notes: data.notes || '',
      };

      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to submit appointment');
      }

      trackConsultationRequest({
        firstName: payload.firstName,
        productInterest: payload.productInterest,
        city: payload.city,
      });

      const gtag = typeof window !== 'undefined'
        ? (window as Window & typeof globalThis & {
            gtag?: (...args: unknown[]) => void;
          }).gtag
        : undefined;

      if (typeof gtag === 'function') {
        gtag('event', 'conversion', {
          send_to: 'AW-702483236/rNyDCMCDtcscEKSW_M4C',
          value: 5.0,
          currency: 'USD',
        });

        console.log('[Google Ads] Conversion sent:', 'AW-702483236/rNyDCMCDtcscEKSW_M4C');
      }

      setSubmitted(true);
      reset();
      onSuccess?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An error occurred. Please try again.'
      );
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <div className="mb-3 text-4xl">✅</div>

        <h3 className="mb-2 font-serif text-2xl font-bold text-[#082A55]">
          Thank You!
        </h3>

        <p className="mx-auto max-w-sm text-sm leading-6 text-[#64748B]">
          Your consultation request has been received. Our team will contact you
          soon.
        </p>
      </div>
    );
  }

  if (isCompact) {
    const inputClass =
      'h-9 w-full rounded-lg border border-[#E6E1D8] bg-white px-3 text-xs text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#082A55] focus:ring-2 focus:ring-[#082A55]/10';

    const selectClass =
      'h-11 w-full rounded-lg border border-[#E6E1D8] bg-white px-3 text-xs font-medium leading-normal text-[#0F172A] outline-none transition focus:border-[#082A55] focus:ring-2 focus:ring-[#082A55]/10';

    const textareaClass =
      'min-h-[54px] w-full resize-none rounded-lg border border-[#E6E1D8] bg-white px-3 py-2 text-xs text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#082A55] focus:ring-2 focus:ring-[#082A55]/10';

    const errorClass = 'mt-1 text-[10px] leading-none text-red-600';

    return (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          <div>
            <input
              {...register('firstName')}
              placeholder="Name"
              className={inputClass}
            />

            {errors.firstName?.message && (
              <p className={errorClass}>{errors.firstName.message}</p>
            )}

          </div>

          <div>
            <input
              {...register('lastName')}
              placeholder="Last Name"
              className={inputClass}
            />

            {errors.lastName?.message && (
              <p className={errorClass}>{errors.lastName.message}</p>
            )}
          </div>

          <div>
            <input
              {...register('phone')}
              type="tel"
              placeholder="Phone"
              className={inputClass}
            />

            {errors.phone?.message && (
              <p className={errorClass}>{errors.phone.message}</p>
            )}
          </div>

          <div>
            <input
              {...register('email')}
              type="email"
              placeholder="Email"
              className={inputClass}
            />

            {errors.email?.message && (
              <p className={errorClass}>{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              {...register('zipCode')}
              placeholder="ZIP Code"
              className={inputClass}
            />

            {errors.zipCode?.message && (
              <p className={errorClass}>{errors.zipCode.message}</p>
            )}
          </div>

          <div>
            <input
              {...register('streetAddress')}
              placeholder="Street Address"
              className={inputClass}
            />

            {errors.streetAddress?.message && (
              <p className={errorClass}>{errors.streetAddress.message}</p>
            )}
          </div>

          <div>
            <input
              {...register('city')}
              placeholder="City"
              className={inputClass}
            />

            {errors.city?.message && (
              <p className={errorClass}>{errors.city.message}</p>
            )}
          </div>

          <div>
            <Controller
              name="preferredDate"
              control={control}
              render={({ field }) => (
                <DatePicker
                  name={field.name}
                  selected={parseUSDate(field.value)}
                  onChange={(date: Date | null) => {
                    field.onChange(date ? formatUSDate(date) : '');
                  }}
                  onSelect={(date: Date | null) => {
                    field.onChange(date ? formatUSDate(date) : '');
                  }}
                  onBlur={field.onBlur}
                  dateFormat="MM/dd/yyyy"
                  placeholderText="MM/DD/YYYY"
                  className={inputClass}
                  wrapperClassName="w-full"
                  autoComplete="off"
                  shouldCloseOnSelect
                  showPopperArrow={false}
                  popperPlacement="bottom-start"
                  calendarStartDay={0}
                />
              )}
            />

            {errors.preferredDate?.message && (
              <p className={errorClass}>{errors.preferredDate.message}</p>
            )}
          </div>

          <div>
            <select
              {...register('preferredTime')}
              className={selectClass}
              defaultValue=""
            >
              <option value="" disabled>
                Preferred Time
              </option>

              {appointmentTimes.map((time) => (
                <option key={time.value} value={time.value}>
                  {time.label}
                </option>
              ))}
            </select>

            {errors.preferredTime?.message && (
              <p className={errorClass}>{errors.preferredTime.message}</p>
            )}
          </div>

          <div>
            <select
              {...register('productInterest')}
              className={selectClass}
              defaultValue=""
            >
              <option value="" disabled>
                Product Interest
              </option>

              {productInterests.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            {errors.productInterest?.message && (
              <p className={errorClass}>{errors.productInterest.message}</p>
            )}
          </div>

          <div>
            <textarea
              {...register('notes')}
              placeholder="Notes (optional)"
              rows={2}
              className={textareaClass}
            />
          </div>
        </div>

        <input
          {...register('honeypot')}
          type="text"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="mt-1 h-10 w-full rounded-lg bg-[#082A55] px-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-[#082A55]/20 transition hover:bg-[#041B38] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading
            ? 'Sending...'
            : typeof submitLabel === 'string'
              ? submitLabel
              : 'Request Free Quote'}
        </button>
      </form>
    );
  }

  return (
    <Card elevated>
      <div className="p-8">
        <h3 className="mb-2 text-3xl font-bold text-primary">
          Book Your Free Consultation
        </h3>

        <p className="mb-8 text-muted">
          Tell us about your project and choose your preferred appointment date.
        </p>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            {...register('firstName')}
            label="Name"
            placeholder="John"
            error={errors.firstName?.message}
          />

          <Input
            {...register('lastName')}
            label="Last Name"
            placeholder="Doe"
            error={errors.lastName?.message}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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

          <Input
            {...register('zipCode')}
            label="ZIP Code"
            placeholder="60614"
            error={errors.zipCode?.message}
          />

          <Input
            {...register('streetAddress')}
            label="Street Address"
            placeholder="123 Main Street"
            error={errors.streetAddress?.message}
          />

          <Input
            {...register('city')}
            label="City / Neighborhood"
            placeholder="Chicago"
            error={errors.city?.message}
          />

          <div>
            <label className="mb-2 block text-sm font-semibold text-primary">
              Preferred Date
            </label>

            <Controller
              name="preferredDate"
              control={control}
              render={({ field }) => (
                <DatePicker
                  name={field.name}
                  selected={parseUSDate(field.value)}
                  onChange={(date: Date | null) => {
                    field.onChange(date ? formatUSDate(date) : '');
                  }}
                  onSelect={(date: Date | null) => {
                    field.onChange(date ? formatUSDate(date) : '');
                  }}
                  onBlur={field.onBlur}
                  dateFormat="MM/dd/yyyy"
                  placeholderText="MM/DD/YYYY"
                  className="h-12 w-full rounded-lg border border-[#E6E1D8] bg-white px-4 text-sm text-[#0F172A] outline-none transition placeholder:text-[#94A3B8] focus:border-[#082A55] focus:ring-2 focus:ring-[#082A55]/10"
                  wrapperClassName="w-full"
                  autoComplete="off"
                  shouldCloseOnSelect
                  showPopperArrow={false}
                  popperPlacement="bottom-start"
                  calendarStartDay={0}
                />
              )}
            />

            {errors.preferredDate?.message && (
              <p className="mt-1 text-sm text-red-600">
                {errors.preferredDate.message}
              </p>
            )}
          </div>

          <Select
            {...register('preferredTime')}
            label="Preferred Time"
            options={appointmentTimes}
            error={errors.preferredTime?.message}
          />

          <Select
            {...register('productInterest')}
            label="What are you interested in?"
            options={productInterests}
            error={errors.productInterest?.message}
          />

          <Textarea
            {...register('notes')}
            label="Additional Notes (Optional)"
            placeholder="Tell us about your project..."
            rows={4}
          />

          <input
            {...register('honeypot')}
            type="text"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <Button type="submit" fullWidth size="lg" loading={isLoading}>
            {typeof submitLabel === 'string'
              ? submitLabel
              : 'Request Appointment'}
          </Button>
        </form>
      </div>
    </Card>
  );
}