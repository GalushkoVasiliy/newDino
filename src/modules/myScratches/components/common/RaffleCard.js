import React from 'react';
import { StyleSheet, View } from 'react-native';
import Color from '../../../../resources/values/Color';

export const RaffleCard = ({ children }) => {
  return <View style={[styles.raffleCardStyle]}>{children}</View>;
};

const styles = StyleSheet.create({
  raffleCardStyle: {
    backgroundColor: Color.lightGreenRaffle,
    width: '100%',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
});
