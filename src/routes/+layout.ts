export const prerender = true;
export const trailingSlash = 'always';

// FORMER METHOD OF REDIRECTION
// however this loads for every page.  
// Instead created a catch-all route /[..path]/
// uncomment if that doesn't work for SSG


// import { redirect } from "@sveltejs/kit";
// import { APP_REDIRECTS } from "../lib/redirects";
// export async function load({ url }) {
//     const pathname = url.pathname;
//     if (APP_REDIRECTS.hasOwnProperty(pathname)) {
//         return redirect(308, (APP_REDIRECTS as any)[pathname]);
//     }
// }