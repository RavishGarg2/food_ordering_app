import React, { useCallback, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  I18nManager,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MenuItemCard from '../../components/MenuItemCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  lineHeightScale,
  moderateScale,
  normalize,
  normalScale,
  verticalScale,
} from '../../utils/scales';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import images from '../../assets';
import { useNavigation } from '@react-navigation/native';
import LanguageModal from '../../components/LanguageModal';
import { setLanguage } from '../../redux/slices/languageSlice';
import menuData from '../../utils/food_data.json';

const MenuScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const [modalVisible, setModalVisible] = useState(false);
  const totalQuantity = useSelector(
    (state: RootState) => Object.values(state.cart.items).length,
  );
  const selectedLang = useSelector((state: RootState) => state.language.lang);

  const handleSelectLanguage = (lang: 'en' | 'ar') => {
    dispatch(setLanguage(lang));
    setModalVisible(false);
    const isRTL = lang == 'ar';
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.forceRTL(isRTL);
      I18nManager.allowRTL(isRTL);
    }
    Alert.alert('App needs restart to apply language change');
  };

  const renderItem = useCallback(
    ({ index }: { index: number }) => {
      const item = menuData[index % menuData.length];
      return <MenuItemCard item={item} index={index}/>;
    },
    []
  );

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1 }}>
      <View style={styles.titleContainer}>
        <Text testID="home_title" style={styles.title}>Home</Text>
        <View style={styles.rightIconsContainer}>
          {/* Settings Icon */}
          <TouchableOpacity
            style={styles.iconButton}
            testID="settings_icon"
            accessibilityLabel="settings_icon"
            onPress={() => setModalVisible(true)}
          >
            <Image
              resizeMode="contain"
              style={styles.icon}
              source={images.settingIcon}
            />
          </TouchableOpacity>

          {/* Cart Icon */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={styles.iconButton}
            testID="cart_icon"
            accessibilityLabel="cart_icon"
          >
            <Image
              resizeMode="contain"
              style={styles.icon}
              source={images.cartIcon}
            />

            {totalQuantity > 0 && (
              <View testID="cart_badge" style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{totalQuantity}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={Array.from({ length: 1000 })}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews={true}
      />
      <LanguageModal
        visible={modalVisible}
        selectedLang={selectedLang}
        onClose={() => setModalVisible(false)}
        onSelect={handleSelectLanguage}
      />
    </SafeAreaView>
  );
};

export default MenuScreen;

const styles = StyleSheet.create({
  titleContainer: {
    paddingVertical: verticalScale(20),
    paddingHorizontal: normalScale(16),
    backgroundColor: '#FF6600',
    marginBottom: verticalScale(10),
  },
  title: {
    fontSize: normalize(28),
    fontWeight: 'bold',
    color: '#fff',
    lineHeight: lineHeightScale(28),
    textAlign: 'center',
  },
  cartIcon: {
    width: normalScale(24),
    height: normalScale(24),
    tintColor: 'black',
  },
  cartBadge: {
    position: 'absolute',
    top: verticalScale(-4),
    right: normalScale(-4),
    minWidth: normalScale(18),
    height: normalScale(18),
    borderRadius: moderateScale(9),
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: normalScale(4),
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: normalize(12),
    fontWeight: 'bold',
  },
  rightIconsContainer: {
    position: 'absolute',
    right: normalScale(16),
    top: verticalScale(20),
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: moderateScale(8),
    borderRadius: moderateScale(30),
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: normalScale(8),
  },
  icon: {
    width: normalScale(24),
    height: normalScale(24),
    tintColor: 'black',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginHorizontal: normalScale(16),
  },
});
