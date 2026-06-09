import { Component } from 'react';
import { Logo } from './Logo.jsx';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Jolly AI render failure', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="app dark-theme loadingScreen">
          <Logo />
          <div className="fatalError">
            <h1>Jolly AI could not render this workspace.</h1>
            <p>Refresh the app. If the issue continues, capture the browser console and backend logs.</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
