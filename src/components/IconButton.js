import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import Color from '../resources/values/Color';

const styles = StyleSheet.create({
  iconButtonStyle: {
    borderRadius: 5,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullfilledStyle: {
    backgroundColor: Color.primary,
  },
  outlinedStyle: {
    borderColor: Color.primary,
    borderWidth: 3,
  },
  text: {
    padding: 0,
  },
});

const styleContainerByType = {
  fullfilled: styles.fullfilledStyle,
  outlined: styles.outlinedStyle,
  text: styles.text,
};

export const IconButton = ({type = 'text', onPress, children}) => {
  return (
    <TouchableOpacity
      style={[styles.iconButtonStyle, styleContainerByType[type]]}
      onPress={onPress}>
      {children}
    </TouchableOpacity>
  );
};
