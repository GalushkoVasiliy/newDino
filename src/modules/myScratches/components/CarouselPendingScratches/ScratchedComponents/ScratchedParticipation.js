import React from 'react';
import { Image, ImageBackground, StyleSheet, View } from 'react-native';
import { ScratchCommonContainer } from './ScratchCommonContainer';
import { localAssets } from '../../../../../resources/assets/assets';
import { DinoText } from '../../../../../components';
import { strings } from '../../../../../resources/locales/i18n';

export function ScratchedParticipation({
  hasPrize = false,
  prizeImgUri,
  notPrizeImgUri,
  participationId,
}) {
  return (
    <View style={style.containerAnimated}>
      <ScratchCommonContainer>
        <ImageBackground
          source={{
            uri: hasPrize ? prizeImgUri ?? '' : notPrizeImgUri ?? '',
          }}
          style={style.imgStyle}
          imageStyle={style.imgBackground}>
          <Image
            source={localAssets.imgScratchedParticipation}
            style={style.imgStyle}
          />
        </ImageBackground>
        <View style={style.codeContainer}>
          <DinoText>
            {strings('pendingScratchesCarousel.scratchCard.code')}:{' '}
            <DinoText fontWeight="500">{participationId}</DinoText>
          </DinoText>
        </View>
      </ScratchCommonContainer>
    </View>
  );
}

const style = StyleSheet.create({
  imgStyle: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  imgBackground: {
    borderRadius: 6,
  },
  codeContainer: {
    position: 'absolute',
    top: '88%',
  },
  containerAnimated: {
    width: '100%',
    height: '100%',
  },
});
