import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="pt-24 min-h-screen flex items-center justify-center bg-brand-white">
      <div className="text-center px-6">
        <h1 className="text-8xl font-serif text-brand-charcoal/20 mb-4">404</h1>
        <h2 className="text-3xl font-serif text-brand-charcoal mb-6">Page Not Found</h2>
        <p className="text-brand-grey font-light mb-10 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/" className="px-8 py-3 bg-brand-green text-white text-sm font-medium hover:bg-opacity-90 transition-all uppercase tracking-wider rounded-full">
          Return Home
        </Link>
      </div>
    </div>
  );
}
