import { Component } from 'react';

export class FirebaseErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error) {
    console.error('Application Error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F7F5] text-[#111315] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E0E3E6] rounded-xl p-8 text-center">
            <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
            <p className="mt-2 text-sm text-[#525A62] leading-relaxed">
              We hit an issue syncing with Fit Buddy. Please reload the page and try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-5 py-2.5 rounded-lg bg-[#111315] text-white text-sm font-semibold cursor-pointer min-h-[42px]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
