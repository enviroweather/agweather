import { error, redirect } from '@sveltejs/kit';
import { APP_REDIRECTS  } from '$lib/redirects.js';
import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = ({ url }) => {
  // Strip trailing slash (except root) so /old-about/ matches /old-about
  const pathname = url.pathname.replace(/\/$/, '') || '/';
  const destination = APP_REDIRECTS[pathname];

  if (destination) {
    redirect(308, destination);
  }

  error(404, 'Not found');
};