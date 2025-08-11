import React from 'react';
import {
  StyleSheet,
  Text,
  View
} from 'react-native';
import {Style} from '../resources/styles';

const NoData = ({ containerStyle, textStyle, children }) => {

  return (
    <View style={ [styles.container, containerStyle] }>
      <Text style={ [styles.text, textStyle] } >
        { children }
      </Text>
    </View >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: Style.PADDING,
  },

  text: {
    fontSize: 16,
    fontWeight: '400',
    color: 'black'
  }
});

export { NoData };
