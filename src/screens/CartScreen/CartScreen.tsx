import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  lineHeightScale,
  moderateScale,
  normalize,
  normalScale,
  verticalScale,
} from '../../utils/scales';
import { CartItem, clearCart } from '../../redux/slices/cartSlice';
import { useNavigation } from '@react-navigation/native';
import MenuItemCard from '../../components/MenuItemCard';
import images from '../../assets';

const CartScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) =>
    Object.values(state.cart.items),
  );

  const total = useMemo(() => items.reduce((sum, i) => sum + i.sp, 0), [items]);

  const renderItem = useCallback(
    ({ item, index }: { item: CartItem; index: number }) => (
      <MenuItemCard item={item} isCartItem index={index} />
    ),
    [],
  );

  const onClearCart = () => {
    Alert.alert('Clear Cart', 'Are you sure you want to clear all items?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => dispatch(clearCart()),
      },
    ]);
  };

  const onCheckout = () => {
    Alert.alert('Order placed successfully!', 'Thank you for your order.', [
      {
        text: 'OK',
        onPress: () => {
          dispatch(clearCart());
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: '#FF660001' }}
    >
      <TouchableOpacity
        testID="home_back_button"
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Image source={images.backIcon} style={styles.backIconStyle} />
        <Text style={styles.Title}>Cart</Text>
      </TouchableOpacity>
      <FlatList
        contentContainerStyle={{ flexGrow: 1 }}
        data={items}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        windowSize={7}
        removeClippedSubviews
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your cart is empty!</Text>
            <Text style={styles.emptySubText}>
              Add some delicious items to get started 🍔
            </Text>
          </View>
        )}
      />

      <View style={styles.checkoutBar}>
        <Text style={styles.orderSummaryText}>Order Summary</Text>
        <View style={styles.flexRow}>
          <Text style={styles.total}>Total</Text>
          <Text style={styles.total}>₹{total}</Text>
        </View>
        {items.length > 0 && (
          <TouchableOpacity onPress={onClearCart} style={styles.clearBtn}>
            <Text style={styles.checkoutTxt}>Clear Cart</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={onCheckout}
          disabled={items.length === 0}
          style={[
            styles.checkoutBtn,
            { backgroundColor: items.length > 0 ? '#159843ff' : '#ccc' },
          ]}
        >
          <Text style={styles.checkoutTxt}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  checkoutBar: {
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: normalScale(16),
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  Title: {
    fontSize: normalize(40),
    fontWeight: 'bold',
    marginLeft: normalScale(16),
  },
  orderSummaryText: {
    fontSize: normalize(24),
    fontWeight: 'bold',
    marginBottom: verticalScale(12),
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  total: {
    fontSize: normalize(18),
    lineHeight: lineHeightScale(18),
    fontWeight: 'bold',
    marginBottom: verticalScale(15),
  },
  checkoutBtn: {
    backgroundColor: '#FF6600',
    paddingVertical: verticalScale(15),
    paddingHorizontal: normalScale(22),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(15),
  },
  checkoutTxt: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: normalize(14),
    lineHeight: lineHeightScale(14),
  },
  clearBtn: {
    backgroundColor: '#FF3B30', // red
    paddingVertical: verticalScale(15),
    paddingHorizontal: normalScale(22),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(15),
    marginBottom: verticalScale(10), // space between buttons
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(40),
  },
  emptyText: {
    fontSize: normalize(22),
    fontWeight: 'bold',
    color: '#333',
    marginBottom: verticalScale(8),
  },
  emptySubText: {
    fontSize: normalize(16),
    color: '#666',
    textAlign: 'center',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginHorizontal: normalScale(16),
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalScale(16),
    paddingVertical: verticalScale(10),
  },
  backIconStyle: {
    width: moderateScale(28),
    height: moderateScale(28),
    tintColor: '#000',
  },
});
