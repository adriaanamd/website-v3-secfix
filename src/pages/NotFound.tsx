import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen min-h-[100dvh] bg-surface-page text-ink flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 flex items-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto w-full ledger-panel p-8 sm:p-10 space-y-6">
          <div className="text-xs font-bold uppercase tracking-wider text-faction-red">
            404 · Page not found
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink-paper uppercase">
            That page doesn&apos;t exist
          </h1>

          <p className="text-base text-ink-paper-muted leading-relaxed">
            Nothing is hosted at{" "}
            <code className="text-sm font-semibold text-ink-paper bg-surface-paper-muted px-2 py-0.5 rounded-xs border border-ink-border">
              {location.pathname}
            </code>
            . Head back to the main page or open the tutorial.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/" className="btn-command-primary">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>

            <Link to="/tutorial" className="btn-command-paper">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Open Tutorial</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
