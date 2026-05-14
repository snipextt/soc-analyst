import { NavigateToSignIn } from '@wacht/nextjs';
import { auth } from '@wacht/nextjs/server';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Home() {
  const wacht = auth(await headers());

  if (!wacht.isAuthenticated || !wacht.userId) {
    return <NavigateToSignIn />;
  }

  redirect('/soc');
}
