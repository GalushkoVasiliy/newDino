import React from 'react';
import { DinoText } from './DinoText';
import { StyleSheet, View } from 'react-native';
import Color from '../resources/values/Color';
import { DinoSpacer } from './DinoSpacer';

export const ScreenHeader = ({ title = '', textColor }) => {
  return title ? (
    <View style={styles.titleContainer}>
      <DinoSpacer size={0.5} />
      <DinoText
        size="h2"
        fontWeight="500"
        center
        color={textColor || Color.primary}>
        {title}
      </DinoText>
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  titleContainer: {
    width: '100%',
    alignItems: 'center',
  },
});
