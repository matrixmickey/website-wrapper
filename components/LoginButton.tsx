"use client";

export default function LoginButton() {
  return (
    // Plain <a>, not <Link>: /auth/login is an Auth0 route handler, not a Next.js page.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/auth/login"
      // Read the path at click time: Wrapper updates the URL with history.replaceState
      // when the user switches apps, so this returns them to the app they were viewing.
      onClick={(e) => {
        e.currentTarget.href = `/auth/login?returnTo=${encodeURIComponent(window.location.pathname)}`;
      }}
      className="button login"
    >
      Log In
    </a>
  );
}
