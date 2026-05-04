import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SCREENS } from '../../constants/navigation';
import { COLORS } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import type { RootStackParamList } from '../../navigation/types';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useResponsive } from '../../utils/responsive';
import type { Responsive } from '../../utils/responsive';
import { formatPrice } from '../../utils/currency';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof SCREENS.CHECKOUT
>;

export function CheckoutScreen({ navigation }: Props) {
  const r = useResponsive();
  const insets = useSafeAreaInsets();
  const { lines, subtotalCents, clearCart } = useCart();
  const [nameOnCard, setNameOnCard] = useState('Jane Shopper');
  const [last4, setLast4] = useState('4242');

  const styles = useMemo(
    () => makeStyles(r, insets.bottom),
    [r, insets.bottom],
  );

  const currency = lines[0]?.product.currency ?? 'USD';

  const mockPay = () => {
    Alert.alert(
      'Payment successful (mock)',
      'No charge was made. Thanks for trying the demo checkout.',
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            navigation.reset({
              index: 0,
              routes: [{ name: SCREENS.PRODUCT_LIST }],
            });
          },
        },
      ],
    );
  };

  if (lines.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Nothing to checkout.</Text>
        <PrimaryButton
          title="Back to shop"
          onPress={() => navigation.navigate(SCREENS.PRODUCT_LIST)}
          r={r}
          style={styles.emptyBtn}
        />
      </View>
    );
  }

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Order summary</Text>
      {lines.map(line => (
        <View key={line.product.id} style={styles.summaryRow}>
          <Text style={styles.summaryLeft} numberOfLines={1}>
            {line.product.title} × {line.quantity}
          </Text>
          <Text style={styles.summaryRight}>
            {formatPrice(line.product.priceCents * line.quantity, currency)}
          </Text>
        </View>
      ))}
      <View style={styles.divider} />
      <View style={styles.summaryRow}>
        <Text style={styles.totalLeft}>Total</Text>
        <Text style={styles.totalRight}>
          {formatPrice(subtotalCents, currency)}
        </Text>
      </View>

      <Text style={[styles.sectionTitle, styles.payTitle]}>
        Mock payment
      </Text>
      <Text style={styles.helper}>
        Card data is not validated or stored — tap pay to complete the demo.
      </Text>

      <Text style={styles.inputLabel}>Name on card</Text>
      <TextInput
        value={nameOnCard}
        onChangeText={setNameOnCard}
        placeholder="Name on card"
        placeholderTextColor={COLORS.textSecondary}
        style={styles.input}
      />

      <Text style={styles.inputLabel}>Last 4 digits (any)</Text>
      <TextInput
        value={last4}
        onChangeText={setLast4}
        placeholder="4242"
        placeholderTextColor={COLORS.textSecondary}
        keyboardType="number-pad"
        maxLength={4}
        style={styles.input}
      />

      <PrimaryButton
        title="Pay now (mock)"
        onPress={mockPay}
        r={r}
        style={styles.payBtn}
      />
    </ScrollView>
  );
}

function makeStyles(r: Responsive, bottomInset: number) {
  const pad = r.WIDTH_BASE_RATIO(16);
  return StyleSheet.create({
    scroll: {
      paddingHorizontal: pad,
      paddingTop: r.HEIGHT_BASE_RATIO(16),
      paddingBottom: r.HEIGHT_BASE_RATIO(28) + bottomInset,
    },
    sectionTitle: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(18),
      fontWeight: '700',
      marginBottom: r.HEIGHT_BASE_RATIO(12),
    },
    payTitle: {
      marginTop: r.HEIGHT_BASE_RATIO(24),
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: r.HEIGHT_BASE_RATIO(10),
    },
    summaryLeft: {
      flex: 1,
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(15),
      marginRight: r.WIDTH_BASE_RATIO(12),
    },
    summaryRight: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(15),
      fontWeight: '600',
    },
    divider: {
      height: 1,
      backgroundColor: COLORS.border,
      marginVertical: r.HEIGHT_BASE_RATIO(12),
    },
    totalLeft: {
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(17),
      fontWeight: '600',
    },
    totalRight: {
      color: COLORS.accent,
      fontSize: r.FONT_SIZE(18),
      fontWeight: '700',
    },
    helper: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(14),
      lineHeight: r.HEIGHT_BASE_RATIO(20),
      marginBottom: r.HEIGHT_BASE_RATIO(16),
    },
    inputLabel: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(13),
      marginBottom: r.HEIGHT_BASE_RATIO(6),
    },
    input: {
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: r.WIDTH_BASE_RATIO(10),
      paddingVertical: r.HEIGHT_BASE_RATIO(12),
      paddingHorizontal: r.WIDTH_BASE_RATIO(14),
      color: COLORS.textPrimary,
      fontSize: r.FONT_SIZE(16),
      marginBottom: r.HEIGHT_BASE_RATIO(14),
      backgroundColor: COLORS.surface,
    },
    payBtn: {
      alignSelf: 'stretch',
      marginTop: r.HEIGHT_BASE_RATIO(8),
    },
    empty: {
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: pad,
    },
    emptyText: {
      color: COLORS.textSecondary,
      fontSize: r.FONT_SIZE(16),
      marginBottom: r.HEIGHT_BASE_RATIO(16),
      textAlign: 'center',
    },
    emptyBtn: {
      alignSelf: 'stretch',
    },
  });
}
