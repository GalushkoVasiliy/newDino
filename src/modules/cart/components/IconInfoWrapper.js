import React from 'react';
import { StyleSheet, View } from 'react-native';
import { DinoSpacer } from 'components';
import { Information } from 'resources/assets/iconComponents';
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';

export const IconInfoWrapper = ({ wrapperStyles = {}, children }) => {
  return (
    <View style={[styles.iconContainer, wrapperStyles]}>
      <Information
        width={Style.PADDING}
        height={Style.PADDING}
        fill={Color.primary}
      />
      <DinoSpacer horizontal size={0.2} />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    paddingLeft: Style.PADDING_LESS4,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
});
