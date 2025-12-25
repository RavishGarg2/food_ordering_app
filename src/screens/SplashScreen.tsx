import React from 'react';
import { View, StyleSheet, Text, ImageBackground } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { moderateScale } from '../utils/scales';

const Splash = () => {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c', // High-quality food background
      }}
      style={styles.bg}
      resizeMode={FastImage.resizeMode.cover}
      blurRadius={2}
    >
      <View style={styles.overlay}>
        <View style={styles.logoContainer}>
          <FastImage
            source={{
              uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
            }}
            resizeMode={FastImage.resizeMode.cover}
            style={styles.logo}
          />
        </View>

        <Text style={styles.title}>Welcome to Foodies</Text>
        <Text style={styles.subtitle}>Fresh • Fast • Delicious</Text>
      </View>
    </ImageBackground>
  );
};

export default Splash;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  overlay: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
    backgroundColor: 'rgba(0,0,0,0.35)',
    width: '100%',
    height: '100%',
  },

  logoContainer: {
    width: moderateScale(220),
    height: moderateScale(220),
    borderRadius: moderateScale(20),
    overflow: 'hidden',
    marginBottom: moderateScale(28),
    backgroundColor: '#FFF',
    elevation: 10,
  },

  logo: {
    width: '100%',
    height: '100%',
  },

  title: {
    fontSize: moderateScale(34),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },

  subtitle: {
    marginTop: moderateScale(10),
    fontSize: moderateScale(16),
    fontWeight: '500',
    color: '#F8F8F8',
    opacity: 0.9,
    letterSpacing: 0.5,
  },
});
