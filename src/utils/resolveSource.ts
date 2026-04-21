import type { ImageSource } from '../types';

/**
 * Resolves an ImageSource to an HTMLImageElement.
 * - If it's a string URL, creates a hidden img, sets crossOrigin, and waits for load.
 * - If it's a ref, returns the current element (must already be loaded).
 */
export function resolveToElement(
  source: ImageSource,
  signal?: AbortSignal,
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    // Ref-based source
    if (typeof source !== 'string') {
      const el = source.current;
      if (!el) {
        reject(new Error('Image ref is not attached to a DOM element.'));
        return;
      }
      if (el.complete && el.naturalWidth > 0) {
        resolve(el);
      } else {
        const onLoad = () => resolve(el);
        const onError = () => reject(new Error('Image failed to load.'));
        el.addEventListener('load', onLoad, { once: true });
        el.addEventListener('error', onError, { once: true });
        signal?.addEventListener('abort', () => {
          el.removeEventListener('load', onLoad);
          el.removeEventListener('error', onError);
          reject(new DOMException('Aborted', 'AbortError'));
        });
      }
      return;
    }

    // URL string source — create a transient img element
    const img = new Image();
    img.crossOrigin = 'anonymous';

    const onLoad = () => resolve(img);
    const onError = () => reject(new Error(`Failed to load image: ${source}`));

    img.addEventListener('load', onLoad, { once: true });
    img.addEventListener('error', onError, { once: true });

    signal?.addEventListener('abort', () => {
      img.removeEventListener('load', onLoad);
      img.removeEventListener('error', onError);
      img.src = '';
      reject(new DOMException('Aborted', 'AbortError'));
    });

    img.src = source;
  });
}
