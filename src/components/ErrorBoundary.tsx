import { Component, ErrorInfo, ReactNode } from 'react';
import { INQUIRY_RECIPIENT_EMAIL } from '../utils/inquiryMailer';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Focal Point application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#050810] text-slate-950 dark:text-slate-100 p-6">
          <div className="max-w-lg w-full border border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#080D18] p-8 space-y-5">
            <p className="text-xs font-mono-tabular font-semibold text-[#14367D] dark:text-[#60A5FA]">
              FOCAL POINT PROJECTS LIMITED · RC 1033772
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              We encountered an unexpected display interruption.
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Reload the page to restore the session, or contact our Ikeja engineering desk directly at{' '}
              <a
                href={`mailto:${INQUIRY_RECIPIENT_EMAIL}`}
                className="font-semibold text-[#14367D] dark:text-[#60A5FA] underline underline-offset-4"
              >
                {INQUIRY_RECIPIENT_EMAIL}
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-xs font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
              >
                Return to Homepage
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-950 dark:hover:border-white transition-colors cursor-pointer"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
