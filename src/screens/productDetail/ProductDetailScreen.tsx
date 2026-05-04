import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SCREENS } from '../../constants/navigation';
import { COLORS } from '../../constants/theme';
import { getProductById } from '../../data/productRepository';
import { useCart } from '../../context/CartContext';
import type { RootStackParamList } from '../../navigation/types';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useResponsive } from '../../utils/responsive';
import type { Responsive } from '../../utils/responsive';
import { formatPrice } from '../../utils/currency';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.PRODUCT_DETAIL
>;

export function ProductDetailScreen({ route, navigation }: Props) {
  const r = useResponsive();
  const insets = useSafeAreaInsets();
  const { addToCart } = useCart();
  const [addedHint, setAddedHint] = useState(false);

  const product = useMemo(
    () => getProductById(route.params.productId),
    [route.params.productId],
  );

  const styles = useMemo(
    () => makeStyles(r, insets.bottom),
    [r, insets.bottom],
  );

  if (!product) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Product not found.</Text>
        <PrimaryButton
          title="Back to shop"
          onPress={() => navigation.goBack()}
          r={r}
          style={styles.missingBtn}
        />
      </View>
    );
  }

  const onAdd = () => {
    addToCart(product, 1);
    setAddedHint(true);
    setTimeout(() => setAddedHint(false), 1600);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}>
      <Image source={{ uri: product.imageUrl }} style={styles.hero} />
      <View style={styles.section}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>
          {formatPrice(product.priceCents, product.currency)}
        </Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>
      {addedHint ? (
        <Text style={styles.hint}>Added to cart</Text>
      ) : null}
      <View style={styles.actions}>
        <PrimaryButton
          title="Add to cart"
          onPress={onAdd}
          r={r}
          style={styles.actionBtn}
        />
        <PrimaryButton
          title="View cart"
          variant="secondary"
          onPress={() => navigation.navigate(SCREENS.CART)}
          r={r}
          style={styles.secondaryBtn}
        />
      </View>
    </ScrollView>
  );
}

function makeStyles(r: Responsive, bottomInset: number) {
  const pad = r.WIDTH_BASE_RATIO(16);
  return StyleSheet.create({
    scroll: {
      paddingBottom: r.HEIGHT_BASE_RATIO(28) + bottomInset,
    },
    hero: {
      width: r.screenWidth,
      height: r.HEIGHT_BASE_RATIO(320),
      backgroundColor: COLORS.surfaceMuted,
    },
    section: {
      paddingHorizontal: pad,
      paddingTop: r.HEIGHT_BASE_RATIO(20),
      paddingBottom: r.HEIGHT_BASE_RATIO(8),
    },
    title: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(24),
      fontWeight: '700',
      marginBottom: r.HEIGHT_BASE_RATIO(8),
    },
    price: {
      color: COLORS.accent,
      fontSize: r.FONT_SIZE(20),
      fontWeight: '600',
      marginBottom: r.HEIGHT_BASE_RATIO(16),
    },
    description: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(16),
      lineHeight: r.HEIGHT_BASE_RATIO(24),
    },
    hint: {
      textAlign: 'center',
      color: COLORS.success,
      fontSize: r.FONT_SIZE(14),
      marginBottom: r.HEIGHT_BASE_RATIO(8),
      paddingHorizontal: pad,
    },
    actions: {
      paddingHorizontal: pad,
      paddingTop: r.HEIGHT_BASE_RATIO(8),
    },
    actionBtn: {
      alignSelf: 'stretch',
    },
    secondaryBtn: {
      marginTop: r.HEIGHT_BASE_RATIO(12),
      alignSelf: 'stretch',
    },
    missing: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: pad,
    },
    missingText: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(16),
      marginBottom: r.HEIGHT_BASE_RATIO(16),
    },
    missingBtn: {
      alignSelf: 'stretch',
    },
  });
}
