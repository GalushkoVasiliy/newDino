import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
// Resources
import { Style } from '../resources/styles';

const Link = ({ containerStyle, textStyle, children, onPress, disabled }) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[styles.container, containerStyle]}
      onPress={onPress}>
      <Text style={[styles.text, textStyle]}>{children}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    // marginRight: 5,
    // marginLeft: 5,
  },

  text: {
    fontSize: Style.FONT_SIZE_SMALL,
    //fontFamily: 'Avenir',
    textDecorationLine: 'underline',
    fontWeight: '500',
    color: '#7c7c7c',
  },
});

export { Link };
