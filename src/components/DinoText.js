import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Color from '../resources/values/Color';
import { Style } from '../resources/styles';

const {
  FONT_SIZE,
  FONT_SIZE_SMALLER_2,
  FONT_SIZE_SMALLER_1,
  FONT_SIZE_SMALLER,
  FONT_SIZE_SMALL,
  FONT_SIZE_TITLE,
  FONT_SIZE_TITLE_BIG,
  FONT_SIZE_TITLE_BIGGER2,
  FONT_SIZE_TITLE_BIGGEST,
  FONT_SIZE_TITLE_MEGA_BIGGEST,
} = Style;

export const DinoText = ({
  size = 'p',
  fontWeight = '400',
  color,
  center,
  alignLeft,
  alignRight,
  justifyText,
  underline,
  children,
  styles = {},
  numberOfLines,
  isSelectable = false,
  ...props
}) => {
  return (
    <Text
      style={[
        textStyles[size],
        center ? textStyles.center : null,
        alignLeft ? textStyles.alignLeft : null,
        alignRight ? textStyles.alignRight : null,
        justifyText ? textStyles.justifyText : null,
        underline ? textStyles.underline : null,
        { color: color || Color.neutralBlack, fontWeight },
        styles,
      ]}
      {...(numberOfLines ? { numberOfLines } : {})}
      selectable={isSelectable}
      {...props}>
      {children}
    </Text>
  );
};

const textStyles = StyleSheet.create({
  h1: {
    fontSize: FONT_SIZE_TITLE_MEGA_BIGGEST,
  },
  h2: {
    fontSize: FONT_SIZE_TITLE_BIGGEST,
  },
  h3: {
    fontSize: FONT_SIZE_TITLE_BIGGER2,
  },
  h4: {
    fontSize: FONT_SIZE_TITLE_BIG,
  },
  h5: {
    fontSize: FONT_SIZE_TITLE,
  },
  p: {
    fontSize: FONT_SIZE,
  },
  small: {
    fontSize: FONT_SIZE_SMALL,
  },
  smaller: {
    fontSize: FONT_SIZE_SMALLER,
  },
  smallest: {
    fontSize: FONT_SIZE_SMALLER_1,
  },
  tiny: {
    fontSize: FONT_SIZE_SMALLER_2,
  },
  center: {
    textAlign: 'center',
  },
  alignLeft: {
    textAlign: 'left',
  },
  alignRight: {
    textAlign: 'right',
  },
  justifyText: {
    textAlign: 'justify',
  },
  underline: { textDecorationLine: 'underline' },
});
