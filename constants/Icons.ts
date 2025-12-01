// Icon name mappings for Expo Vector Icons
// Uses Feather and MaterialCommunityIcons from @expo/vector-icons

export const FeatherIcons = {
  // Navigation
  clipboard: 'clipboard',
  calendar: 'calendar',

  // User
  user: 'user',
  userCircle: 'user',

  // Actions
  menu: 'menu',
  search: 'search',
  x: 'x',
  check: 'check',
  chevronLeft: 'chevron-left',
  chevronRight: 'chevron-right',
  chevronDown: 'chevron-down',
  plus: 'plus',

  // Status & Info
  clock: 'clock',
  moon: 'moon',
  sun: 'sun',
  messageSquare: 'message-square',
  alertCircle: 'alert-circle',
  refreshCw: 'refresh-cw',

  // Misc
  star: 'star',
  truck: 'truck',  // Used for bus
  edit: 'edit',
  trash: 'trash-2',
  settings: 'settings',
} as const;

export const MaterialCommunityIconsMap = {
  // Child & Family
  baby: 'baby-face',
  babyFace: 'baby-face',

  // Food & Activities
  utensils: 'silverware-fork-knife',
  cake: 'cake-variant',

  // Other
  bed: 'bed',
} as const;

export type FeatherIconName = keyof typeof FeatherIcons;
export type MaterialCommunityIconName = keyof typeof MaterialCommunityIconsMap;
