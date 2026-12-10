import { useEffect, useState } from 'react';
import {
  accept,
  analyticsConfigured,
  decline,
  getConsent,
  subscribe,
} from '../lib/analytics.js';

export default function Consent({ open, onClose }) {
  const [consent, setConsent] = useState(() => getConsent());

  useEffect(() => subscribe(() => setConsent(getConsent())), []);

  if (!analyticsConfigured) return null;
  if (consent !== null && !open) return null;

  const choose = (fn) => {
    fn();
    if (onClose) onClose();
  };

  return (
    <aside className="consent" role="dialog" aria-label="Analytics preferences">
      <p>
        Optional page-view analytics (Google Analytics 4) are off by default. Allow anonymous
        route and link metrics?
      </p>
      <div className="cta">
        <button type="button" className="btn sm" onClick={() => choose(accept)}>
          Allow
        </button>
        <button type="button" className="btn sm ghost" onClick={() => choose(decline)}>
          Decline
        </button>
      </div>
    </aside>
  );
}