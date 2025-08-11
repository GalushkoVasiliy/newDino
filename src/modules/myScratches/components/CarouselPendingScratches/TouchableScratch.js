import React, { Fragment, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Dimensions } from 'react-native';
import { DinoModal } from '../../../../components';
import Color from '../../../../resources/values/Color';
import { UnrevealedScratch } from './ScratchedComponents/UnscratchedParticipation';
import { ScratchedParticipation } from './ScratchedComponents/ScratchedParticipation';
import ScratchModal from './ScratchModal';

export function TouchableScratch({
  itemData,
  unveilParticipation = () => {},
  apiScratchParticipation = () => {},
  loadingScratchAction,
  clearScratchesError = () => {},
  backgroundModal,
  modalFooterText,
  notPrizeImg,
  scratchableCardImg,
  scratchModalTitle,
  scratchModalText,
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [isScratchModalOpen, setIsScratchModalOpen] = useState(false);

  const { isUnveiled, has_prize, participation_id, prize, prize_image_url } =
    itemData;

  const handlePress = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.8,
      speed: 200,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 50,
        useNativeDriver: true,
      }).start();
    });

    setIsScratchModalOpen(true);
  };

  const propsForUnveiledScratch = {
    onPress: handlePress,
  };

  const { width, height } = Dimensions.get('screen');

  const renderScratchComponent = () => {
    return isUnveiled ? (
      /* When participation is already scratched */
      <ScratchedParticipation
        hasPrize={has_prize}
        prizeImgUri={prize_image_url}
        notPrizeImgUri={notPrizeImg}
        participationId={participation_id}
      />
    ) : (
      /* When participation is not scratched yet */
      <UnrevealedScratch participationId={participation_id} />
    );
  };

  return (
    <Fragment>
      <Pressable
        style={[{ width, height: height / 4 }, styles.pressableContainer]}
        {...(!isUnveiled ? propsForUnveiledScratch : {})}>
        <Animated.View
          style={[
            styles.pressableStyle,
            { transform: [{ scale: scaleAnim }] },
          ]}>
          {renderScratchComponent()}
        </Animated.View>
      </Pressable>
      <DinoModal
        isModalOpen={isScratchModalOpen}
        fullScreenModal
        onClose={() => {
          setIsScratchModalOpen(false);
        }}>
        <ScratchModal
          onClose={() => {
            setIsScratchModalOpen(false);
          }}
          scratchableCardImg={scratchableCardImg}
          prizeImgUrl={prize_image_url}
          notPrizeImg={notPrizeImg}
          hasPrize={has_prize}
          prizeName={prize}
          participationId={participation_id}
          unveilParticipation={unveilParticipation}
          modalFooterText={modalFooterText}
          apiScratchParticipation={apiScratchParticipation}
          clearScratchesError={clearScratchesError}
          scratchModalTitle={scratchModalTitle}
          scratchModalText={scratchModalText}
        />
      </DinoModal>
    </Fragment>
  );
}

const styles = StyleSheet.create({
  pressableContainer: {
    alignItems: 'center',
  },
  pressableStyle: {
    borderColor: Color.primary,
    borderWidth: 3,
    height: '100%',
    width: '90%',
    borderRadius: 10,
  },
});
