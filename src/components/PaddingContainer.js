import React from 'react';
import { View } from 'react-native';

export const PaddingContainer = ({
  children,
  paddingHorizontal = '5%',
  paddingVertical,
  containerStyles = {},
}) => (
  <View
    style={{
      paddingHorizontal,
      ...(paddingVertical ? { paddingVertical } : {}),
      ...containerStyles,
    }}>
    {children}
  </View>
);
