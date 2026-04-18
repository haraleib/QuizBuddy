import { useWindowDimensions } from 'react-native';

export type Breakpoint = 'phone' | 'tablet' | 'desktop';

export const useResponsiveLayout = () => {
  const { width } = useWindowDimensions();

  const breakpoint: Breakpoint =
    width >= 1024 ? 'desktop' : width >= 768 ? 'tablet' : 'phone';

  const contentMaxWidth =
    breakpoint === 'desktop' ? 720 : breakpoint === 'tablet' ? 600 : undefined;

  const numColumns = breakpoint === 'phone' ? 2 : 4;

  return { breakpoint, contentMaxWidth, width, numColumns };
};
