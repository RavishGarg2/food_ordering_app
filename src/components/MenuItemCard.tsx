import React, { useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  NativeModules,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { addToCart, CartItem, removeFromCart } from '../redux/slices/cartSlice';
import {
  lineHeightScale,
  moderateScale,
  normalize,
  normalScale,
  verticalScale,
} from '../utils/scales';
import FastImage from '@d11/react-native-fast-image';

interface Props {
  item: CartItem;
  isCartItem?: boolean;
  index: number;
}

const MenuItemCard: React.FC<Props> = ({ item, isCartItem = false, index }) => {
  const dispatch = useDispatch();
  const { SoundNativeModule } = NativeModules;
  const inCart = useSelector((state: RootState) => !!state.cart.items[item.id]);
  const lang = useSelector((state: RootState) => state.language.lang);

  const handleAdd = useCallback(() => {
    playAddItemSound();
    dispatch(addToCart(item));
  }, [item]);

  const handleRemove = useCallback(() => {
    playRemoveItemSound();
    dispatch(removeFromCart(item.id));
  }, [item.id]);

  const playAddItemSound = useCallback(() => {
    SoundNativeModule.playAddItemSound();
  }, []);

  const playRemoveItemSound = useCallback(() => {
    SoundNativeModule.playRemoveItemSound();
  }, []);

  return (
    <View style={styles.card}>
      <FastImage
        source={{ uri: item.image, priority: FastImage.priority.normal }}
        style={styles.image}
      />
      <View style={{ flex: 1 }}>
        <View style={styles.row}>
          <Text
            style={[
              styles.dot,
              item.vegNonvegBoth === 'veg' ? styles.veg : styles.nonVeg,
            ]}
          />
          <Text style={styles.title}>{item.itemName[lang]}</Text>
        </View>
        <Text style={styles.description} numberOfLines={2}>
          {item.description[lang]}
        </Text>
        <Text style={styles.price}>₹{item.sp}</Text>
        <Text style={styles.price}>{`product_${index + 1}_add_button`}</Text>
        {!inCart ? (
          <TouchableOpacity testID={`product_${index + 1}_add_button`} style={styles.addBtn} onPress={handleAdd}>
            <Text style={styles.addTxt}>ADD</Text>
          </TouchableOpacity>
        ) : isCartItem ? (
          <TouchableOpacity testID={`cart_item_delete_${item.id}`} style={styles.addBtn} onPress={handleRemove}>
            <Text style={styles.addTxt}>REMOVE</Text>
          </TouchableOpacity>
        ) : (
          <View testID={`product_${index + 1}_added`} style={[styles.addBtn, styles.addedBtn]}>
            <Text style={[styles.addTxt, styles.addedTxt]}>Added</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default React.memo(MenuItemCard, (prevProps, nextProps) => {
  return prevProps.item.id === nextProps.item.id;
});

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: normalScale(12),
    marginVertical: verticalScale(6),
    borderRadius: moderateScale(12),
    elevation: 2,
  },
  image: {
    width: normalScale(90),
    height: verticalScale(90),
    borderRadius: moderateScale(30),
    marginRight: normalScale(12),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: normalScale(10),
    height: verticalScale(10),
    borderRadius: moderateScale(5),
    borderWidth: 1,
    marginRight: normalScale(6),
  },
  veg: {
    backgroundColor: 'green',
    borderColor: 'green',
  },
  nonVeg: {
    backgroundColor: 'red',
    borderColor: 'red',
  },
  title: {
    fontWeight: 'bold',
    fontSize: normalize(15),
    lineHeight: lineHeightScale(15),
    textAlign: 'left',
  },
  description: {
    fontSize: normalize(12),
    lineHeight: lineHeightScale(12),
    color: '#555',
    marginVertical: verticalScale(4),
    textAlign: 'left',
  },
  price: {
    fontWeight: 'bold',
    marginTop: verticalScale(4),
    fontSize: normalize(15),
    lineHeight: lineHeightScale(15),
    textAlign: 'left',
  },
  addBtn: {
    borderWidth: 1,
    borderColor: '#FF6600',
    borderRadius: moderateScale(8),
    paddingVertical: verticalScale(5),
    paddingHorizontal: normalScale(16),
    marginTop: verticalScale(8),
    alignSelf: 'flex-start',
  },
  addTxt: {
    color: '#FF6600',
    fontWeight: 'bold',
    fontSize: normalize(14),
    lineHeight: lineHeightScale(14),
  },
  addedBtn: {
    borderColor: '#aaa',
  },
  addedTxt: {
    color: '#aaa',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(8),
  },
  qtyBtn: {
    fontSize: normalize(22),
    width: normalScale(30),
    height: verticalScale(30),
    textAlign: 'center',
    lineHeight: verticalScale(27),
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: moderateScale(6),
  },
  qty: {
    marginHorizontal: normalScale(10),
    fontWeight: 'bold',
    fontSize: normalize(16),
    lineHeight: lineHeightScale(16),
  },
});
