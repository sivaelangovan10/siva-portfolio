import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    // Intentionally silent: the static fallback is shown instead of a broken 3D scene.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
