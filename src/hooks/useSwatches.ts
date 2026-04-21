'use client';

import { useEffect, useRef, useState } from 'react';
import type { Color } from 'colorthief';
import { resolveToElement } from '../utils/resolveSource';
import type { ColorOptions, ExtractionState, ImageSource } from '../types';

export type SwatchName =
  | 'Vibrant'
  | 'Muted'
  | 'DarkVibrant'
  | 'DarkMuted'
  | 'LightVibrant'
  | 'LightMuted';

export type Swatches = Partial<Record<SwatchName, { color: Color }>>;

export function useSwatches(
  source: ImageSource,
  options?: ColorOptions,
): ExtractionState<Swatches> {
  const [state, setState] = useState<ExtractionState<Swatches>>({
    data: null,
    loading: true,
    error: null,
  });

  const optionsRef = useRef(options);
  optionsRef.current = options;

  const sourceKey = typeof source === 'string' ? source : 'ref';

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    setState({ data: null, loading: true, error: null });

    (async () => {
      try {
        const { getSwatches } = await import('colorthief');
        const el = await resolveToElement(source, controller.signal);
        if (cancelled) return;
        const swatches = await getSwatches(el, optionsRef.current);
        if (!cancelled) setState({ data: swatches as Swatches, loading: false, error: null });
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ data: null, loading: false, error: err as Error });
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceKey]);

  return state;
}
