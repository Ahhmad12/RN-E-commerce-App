import React, { useMemo } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Product } from '../types/product';
import type { Responsive } from '../utils/responsive';
import { COLORS } from '../constants/theme';
import { formatPrice } from '../utils/currency';

type Props = {
  product: Product;
  onPress: () => void;
  r: Responsive;
};

export function ProductCard({ product, onPress, r }: Props) {
  const styles = useMemo(() => makeStyles(r), [r]);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: product.imageUrl }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.price}>
          {formatPrice(product.priceCents, product.currency)}
        </Text>
      </View>
    </Pressable>
  );
}

function makeStyles(r: Responsive) {
  const gap = r.WIDTH_BASE_RATIO(12);
  return StyleSheet.create({
    card: {
      flexDirection: 'row',
      backgroundColor: COLORS.surface,
      borderRadius: r.WIDTH_BASE_RATIO(14),
      borderWidth: 1,
      borderColor: COLORS.border,
      overflow: 'hidden',
      marginBottom: r.HEIGHT_BASE_RATIO(12),
    },
    pressed: {
      opacity: 0.92,
    },
    image: {
      width: r.WIDTH_BASE_RATIO(108),
      height: r.HEIGHT_BASE_RATIO(108),
      backgroundColor: COLORS.surfaceMuted,
    },
    body: {
      flex: 1,
      paddingVertical: r.HEIGHT_BASE_RATIO(14),
      paddingHorizontal: gap,
      justifyContent: 'center',
    },
    title: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(17),
      fontWeight: '600',
      marginBottom: r.HEIGHT_BASE_RATIO(6),
    },
    price: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(15),
      fontWeight: '500',
    },
  });
}
