import { Color } from 'colorthief';
export { Color } from 'colorthief';
import { RefObject, ReactNode } from 'react';
import * as react_jsx_runtime from 'react/jsx-runtime';

interface ColorOptions {
    quality?: number;
    colorSpace?: 'rgb' | 'oklch';
    ignoreWhite?: boolean;
    worker?: boolean;
}
interface PaletteOptions extends ColorOptions {
    colorCount?: number;
}
interface ExtractionState<T> {
    data: T | null;
    loading: boolean;
    error: Error | null;
}
type ImageSource = RefObject<HTMLImageElement | null> | string;

declare function useColor(source: ImageSource, options?: ColorOptions): ExtractionState<Color>;

declare function usePalette(source: ImageSource, options?: PaletteOptions): ExtractionState<Color[]>;

type SwatchName = 'Vibrant' | 'Muted' | 'DarkVibrant' | 'DarkMuted' | 'LightVibrant' | 'LightMuted';
type Swatches = Partial<Record<SwatchName, {
    color: Color;
}>>;
declare function useSwatches(source: ImageSource, options?: ColorOptions): ExtractionState<Swatches>;

interface ColorProps {
    source: ImageSource;
    options?: ColorOptions;
    children: (state: ExtractionState<Color>) => ReactNode;
}
declare function ColorExtractor({ source, options, children }: ColorProps): react_jsx_runtime.JSX.Element;

interface PaletteProps {
    source: ImageSource;
    options?: PaletteOptions;
    children: (state: ExtractionState<Color[]>) => ReactNode;
}
declare function PaletteExtractor({ source, options, children }: PaletteProps): react_jsx_runtime.JSX.Element;

interface SwatchesProps {
    source: ImageSource;
    options?: ColorOptions;
    children: (state: ExtractionState<Swatches>) => ReactNode;
}
declare function SwatchesExtractor({ source, options, children }: SwatchesProps): react_jsx_runtime.JSX.Element;

export { ColorExtractor, type ColorOptions, type ExtractionState, type ImageSource, PaletteExtractor, type PaletteOptions, type SwatchName, type Swatches, SwatchesExtractor, useColor, usePalette, useSwatches };
