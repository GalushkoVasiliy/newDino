import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { DinoSpacer, DinoText } from '../../../../../components';
import { ScratchCommonContainer } from './ScratchCommonContainer';
import Color from '../../../../../resources/values/Color';
import { localAssets } from '../../../../../resources/assets/assets';
import { strings } from '../../../../../resources/locales/i18n';
import { Style } from '../../../../../resources/styles';

export const UnrevealedScratch = ({ participationId = '' }) => {
  return (
    <ScratchCommonContainer scratchContainerStyles={styles.container}>
      <DinoText size="h4" fontWeight="500" color={Color.primary}>
        {strings('pendingScratchesCarousel.scratchCard.unrevealed.title')}
      </DinoText>
      <DinoSpacer />
      <DinoText center>
        {strings('pendingScratchesCarousel.scratchCard.unrevealed.subtitle')}
      </DinoText>
      <DinoSpacer />
      <Image style={styles.iconStyles} source={localAssets.icScratchGreen} />
      <DinoSpacer />
      <DinoText>
        {strings('pendingScratchesCarousel.scratchCard.code')}:{' '}
        <DinoText fontWeight="500">{participationId}</DinoText>
      </DinoText>
    </ScratchCommonContainer>
  );
};

const styles = StyleSheet.create({
  iconStyles: {
    width: Style.UNIT * 3,
    height: Style.UNIT * 2.4,
  },
  container: {
    backgroundColor: Color.neutralLightGrey3,
    paddingHorizontal: '3%',
  },
});
