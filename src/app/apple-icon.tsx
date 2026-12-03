import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: '#0B0F16', color: '#82B3FF', fontSize: 84, fontWeight: 700, borderBottom: '10px solid #82B3FF' }}>
      MS
    </div>,
    { ...size },
  );
}
