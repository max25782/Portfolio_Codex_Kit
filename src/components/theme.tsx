'use client';

import { useSyncExternalStore } from 'react';

import { themeKey as key } from '@/lib/theme';
const changeEvent = 'portfolio-theme-change';
type Theme = 'system' | 'dark' | 'light';

function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener('storage', listener);
  };
}

function getTheme(): Theme {
  try {
    const value = localStorage.getItem(key);
    if (value === 'light' || value === 'dark') return value;
    if (value === 'system') return 'system';
  } catch {}
  const current = document.documentElement.dataset.theme;
  return current === 'light' || current === 'dark' ? current : 'system';
}

export function Theme() {
  const theme = useSyncExternalStore(subscribe, getTheme, (): Theme => 'system');
  return <select className="theme-control" aria-label="Color theme" value={theme} onChange={(event) => {
    const value = event.currentTarget.value;
    if (value === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    try { localStorage.setItem(key, value); } catch {}
    window.dispatchEvent(new Event(changeEvent));
  }}>
    <option value="system">System</option>
    <option value="dark">Dark</option>
    <option value="light">Light</option>
  </select>;
}
