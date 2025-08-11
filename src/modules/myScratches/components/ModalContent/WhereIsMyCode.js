import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Color from '../../../../resources/values/Color';
import {
  ScreenContainer,
  DinoText,
  DinoSpacer,
  DinoButton,
  FullScreenModalHeader,
} from '../../../../components';
import { strings } from '../../../../resources/locales/i18n';
import { CloseIcon } from '../../../../resources/assets/iconComponents';
import { Style } from '../../../../resources/styles';
import { modalMarginByPlatform } from '../common/helpers';

export function WhereIsMyCode({ scratchImg, onClose }) {
  return (
    <ScreenContainer paddingTop={modalMarginByPlatform} alignItems="center">
      <FullScreenModalHeader
        headerTitle={strings('whereIsScratchModal.title')}
        action={onClose}
        icon={<CloseIcon />}
      />
      <View style={styles.contentStyle}>
        <DinoText>{strings('whereIsScratchModal.paragraph1')}</DinoText>
        <DinoSpacer size={2} />
        <Image source={{ uri: scratchImg }} style={styles.imageStyle} />
      </View>
      <DinoSpacer size={2} />
      <DinoButton
        buttonText={strings('whereIsScratchModal.acceptButton')}
        onPress={onClose}
      />
    </ScreenContainer>
  );
}
const styles = StyleSheet.create({
  scratchStyle: {
    height: 200,
    backgroundColor: Color.yellowAdvice,
  },
  contentStyle: {
    width: '100%',
  },
  imageStyle: {
    width: '100%',
    height: Style.UNIT * 15,
  },
});
