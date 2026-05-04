import React, { useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { Responsive } from '../utils/responsive';
import { COLORS } from '../constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  r: Responsive;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  style?: StyleProp<ViewStyle>;
};

export function PrimaryButton({
  title,
  onPress,
  r,
  disabled,
  variant = 'primary',
  style,
}: Props) {
  const isPrimary = variant === 'primary';
  const styles = useMemo(() => makeStyles(r), [r]);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}>
      <Text
        style={[
          styles.label,
          isPrimary ? styles.labelPrimary : styles.labelSecondary,
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

function makeStyles(r: Responsive) {
  return StyleSheet.create({
    base: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: r.WIDTH_BASE_RATIO(12),
      paddingVertical: r.HEIGHT_BASE_RATIO(14),
      paddingHorizontal: r.WIDTH_BASE_RATIO(20),
    },
    primary: {
      backgroundColor: COLORS.accent,
    },
    secondary: {
      backgroundColor: COLORS.surfaceMuted,
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    pressed: {
      opacity: 0.88,
    },
    disabled: {
      opacity: 0.45,
    },
    label: {
      fontSize: r.FONT_SIZE(16),
      fontWeight: '600',
    },
    labelPrimary: {
      color: COLORS.textPrimary,
    },
    labelSecondary: {
      color: COLORS.textPrimary,
    },
  });
}
