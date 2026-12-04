import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/constants/theme';

type Props = {
  size?: number;
};

/**
 * Tariq logo: a gold ring with the word "طارق" inside it,
 * plus four small calculator-dot accents on the ring.
 */
export function TariqLogo({ size = 64 }: Props) {
  const colors = useColors();
  const ring = Math.max(2, Math.round(size * 0.055));
  const inner = size - ring * 2 - Math.round(size * 0.1);
  const dot = Math.max(2, Math.round(size * 0.026));

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel="شعار طارق"
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: ring,
          borderColor: colors.gold,
          backgroundColor: colors.display,
        },
      ]}>
      <View
        style={[
          styles.inner,
          {
            width: inner,
            height: inner,
            borderRadius: inner / 2,
            borderColor: colors.border,
          },
        ]}>
        <Text
          allowFontScaling={false}
          style={{
            color: colors.goldSoft,
            fontSize: Math.round(size * 0.3),
            fontWeight: '900',
            letterSpacing: 0.5,
            textAlign: 'center',
          }}>
          طارق
        </Text>
      </View>

      <View style={[styles.dot, { width: dot, height: dot, borderRadius: dot / 2, top: -dot / 2, left: size / 2 - dot / 2, backgroundColor: colors.gold }]} />
      <View style={[styles.dot, { width: dot, height: dot, borderRadius: dot / 2, bottom: -dot / 2, left: size / 2 - dot / 2, backgroundColor: colors.gold }]} />
      <View style={[styles.dot, { width: dot, height: dot, borderRadius: dot / 2, left: -dot / 2, top: size / 2 - dot / 2, backgroundColor: colors.gold }]} />
      <View style={[styles.dot, { width: dot, height: dot, borderRadius: dot / 2, right: -dot / 2, top: size / 2 - dot / 2, backgroundColor: colors.gold }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: { alignItems: 'center', justifyContent: 'center' },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  dot: { position: 'absolute' },
});
