'use strict';

var react = require('react');
var jsxRuntime = require('react/jsx-runtime');

// src/hooks/useColor.ts

// src/utils/resolveSource.ts
function resolveToElement(source, signal) {
  return new Promise((resolve, reject) => {
    if (signal == null ? void 0 : signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    if (typeof source !== "string") {
      const el = source.current;
      if (!el) {
        reject(new Error("Image ref is not attached to a DOM element."));
        return;
      }
      if (el.complete && el.naturalWidth > 0) {
        resolve(el);
      } else {
        const onLoad2 = () => resolve(el);
        const onError2 = () => reject(new Error("Image failed to load."));
        el.addEventListener("load", onLoad2, { once: true });
        el.addEventListener("error", onError2, { once: true });
        signal == null ? void 0 : signal.addEventListener("abort", () => {
          el.removeEventListener("load", onLoad2);
          el.removeEventListener("error", onError2);
          reject(new DOMException("Aborted", "AbortError"));
        });
      }
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    const onLoad = () => resolve(img);
    const onError = () => reject(new Error(`Failed to load image: ${source}`));
    img.addEventListener("load", onLoad, { once: true });
    img.addEventListener("error", onError, { once: true });
    signal == null ? void 0 : signal.addEventListener("abort", () => {
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", onError);
      img.src = "";
      reject(new DOMException("Aborted", "AbortError"));
    });
    img.src = source;
  });
}

// src/hooks/useColor.ts
function useColor(source, options) {
  const [state, setState] = react.useState({
    data: null,
    loading: true,
    error: null
  });
  const optionsRef = react.useRef(options);
  optionsRef.current = options;
  const sourceKey = typeof source === "string" ? source : "ref";
  react.useEffect(() => {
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
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({ data: null, loading: false, error: err });
      }
    })();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [sourceKey]);
  return state;
}
function usePalette(source, options) {
  const [state, setState] = react.useState({
    data: null,
    loading: true,
    error: null
  });
  const optionsRef = react.useRef(options);
  optionsRef.current = options;
  const sourceKey = typeof source === "string" ? source : "ref";
  react.useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });
    (async () => {
      try {
        const { getPalette } = await import('colorthief');
        const el = await resolveToElement(source, controller.signal);
        if (cancelled) return;
        const palette = await getPalette(el, optionsRef.current);
        if (!cancelled) setState({ data: palette, loading: false, error: null });
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({ data: null, loading: false, error: err });
      }
    })();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [sourceKey]);
  return state;
}
function useSwatches(source, options) {
  const [state, setState] = react.useState({
    data: null,
    loading: true,
    error: null
  });
  const optionsRef = react.useRef(options);
  optionsRef.current = options;
  const sourceKey = typeof source === "string" ? source : "ref";
  react.useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });
    (async () => {
      try {
        const { getSwatches } = await import('colorthief');
        const el = await resolveToElement(source, controller.signal);
        if (cancelled) return;
        const swatches = await getSwatches(el, optionsRef.current);
        if (!cancelled) setState({ data: swatches, loading: false, error: null });
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({ data: null, loading: false, error: err });
      }
    })();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [sourceKey]);
  return state;
}
function ColorExtractor({ source, options, children }) {
  const state = useColor(source, options);
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: children(state) });
}
function PaletteExtractor({ source, options, children }) {
  const state = usePalette(source, options);
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: children(state) });
}
function SwatchesExtractor({ source, options, children }) {
  const state = useSwatches(source, options);
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: children(state) });
}

exports.ColorExtractor = ColorExtractor;
exports.PaletteExtractor = PaletteExtractor;
exports.SwatchesExtractor = SwatchesExtractor;
exports.useColor = useColor;
exports.usePalette = usePalette;
exports.useSwatches = useSwatches;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map