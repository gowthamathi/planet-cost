import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-secondary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">🌍</span>
            <span className="text-sm text-text-secondary">
              Planet Cost — If convenience had a bill, here it is.
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/methodology"
              className="text-xs text-text-muted hover:text-text-secondary transition-colors"
            >
              Methodology
            </Link>
            <Link
              href="/about"
              className="text-xs text-text-muted hover:text-text-secondary transition-colors"
            >
              About
            </Link>
          </nav>
        </div>
        <p className="text-xs text-text-muted mt-4 text-center sm:text-left">
          Not financial advice. Not legal advice. Not a guilt trip. Just data,
          honestly presented.
        </p>
      </div>
    </footer>
  );
}
