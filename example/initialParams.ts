import { Platform } from 'react-native';

export type Surface = 'full' | 'floating' | 'sheet' | 'modal' | 'history';

const SURFACES: readonly Surface[] = ['full', 'floating', 'sheet', 'modal', 'history'];

/**
 * On web the demo reads `?surface=sheet&theme=dark&embed=1`, so the docs site can deep-link
 * and embed a specific surface. On native there is no URL: defaults only.
 */
export function getInitialParams() {
  const params =
    Platform.OS === 'web' && typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
  const surface = params.get('surface') as Surface | null;
  const theme = params.get('theme');
  return {
    surface: surface && SURFACES.includes(surface) ? surface : ('full' as Surface),
    theme: theme === 'dark' ? ('dark' as const) : theme === 'light' ? ('light' as const) : null,
    /** Hides the demo's own header so it reads as an app screen inside a phone frame. */
    embed: params.get('embed') === '1',
  };
}
