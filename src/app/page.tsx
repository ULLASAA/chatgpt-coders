import {redirect} from 'next/navigation';

// This page only redirects to the home page with the default locale.
export default function RootPage() {
  redirect('/home');
}
