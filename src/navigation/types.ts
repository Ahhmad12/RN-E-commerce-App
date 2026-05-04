import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SCREENS } from '../constants/navigation';

export type RootStackParamList = {
  [SCREENS.PRODUCT_LIST]: undefined;
  [SCREENS.PRODUCT_DETAIL]: { productId: string };
  [SCREENS.CART]: undefined;
  [SCREENS.CHECKOUT]: undefined;
};

export type RootNavProp = NativeStackNavigationProp<RootStackParamList>;
