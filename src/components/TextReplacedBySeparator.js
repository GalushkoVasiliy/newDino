import React from 'react';
import { TEXT_STRING_MATCH_REGEX } from '../utils';
import { StyleSheet, Text } from 'react-native';
import { Style, Texts } from '../resources/styles';
import Color from '../resources/values/Color';

export const TextReplacedBySeparator = ({
  text = '',
  customValuesToReplace = {},
  replaceMethod = () => {},
}) => {
  if (!text) {
    return;
  }
  const parts = text.split(TEXT_STRING_MATCH_REGEX);

  const replacedText = parts.map((part, index) => {
    if (index % 2 === 1) {
      part = replaceMethod(part, customValuesToReplace);
      return (
        <Text style={styles.boldDinitosText} key={index}>
          {part}
        </Text>
      );
    } else {
      return part;
    }
  });

  return <Text style={styles.dinitosText}>{replacedText}</Text>;
};

const styles = StyleSheet.create({
  dinitosText: {
    fontSize: Style.FONT_SIZE,
    ...Texts.textColorGray,
    textAlign: 'justify',
  },
  boldDinitosText: {
    color: Color.primary,
    fontSize: Style.FONT_SIZE,
    fontWeight: '600',
  },
});
