'use client';

import { useEffect, useRef, useState } from 'react';
import type { Color } from 'colorthief';
import { resolveToElement } from '../utils/resolveSource';
import type { ColorOptions, ExtractionState, ImageSource } from '../types';

export function useColor(
  source: ImageSource,
  options?: ColorOptions,
): ExtractionState<Color> {
  const [state, setState] = useState<ExtractionState<Color>>({
    data: null,
    loading: true,
    error: null,
  });

  // Stable ref for options to avoid unnecessary re-runs
  const optionsRef = useRef(options);
  optionsRef.current = options;

  // Key to trigger re-extraction when a URL source changes
  const sourceKey = typeof source === 'string' ? source : 'ref';

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    setState({ data: null, loading: true, error: null });

    (async () => {
      try {
        const { getColor } = await import('colorthief');
        const el = await resolveToElement(source, controller.signal);
        if (cancelled) return;
        const color = await getColor(el, optionsRef.current);
        if (!cancelled) setState({ data: color, loading: false, error: null });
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
