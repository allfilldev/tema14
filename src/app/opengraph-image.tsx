import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name}, ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#ffdd33', color: '#141414' }}>
        <div style={{ display: 'flex', fontSize: 92, letterSpacing: 26, paddingLeft: 26 }}>KARSA KRIYA</div>
        <div style={{ display: 'flex', marginTop: 24, fontSize: 30, letterSpacing: 8 }}>{`KRIYA DAN HAMPERS BUATAN TANGAN`}</div>
      </div>
    ),
    size,
  );
}
