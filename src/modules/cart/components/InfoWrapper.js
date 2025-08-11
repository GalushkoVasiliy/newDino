import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';

export const InfoWrapper = ({ children, wrapperStyle = {} }) => {
  return <View style={[styles.containerBorder, wrapperStyle]}>{children}</View>;
};

const styles = StyleSheet.create({
  containerBorder: {
    borderColor: Color.primary,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    paddingVertical: Style.PADDING_LESS8,
    paddingHorizontal: Style.PADDING_LESS5,
  },
});
