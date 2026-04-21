import type { RefObject } from 'react';

// Re-export colorthief types consumers will need
export type { Color } from 'colorthief';

export interface ColorOptions {
  quality?: number;
  colorSpace?: 'rgb' | 'oklch';
  ignoreWhite?: boolean;
  worker?: boolean;
}

export interface PaletteOptions extends ColorOptions {
  colorCount?: number;
}

export interface ExtractionState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

// Accepted source: a React ref to an <img> OR a plain URL string
export type ImageSource = RefObject<HTMLImageElement | null> | string;
