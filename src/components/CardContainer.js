import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { shadowGenerator } from '../utils/shadowGenerator';

export const CardContainer = ({
  children,
  justifyContent,
  alignItems,
  marginBottom,
  marginTop,
  flexDirection,
  height,
  styles,
}) => {
  return (
    <View
      style={{
        ...cardStylesComponent.cardStyle,
        ...cardStylesComponent.boxShadow,
        ...{
          justifyContent,
          alignItems,
          marginBottom,
          marginTop,
          flexDirection,
          height,
        },
        ...styles,
      }}>
      {children}
    </View>
  );
};

const shadowForCard = shadowGenerator({
  platform: Platform.OS,
  xOffset: -2,
  yOffset: 4,
  shadowColorIos: '#171717',
  shadowOpacity: 0.2,
  shadowRadius: 3,
  elevation: 4,
  shadowColorAndroid: '#171717',
});
const cardStylesComponent = StyleSheet.create({
  cardStyle: {
    backgroundColor: 'white',
    borderRadius: 8,
    flexDirection: 'row',
    marginVertical: 10,
    paddingHorizontal: '4%',
    paddingVertical: '4%',
    width: '97%',
  },
  boxShadow: {
    ...shadowForCard,
  },
});
