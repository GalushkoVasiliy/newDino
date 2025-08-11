import React from 'react';
import {
  StyleSheet,
  Text,
  View
} from 'react-native';
// Resources
import { Style } from '../resources/styles';
import Color from '../resources/values/Color';

const LinkLegal = ({ containerStyle, textStyle, text1, text2, text3, text4, onPress1, onPress2 }) => {

  const space = ' ';
  return (
    <View style={ [styles.container, containerStyle] }>
      <Text style={ styles.textNormal } >
        { text1 + space }
        <Text onPress={ onPress1 } style={ [styles.text, textStyle] }>{ text2 }</Text>
        { space + text3 + space }
        <Text onPress={ onPress2 } style={ [styles.text, textStyle] }>{ text4 }</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    // marginRight: 5,
    // marginLeft: 5,
  },
  text: {
    fontSize: Style.FONT_SIZE,
    //fontFamily: 'Avenir',
    textDecorationLine: 'underline',
    fontWeight: '500',
    color: '#7c7c7c'
  },
  textNormal: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.primaryText
  }
});

export { LinkLegal };
