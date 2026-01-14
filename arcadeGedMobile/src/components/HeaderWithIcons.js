import React from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Icon } from '@ui-kitten/components';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import logo from '../assets/logo_arcade_ged.png'

const HeaderWithIcons = ({ title, onRefresh, showBack }) => {
  const insets = useSafeAreaInsets(); // 🔥 Get safe area padding

  return (
      <View style={styles.HeaderContainer}>
        <Image
            resizeMode="contain"
            source={logo}
            style={styles.image}
        />
      </View>
  );
};

const styles = StyleSheet.create({
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#FFFFFF',
    paddingBottom: 1,
    paddingHorizontal: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222B45',
  },
  image: {
    width: 150,
    height: 100,
    alignSelf: 'center',
  },
});

export default HeaderWithIcons;

