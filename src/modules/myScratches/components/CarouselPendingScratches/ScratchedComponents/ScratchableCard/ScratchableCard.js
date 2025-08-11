import React, { useRef, useState } from 'react';
import { Alert, StyleSheet, View, Image, Platform } from 'react-native';

import { AfterScratch } from './AfterScratch';

import { ScratchCard } from 'rn-scratch-card';
import { localAssets } from '../../../../../../resources/assets/assets';
import { strings } from '../../../../../../resources/locales/i18n';
import { ResponseCodeType } from '../../../RegisterCodeForm/utils/alertsByResponseCode';
import { Fragment } from 'react';
import { Style } from '../../../../../../resources/styles';
import Color from '../../../../../../resources/values/Color';
import { DinoSpacer, DinoText } from '../../../../../../components';
import Routing from 'Routing';

const scratchPercentageByPlatform = Platform.OS === 'ios' ? 22 : 30;
const BRUSH_SIZE = 40;
export const ScratchableCard = ({
  participationId,
  scratchableCardImg,
  prizeImgUrl,
  notPrizeImg,
  hasPrize,
  prizeName,
  onClose = () => {},
  modalFooterText,
  unveilParticipation = () => {},
  apiScratchParticipation = async () => {},
  clearScratchesError = () => {},
  scratchModalText,
}) => {
  const [isScratched, setIsScratched] = useState(false);
  const scratchZoneCovered = useRef(false);

  const handleScratch = async scratchPercentage => {
    if (
      scratchPercentage > scratchPercentageByPlatform &&
      !scratchZoneCovered.current
    ) {
      scratchZoneCovered.current = true;
      const { successResponse, errorResponse } = await apiScratchParticipation(
        participationId,
      );

      if (
        successResponse &&
        successResponse.code === ResponseCodeType.SUCCESS
      ) {
        setIsScratched(true);
        unveilParticipation(participationId);
        onClose();
        if (hasPrize) Routing.route(Routing.anniversaryWinModal, {prizeName, footerText: modalFooterText});
        return;
      }

      if (errorResponse) {
        Alert.alert(
          strings('pendingScratchesCarousel.response.onScratchError.title'),
          errorResponse.message,
          [
            {
              text: strings(
                'pendingScratchesCarousel.response.onScratchError.button',
              ),
              onPress: () => {
                clearScratchesError();
                onClose();
              },
            },
          ],
        );
      }
    }
  };
  return (
    <Fragment>
      <View style={styles.container}>
        <Image
          resizeMode="cover"
          source={{ uri: hasPrize ? prizeImgUrl : notPrizeImg }}
          style={
            isScratched ? styles.background_view : styles.withAbsolutePosition
          }
        />
        {!isScratched && (
          <ScratchCard
            source={localAssets.imgScratchableCard}
            brushWidth={BRUSH_SIZE}
            onScratch={handleScratch}
            style={styles.scratch_card}
          />
        )}
      </View>
      {scratchModalText && !isScratched && (
        <View style={styles.scratchModalText}>
          <DinoSpacer />
          <DinoText center>{scratchModalText}</DinoText>
        </View>
      )}
      {/* <AfterScratch /> it is a view that notifies the user that they have won, and it was decided to return to the old "WinModal" that is why it is commented, because now with the "Routing.route(Routing.anniversaryWinModal..." the "WinModal" is launched.  */}
      {/* Date when WinModal was switched: 21 Ago 2024 */}
      {/* {isScratched && (
        <View style={styles.afterScratchContainer}>
          <AfterScratch
            participationId={participationId}
            onClose={onClose}
            prizeName={prizeName}
            hasPrize={hasPrize}
            modalFooterText={modalFooterText}
          />
        </View>
      )} */}
    </Fragment>
  );
};

const styles = StyleSheet.create({
  canvas: {
    width: '100%',
    height: '100%',
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderRadius: 8,
    borderColor: Color.primary,
  },
  withAbsolutePosition: {
    position: 'absolute',
    width: Style.DEVICE_WIDTH - Style.DEVICE_WIDTH / 10,
    height: Style.DEVICE_HEIGHT / 4,
    backgroundColor: 'transparent',
    alignSelf: 'center',
  },
  background_view: {
    width: Style.DEVICE_WIDTH - Style.DEVICE_WIDTH / 10,
    height: Style.DEVICE_HEIGHT / 4,
    backgroundColor: 'transparent',
  },
  scratch_card: {
    width: Style.DEVICE_WIDTH - Style.DEVICE_WIDTH / 10,
    height: Style.DEVICE_HEIGHT / 4,
    backgroundColor: 'transparent',
  },
  afterScratchContainer: {
    width: '100%',
  },
  scratchModalText: {
    paddingHorizontal: '5%',
  },
});
