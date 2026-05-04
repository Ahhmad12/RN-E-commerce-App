import React, { useCallback, useLayoutEffect, useMemo } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SCREENS } from '../../constants/navigation';
import { COLORS } from '../../constants/theme';
import { listProducts } from '../../data/productRepository';
import type { RootStackParamList } from '../../navigation/types';
import type { Product } from '../../types/product';
import { useResponsive, type Responsive } from '../../utils/responsive';
import { ProductCard } from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.PRODUCT_LIST
>;

export function ProductListScreen({ navigation }: Props) {
  const r = useResponsive();
  const insets = useSafeAreaInsets();
  const { itemCount } = useCart();

  const styles = useMemo(() => makeStyles(r, insets.bottom), [r, insets.bottom]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open cart"
          onPress={() => navigation.navigate(SCREENS.CART)}
          style={styles.headerCart}>
          <Text style={styles.headerCartLabel}>Cart</Text>
          {itemCount > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {itemCount > 99 ? '99+' : String(itemCount)}
              </Text>
            </View>
          ) : null}
        </Pressable>
      ),
    });
  }, [navigation, itemCount, styles]);

  const onProductPress = useCallback(
    (product: Product) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { productId: product.id });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        product={item}
        onPress={() => onProductPress(item)}
        r={r}
      />
    ),
    [onProductPress, r],
  );

  return (
    <FlatList
      data={listProducts()}
      keyExtractor={p => p.id}
      renderItem={renderItem}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
}

function makeStyles(r: Responsive, bottomInset: number) {
  const padH = r.WIDTH_BASE_RATIO(16);
  return StyleSheet.create({
    listContent: {
      paddingHorizontal: padH,
      paddingTop: r.HEIGHT_BASE_RATIO(12),
      paddingBottom: r.HEIGHT_BASE_RATIO(24) + bottomInset,
    },
    headerCart: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: r.HEIGHT_BASE_RATIO(4),
      paddingHorizontal: r.WIDTH_BASE_RATIO(4),
    },
    headerCartLabel: {
      color: COLORS.accent,
      fontSize: r.FONT_SIZE(16),
      fontWeight: '600',
    },
    badge: {
      marginLeft: r.WIDTH_BASE_RATIO(6),
      minWidth: r.WIDTH_BASE_RATIO(22),
      height: r.HEIGHT_BASE_RATIO(22),
      borderRadius: r.WIDTH_BASE_RATIO(11),
      backgroundColor: COLORS.accent,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: r.WIDTH_BASE_RATIO(6),
    },
    badgeText: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(12),
      fontWeight: '700',
    },
  });
}
