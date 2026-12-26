/**
 * Sign-up is open. People can create a workspace from /signup and every public
 * CTA. Set NEXT_PUBLIC_SIGNUP_OPEN=false to close sign up again: /signup then
 * redirects to /waitlist, CTAs use waitlist copy, and Google sign-up is hidden.
 * Invite links (`/signup?invite=…`) always open the sign-up form.
 */
export const SIGNUP_OPEN = process.env.NEXT_PUBLIC_SIGNUP_OPEN !== 'false'

/**
 * Dashboard Directory stays closed until the provider catalogue is confirmed.
 * Set NEXT_PUBLIC_DIRECTORY_LIVE=true to restore search and the live directory.
 */
export const DIRECTORY_COMING_SOON = process.env.NEXT_PUBLIC_DIRECTORY_LIVE !== 'true'

/** Values the ported designs read as `{{ launch.* }}` (see scripts/dc-port/patches.mjs). */
export const LAUNCH = SIGNUP_OPEN
  ? {
      open: true,
      href: 'Relay%20Sign%20Up.dc.html',
      navCta: 'Sign up',
      loginCta: 'Sign up',
      startFree: 'Start for free',
      seeAll: 'Sign up free to see them all.',
    }
  : {
      open: false,
      href: 'Relay%20Waitlist.dc.html',
      navCta: 'Join waitlist',
      loginCta: 'Join the waitlist',
      startFree: 'Join the waitlist',
      seeAll: 'Join the waitlist to see them all.',
    }
