'use client';

import type { ReactNode } from 'react';
import { useSwatches } from '../hooks/useSwatches';
import type { ColorOptions, ExtractionState, ImageSource } from '../types';
import type { Swatches } from '../hooks/useSwatches';

interface SwatchesProps {
  source: ImageSource;
  options?: ColorOptions;
  children: (state: ExtractionState<Swatches>) => ReactNode;
}

export function SwatchesExtractor({ source, options, children }: SwatchesProps) {
  const state = useSwatches(source, options);
  return <>{children(state)}</>;
}
