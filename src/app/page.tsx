import {redirect} from 'next/navigation';

// This page only redirects to the rent page with the default locale.
export default function RootPage() {
  redirect('/rent');
}
