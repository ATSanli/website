import { redirect } from 'next/navigation';

export default function AdminIndex() {
  // Server-side redirect to the admin login page
  redirect('/admin/login');
}
