import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Forms } from '../../../resources/styles';

export const ComponentContainer = ({ children }) => {
  return (
    <View style={styles.dinitosByShopContainer}>
      <View style={[Forms.width12]}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  dinitosByShopContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
