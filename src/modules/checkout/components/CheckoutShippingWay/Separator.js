import React from 'react';
import { View, Text } from 'react-native';
import { strings } from 'resources/locales/i18n';
import { shippingWayStyles } from '../../styles';

const styles = shippingWayStyles;

export const Separator = () => {
  return (
    <View style={styles.containerLine}>
      <View style={styles.line} />
      <Text style={styles.lineText}>{strings('checkout.letterO')}</Text>
      <View style={styles.line} />
    </View>
  );
};
