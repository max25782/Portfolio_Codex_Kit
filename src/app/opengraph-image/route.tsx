import { ImageResponse } from 'next/og';
import { name, role } from '@/content/profile';

export const dynamic = 'force-static';

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%', padding: 88, background: '#0B0F16', color: '#F1F5F9', borderBottom: '12px solid #82B3FF' }}>
      <div style={{ fontSize: 76, fontWeight: 700 }}>{name}</div>
      <div style={{ fontSize: 42, color: '#82B3FF', marginTop: 20 }}>{role}</div>
      <div style={{ fontSize: 25, color: '#A5B2C3', marginTop: 48 }}>AluminCRM · Applied AI · Full-stack engineering</div>
    </div>, size);
}
