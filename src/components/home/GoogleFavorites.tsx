/** Google handles confirmation. No third-party script runs on the homepage. */
export function GoogleFavorites() {
  return (
    <div className="mt-6">
      <a
        href="https://www.google.com/preferences/favorites?q=asteriastar.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby="favorites-help"
        className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-nasa-red bg-[#fff] px-4 py-2 text-sm font-semibold text-[#15171c] hover:underline underline-offset-4"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="shrink-0">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06a6.6 6.6 0 0 1-6.16-4.56H2.18v2.84A11 11 0 0 0 12 23Z" />
          <path fill="#FBBC05" d="M5.84 14.08a6.6 6.6 0 0 1 0-4.16V7.08H2.18a11 11 0 0 0 0 9.84Z" />
          <path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1a11 11 0 0 0-9.82 6.08l3.66 2.84A6.6 6.6 0 0 1 12 5.36Z" />
        </svg>
        <span>Add AsteriaStar to favorites on Google</span>
        <span aria-hidden="true" className="text-base text-[#e00000]">↗</span>
      </a>
      <p className="mt-2 text-xs leading-relaxed text-muted" id="favorites-help">
        Confirm on Google to see more of our stories in Search.
      </p>
    </div>
  );
}
