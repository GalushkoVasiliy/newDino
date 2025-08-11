import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CloseIcon } from '../../../../resources/assets/iconComponents';
import Color from '../../../../resources/values/Color';
import {
  DinoSpacer,
  FullScreenModalHeader,
  ScreenContainer,
} from '../../../../components';
import { ScratchableCard } from './ScratchedComponents/ScratchableCard';
import { modalMarginByPlatform } from '../common/helpers';

export default function ScratchModal({
  onClose,
  scratchableCardImg,
  prizeImgUrl,
  notPrizeImg,
  hasPrize,
  prizeName,
  participationId,
  modalFooterText,
  apiScratchParticipation,
  unveilParticipation,
  clearScratchesError,
  scratchModalTitle,
  scratchModalText,
}) {
  return (
    <ScreenContainer
      alignItems="center"
      paddingHorizontal={0}
      paddingTop={modalMarginByPlatform}>
      <View style={styles.header}>
        <FullScreenModalHeader
          headerTitle={scratchModalTitle || 'Rasca tu participación'}
          action={onClose}
          icon={<CloseIcon tintColor={Color.primary} />}
        />
      </View>

      <DinoSpacer />

      <ScratchableCard
        scratchableCardImg={scratchableCardImg}
        prizeImgUrl={prizeImgUrl}
        notPrizeImg={notPrizeImg}
        hasPrize={hasPrize}
        prizeName={prizeName}
        onClose={onClose}
        participationId={participationId}
        modalFooterText={modalFooterText}
        apiScratchParticipation={apiScratchParticipation}
        unveilParticipation={unveilParticipation}
        clearScratchesError={clearScratchesError}
        scratchModalText={scratchModalText}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    paddingHorizontal: '5%',
  },
});
