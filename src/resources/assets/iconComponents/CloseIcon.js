import { StyleSheet, Image } from 'react-native';
import React from 'react';
import { localAssets } from '../assets';
import Color from '../../values/Color';

export function CloseIcon({ tintColor = Color.primary, customStyles = {} }) {
  return (
    <Image
      style={[styles.closeIcon, { tintColor }, customStyles]}
      source={localAssets.icClose}
      resizeMode={'contain'}
    />
  );
}

const styles = StyleSheet.create({
  closeIcon: {
    width: 18,
    height: 25,
  },
});
