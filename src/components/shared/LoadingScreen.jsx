import { Logo } from './Logo.jsx';

export function LoadingScreen() {
  return (
    <div className="app dark-theme loadingScreen">
      <Logo />
      <div className="loadingLine" aria-hidden="true" />
    </div>
  );
}
