// Components
export { MysticOrb } from './MysticOrb';
export { MysticFollowUpPanel } from './MysticFollowUpPanel';

// Themes & visuals
export { DEFAULT_THEMES, FOLLOW_UP_VISUALS } from './themes';

// Follow-up AI utilities
export { buildFollowUpPrompt, parseFollowUpResponse, createFollowUpGenerator } from './followUp';

// Types
export type {
  MysticTheme,
  MysticThemeVisual,
  MysticResult,
  MysticFollowUp,
  MysticOrbProps,
  MysticFollowUpPanelProps,
  FollowUpGeneratorParams,
  FollowUpGenerator,
} from './types';
