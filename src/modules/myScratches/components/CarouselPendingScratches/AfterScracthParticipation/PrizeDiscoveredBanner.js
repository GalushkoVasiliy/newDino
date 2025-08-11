import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import { DinoText } from '../../../../../components';
import Color from '../../../../../resources/values/Color';
import { strings } from '../../../../../resources/locales/i18n';

export function PrizeDiscoveredBanner({ hasPrize, prizeName = 'prize' }) {
  return (
    <View style={styles.headerContainer}>
      {hasPrize ? (
        <Fragment>
          <DinoText size="h3" color={Color.white} fontWeight="600">
            {strings(
              'pendingScratchesCarousel.afterParticipation.banner.wonPrize.title',
            )}
          </DinoText>
          <DinoText size="h5" color={Color.white} fontWeight="500">
            {strings(
              'pendingScratchesCarousel.afterParticipation.banner.wonPrize.subtitle',
              { prizeName },
            )}
          </DinoText>
        </Fragment>
      ) : (
        <DinoText size="h3" color={Color.white} fontWeight="600" center>
          {strings(
            'pendingScratchesCarousel.afterParticipation.banner.notWonPrize',
          )}
        </DinoText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    paddingVertical: '4%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.second,
  },
});
