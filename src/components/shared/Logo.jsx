import { APP_CONFIG } from '../../config/appConfig.js';

export function Logo() {
  return (
    <div className="logo" aria-label={APP_CONFIG.productName}>
      <div className="logoMark">J</div>
      <span>{APP_CONFIG.productName}</span>
    </div>
  );
}
