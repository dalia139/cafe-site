import React from "react";

// Keeps one broken section from blanking the whole page. A runtime error in a
// single component used to unmount the entire app and leave a white screen.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error(`[${this.props.name || "section"}]`, error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          data-error-boundary={this.props.name || "section"}
          className="mx-auto my-6 max-w-2xl rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900"
        >
          <p className="font-semibold">
            {this.props.name ? `The "${this.props.name}" section` : "This part of the page"} could not load.
          </p>
          <p className="mt-1 break-words opacity-80">
            {String(this.state.error && this.state.error.message)}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
