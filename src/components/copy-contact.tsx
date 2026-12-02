'use client';

import { useState } from 'react';
import { Copy } from 'lucide-react';

export function CopyContact({ label, value }: { label: string; value: string }) {
  const [message, setMessage] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage('Copied');
    } catch {
      setMessage('Copy unavailable. Select the value to copy it.');
    }
  }

  return <div className="contact-copy">
    <button type="button" onClick={copy} className="button" aria-label={'Copy ' + label.toLowerCase()}>
      <Copy size={16} aria-hidden="true" /> Copy
    </button>
    <span role="status">{message}</span>
  </div>;
}
