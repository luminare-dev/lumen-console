// Lumen Icons rendered from the vendored TrueType icon font (loaded via expo-font).

import { Text, type StyleProp, type TextStyle } from 'react-native';

const CODEPOINTS = {
  'archive': 57711,
  'bell': 57382,
  'check': 57344,
  'chevron-down': 57369,
  'chevron-left': 57370,
  'chevron-right': 57371,
  'clock': 57693,
  'database': 57745,
  'download': 57358,
  'file': 57704,
  'folder': 57708,
  'folder-plus': 57722,
  'globe': 57670,
  'layers': 57546,
  'map-pin': 57668,
  'more-horizontal': 57351,
  'package': 57748,
  'pencil': 57356,
  'play': 57384,
  'plus': 57346,
  'power': 57501,
  'refresh': 57354,
  'rocket': 57749,
  'save': 57723,
  'search': 57348,
  'server': 57746,
  'settings': 57349,
  'shield': 57598,
  'stop': 57386,
  'terminal': 57744,
  'trash': 57355,
  'upload': 57359,
  'users': 57645,
  'x': 57345,
  'zap': 57504,
} as const;

export type IconName = keyof typeof CODEPOINTS;

export function Icon({
  name,
  size = 20,
  color,
  solid = false,
  style,
}: {
  name: IconName;
  size?: number;
  color: string;
  solid?: boolean;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text
      allowFontScaling={false}
      importantForAccessibility="no"
      aria-hidden
      style={[
        {
          fontFamily: solid ? 'LumenIconsSolid' : 'LumenIcons',
          fontSize: size,
          lineHeight: size,
          color,
        },
        style,
      ]}
    >
      {String.fromCodePoint(CODEPOINTS[name])}
    </Text>
  );
}
