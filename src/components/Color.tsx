'use client';

import type { Color } from 'colorthief';
import type { ReactNode } from 'react';
import { useColor } from '../hooks/useColor';
import type { ColorOptions, ExtractionState, ImageSource } from '../types';

interface ColorProps {
  source: ImageSource;
  options?: ColorOptions;
  children: (state: ExtractionState<Color>) => ReactNode;
}

export function ColorExtractor({ source, options, children }: ColorProps) {
  const state = useColor(source, options);
  return <>{children(state)}</>;
}
