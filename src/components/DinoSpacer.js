import React from 'react';
import { View } from 'react-native';
import Color from '../resources/values/Color';
import { Style } from '../resources/styles';

export function DinoSpacer({
  style,
  size = 1,
  horizontal,
  border,
  borderColor = Color.primary,
  borderSize = 1,
}) {
  return (
    <View
      style={[
        {
          ...(horizontal
            ? { width: Style.UNIT * size }
            : { height: Style.UNIT * size }),
          ...(border
            ? {
                borderBottomColor: borderColor,
                borderBottomWidth: borderSize,
                width: '100%',
                height: Style.UNIT * size,
              }
            : null),
        },
        style,
      ]}
    />
  );
}
