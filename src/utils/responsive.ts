import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

/** Matches plot-pick-mobile design baseline (`src/utlis/helper.ts`). */
export const DESIGN_WIDTH = 430;
export const DESIGN_HEIGHT = 932;

export type Responsive = {
  WIDTH_BASE_RATIO: (value: number) => number;
  HEIGHT_BASE_RATIO: (value: number) => number;
  FONT_SIZE: (value: number) => number;
  screenWidth: number;
  screenHeight: number;
};

/**
 * Hook so scaled sizes update on rotation / fold / split-screen (module-level
 * `Dimensions` would freeze values like in some legacy setups).
 */
export function useResponsive(): Responsive {
  const { width, height } = useWindowDimensions();

  return useMemo(
    () => ({
      WIDTH_BASE_RATIO: (value: number) => (width * value) / DESIGN_WIDTH,
      HEIGHT_BASE_RATIO: (value: number) => (height * value) / DESIGN_HEIGHT,
      FONT_SIZE: (value: number) => (height * value) / DESIGN_HEIGHT,
      screenWidth: width,
      screenHeight: height,
    }),
    [width, height],
  );
}
