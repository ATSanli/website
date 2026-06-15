import { z } from 'zod';

// Appointment Request Validation
export const appointmentFormSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  phone: z
    .string()
    .regex(
      /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/,
      'Invalid phone number'
    ),
  email: z.string().email('Invalid email address'),
  streetAddress: z.string().min(5, 'Please enter a valid street address'),
  city: z.string().min(2, 'Please enter a valid city'),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code'),
  preferredDate: z.string().refine((date) => {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  }, 'Please select a future date'),
  preferredTime: z.enum([
    'Morning: 9 AM – 12 PM',
    'Afternoon: 12 PM – 3 PM',
    'Evening: 3 PM – 6 PM',
    'Flexible',
  ]),
  productInterest: z.enum([
    'Blinds',
    'Shades',
    'Curtains',
    'Drapery',
    'Motorized Blinds',
    'Not Sure Yet',
  ]),
  notes: z.string().max(1000, 'Notes must be less than 1000 characters').optional(),
  honeypot: z.string().optional(),
});

export type AppointmentFormData = z.infer<typeof appointmentFormSchema>;

// Admin Login Schema
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Contact Form Schema (for contact page)
export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
