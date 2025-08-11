import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Style } from '../resources/styles';

export const ScreenContainer = ({
  children,
  backgroundColor = '#ffff',
  justifyContent,
  alignItems,
  flexDirection,
  paddingTop,
  paddingHorizontal = Style.PADDING_LESS4,
}) => {
  return (
    <View
      style={[
        styles.screenContainerStyle,
        {
          ...(backgroundColor ? { backgroundColor } : {}),
          justifyContent,
          alignItems,
          flexDirection,
          ...(paddingTop ? { paddingTop: `${paddingTop}%` } : {}),
          paddingHorizontal: `${paddingHorizontal}%`,
        },
      ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainerStyle: {
    height: '100%',
    width: '100%',
    paddingTop: Platform.OS === 'ios' ? '3%' : '1%',
  },
});
