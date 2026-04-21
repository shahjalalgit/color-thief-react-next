# Deployment & Usage Guide

## Option 1 — Local link (test without publishing)

```bash
# In the package directory
cd /home/shahjalal/BluBird/Packages/color-thief-react-next
npm link

# In your Next.js project
cd /home/shahjalal/BluBird/DC/dc-next-upgrade-15
npm link color-thief-react-next
```

---

## Option 2 — Local file path (simpler alternative to npm link)

In your Next.js project `package.json`:

```json
"color-thief-react-next": "file:/home/shahjalal/BluBird/Packages/color-thief-react-next"
```

Then run:

```bash
npm install
```

---

## Option 3 — Publish to npm

```bash
# Login first (one time)
npm login

# Build and publish
cd /home/shahjalal/BluBird/Packages/color-thief-react-next
npm publish --access public
```

After publishing, install anywhere:

```bash
npm install color-thief-react-next colorthief
```

---

## Usage in Next.js

### With Next.js `<Image>` + ref (recommended)

```tsx
'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useColor } from 'color-thief-react-next';

export function ProductCard({ src, alt }: { src: string; alt: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const { data: color, loading } = useColor(imgRef);

  return (
    <div
      style={{
        background: loading ? '#f5f5f5' : color?.hex(),
        transition: 'background 0.4s ease',
      }}
    >
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        width={400}
        height={300}
        crossOrigin="anonymous"
      />
      {color && (
        <span style={{ color: color.textColor }}>
          {color.hex()}
        </span>
      )}
    </div>
  );
}
```

### With a URL string (no ref needed)

```tsx
'use client';

import { usePalette } from 'color-thief-react-next';

export function PaletteStrip({ src }: { src: string }) {
  const { data: palette } = usePalette(src, { colorCount: 5 });

  return (
    <div style={{ display: 'flex' }}>
      {palette?.map((c, i) => (
        <div key={i} style={{ width: 32, height: 32, background: c.hex() }} />
      ))}
    </div>
  );
}
```

### Swatches (Vibrant, Muted, DarkVibrant, etc.)

```tsx
'use client';

import { useSwatches } from 'color-thief-react-next';

export function SwatchDemo({ src }: { src: string }) {
  const { data: swatches } = useSwatches(src);

  return (
    <div>
      {swatches?.Vibrant && (
        <div style={{ background: swatches.Vibrant.color.hex() }}>Vibrant</div>
      )}
      {swatches?.DarkMuted && (
        <div style={{ background: swatches.DarkMuted.color.hex() }}>Dark Muted</div>
      )}
    </div>
  );
}
```

---

## CORS requirement

colorthief reads pixel data via a `<canvas>`. This requires:

1. `crossOrigin="anonymous"` on the `<Image>` or `<img>` tag.
2. Your image host (S3, CloudFront, CDN) must respond with `Access-Control-Allow-Origin: *` or your domain.

Without this, extraction will fail with a canvas taint error.
