import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SCREENS } from '../../constants/navigation';
import { COLORS } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import type { RootStackParamList } from '../../navigation/types';
import type { CartLine } from '../../types/product';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useResponsive } from '../../utils/responsive';
import type { Responsive } from '../../utils/responsive';
import { formatPrice } from '../../utils/currency';

type Props = NativeStackScreenProps<RootStackParamList, typeof SCREENS.CART>;

export function CartScreen({ navigation }: Props) {
  const r = useResponsive();
  const insets = useSafeAreaInsets();
  const { lines, subtotalCents, setQuantity, removeLine } = useCart();
  const styles = useMemo(
    () => makeStyles(r, insets.bottom),
    [r, insets.bottom],
  );

  const currency = lines[0]?.product.currency ?? 'USD';

  const renderLine = useCallback(
    ({ item }: { item: CartLine }) => (
      <View style={styles.line}>
        <Image
          source={{ uri: item.product.imageUrl }}
          style={styles.thumb}
        />
        <View style={styles.lineBody}>
          <Text style={styles.lineTitle} numberOfLines={2}>
            {item.product.title}
          </Text>
          <Text style={styles.linePrice}>
            {formatPrice(item.product.priceCents, item.product.currency)} each
          </Text>
          <View style={styles.qtyRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Decrease quantity"
              onPress={() =>
                setQuantity(item.product.id, item.quantity - 1)
              }
              style={styles.qtyBtn}>
              <Text style={styles.qtyBtnText}>−</Text>
            </Pressable>
            <Text style={styles.qtyValue}>{item.quantity}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Increase quantity"
              onPress={() =>
                setQuantity(item.product.id, item.quantity + 1)
              }
              style={styles.qtyBtn}>
              <Text style={styles.qtyBtnText}>+</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Remove item"
              onPress={() => removeLine(item.product.id)}
              style={styles.remove}>
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
        </View>
      </View>
    ),
    [removeLine, setQuantity, styles],
  );

  if (lines.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySub}>
          Browse the shop and tap a product to add it here.
        </Text>
        <PrimaryButton
          title="Continue shopping"
          onPress={() => navigation.navigate(SCREENS.PRODUCT_LIST)}
          r={r}
          style={styles.emptyBtn}
        />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <FlatList
        data={lines}
        keyExtractor={l => l.product.id}
        renderItem={renderLine}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalValue}>
            {formatPrice(subtotalCents, currency)}
          </Text>
        </View>
        <PrimaryButton
          title="Checkout"
          onPress={() => navigation.navigate(SCREENS.CHECKOUT)}
          r={r}
          style={styles.checkoutBtn}
        />
      </View>
    </View>
  );
}

function makeStyles(r: Responsive, bottomInset: number) {
  const pad = r.WIDTH_BASE_RATIO(16);
  return StyleSheet.create({
    flex: {
      flex: 1,
    },
    list: {
      paddingHorizontal: pad,
      paddingTop: r.HEIGHT_BASE_RATIO(12),
      paddingBottom: r.HEIGHT_BASE_RATIO(12),
    },
    line: {
      flexDirection: 'row',
      backgroundColor: COLORS.surface,
      borderRadius: r.WIDTH_BASE_RATIO(14),
      borderWidth: 1,
      borderColor: COLORS.border,
      marginBottom: r.HEIGHT_BASE_RATIO(12),
      overflow: 'hidden',
    },
    thumb: {
      width: r.WIDTH_BASE_RATIO(96),
      height: r.HEIGHT_BASE_RATIO(120),
      backgroundColor: COLORS.surfaceMuted,
    },
    lineBody: {
      flex: 1,
      padding: r.WIDTH_BASE_RATIO(12),
    },
    lineTitle: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(16),
      fontWeight: '600',
    },
    linePrice: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(13),
      marginTop: r.HEIGHT_BASE_RATIO(4),
    },
    qtyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: r.HEIGHT_BASE_RATIO(12),
    },
    qtyBtn: {
      width: r.WIDTH_BASE_RATIO(36),
      height: r.HEIGHT_BASE_RATIO(36),
      borderRadius: r.WIDTH_BASE_RATIO(8),
      backgroundColor: COLORS.surfaceMuted,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    qtyBtnText: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(20),
      fontWeight: '600',
    },
    qtyValue: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(16),
      fontWeight: '600',
      marginHorizontal: r.WIDTH_BASE_RATIO(14),
      minWidth: r.WIDTH_BASE_RATIO(24),
      textAlign: 'center',
    },
    remove: {
      marginLeft: 'auto',
      paddingVertical: r.HEIGHT_BASE_RATIO(6),
      paddingHorizontal: r.WIDTH_BASE_RATIO(8),
    },
    removeText: {
      color: COLORS.danger,
      fontSize: r.FONT_SIZE(14),
      fontWeight: '600',
    },
    footer: {
      paddingHorizontal: pad,
      paddingTop: r.HEIGHT_BASE_RATIO(12),
      paddingBottom: r.HEIGHT_BASE_RATIO(16) + bottomInset,
      borderTopWidth: 1,
      borderTopColor: COLORS.border,
      backgroundColor: COLORS.surface,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: r.HEIGHT_BASE_RATIO(12),
    },
    totalLabel: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(16),
    },
    totalValue: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(18),
      fontWeight: '700',
    },
    checkoutBtn: {
      alignSelf: 'stretch',
    },
    empty: {
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: pad,
    },
    emptyTitle: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(22),
      fontWeight: '700',
      marginBottom: r.HEIGHT_BASE_RATIO(8),
    },
    emptySub: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(15),
      lineHeight: r.HEIGHT_BASE_RATIO(22),
      marginBottom: r.HEIGHT_BASE_RATIO(24),
    },
    emptyBtn: {
      alignSelf: 'stretch',
    },
  });
}
