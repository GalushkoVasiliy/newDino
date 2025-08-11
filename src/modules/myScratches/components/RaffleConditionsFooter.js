import React from 'react';
import { StyleSheet, View } from 'react-native';
import { DinoText } from '../../../components';
import { strings } from '../../../resources/locales/i18n';

export function RaffleConditionsFooter({ redeemByYear, raffleType }) {
  return (
    <View style={styles.footerContainer}>
      <DinoText justifyText size="small">
        {strings('raffleFooter.text', { raffleType })}
        <DinoText size="small" fontWeight="600">
          {redeemByYear}
        </DinoText>
      </DinoText>
    </View>
  );
}

const styles = StyleSheet.create({
  footerContainer: {
    width: '100%',
  },
});
