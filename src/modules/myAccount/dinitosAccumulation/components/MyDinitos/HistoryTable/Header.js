import React from 'react';
import { View } from 'react-native';
import { DinoText } from 'components';
import Color from 'resources/values/Color';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';
import { strings } from 'resources/locales/i18n';

export const Header = () => {
  return (
    <View style={styles.tableHeaderContainer}>
      <DinoText size="h5" color={Color.gray}>
        {strings('dinitosAccumulation.historyTable.headers.concept')}
      </DinoText>
      <DinoText size="h5" color={Color.gray}>
        {strings('dinitosAccumulation.historyTable.headers.dinitos')}
      </DinoText>
    </View>
  );
};
