import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity
} from 'react-native';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

const TextLink = (props) => {
  const {
    onPress,
    text,
    textColor = Color.gray
  } = props;

  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={[styles.text, { color: textColor }]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  text: {
    paddingTop: 10,
    paddingBottom: 10,
    fontSize: Style.FONT_SIZE_SMALL,
  }
});

export default TextLink;
