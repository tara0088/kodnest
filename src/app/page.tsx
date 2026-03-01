import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirect to the first step
  redirect('/rb/01-problem');
}