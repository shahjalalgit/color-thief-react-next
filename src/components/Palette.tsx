'use client';

import type { Color } from 'colorthief';
import type { ReactNode } from 'react';
import { usePalette } from '../hooks/usePalette';
import type { ExtractionState, ImageSource, PaletteOptions } from '../types';

interface PaletteProps {
  source: ImageSource;
  options?: PaletteOptions;
  children: (state: ExtractionState<Color[]>) => ReactNode;
}

export function PaletteExtractor({ source, options, children }: PaletteProps) {
  const state = usePalette(source, options);
  return <>{children(state)}</>;
}
