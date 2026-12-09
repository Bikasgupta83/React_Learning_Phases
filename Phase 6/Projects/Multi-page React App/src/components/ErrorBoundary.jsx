import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Caught by Error Boundary:", error);
    console.error("Component details:", info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
          <div className="flex w-full max-w-md flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-6 text-center shadow-sm">
            <h2 className="mb-2 text-xl font-bold text-red-700">
              Oops! Something went wrong.
            </h2>

            <p className="mb-4 text-sm text-gray-600">
              Please try again later.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition"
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

export default ErrorBoundary;