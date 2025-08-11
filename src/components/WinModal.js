import React, { Component, Fragment } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import {
  DinoButton,
  DinoModal,
  DinoSpacer,
  DinoText,
  FullScreenModalHeader,
  ScreenContainer,
} from './';
import { CloseIcon } from '../resources/assets/iconComponents';
import { strings } from '../resources/locales/i18n';
import { localAssets } from '../resources/assets/assets';
import Color from '../resources/values/Color';
import Routing from 'Routing';

const ModalFooter = ({ footerText }) => {
  return (
    <Fragment>
      <DinoText center color={Color.white}>
        {footerText ||
          strings('registerCodeForRaffle.winModal.footer.paragraph1')}
      </DinoText>
    </Fragment>
  );
};

export default class WinModal extends Component {
  render() {
    const onClose = () => {
      Routing.pop();
    };
    return (
      <DinoModal
        fullScreenModal={true}
        isModalOpen={true}
        onClose={onClose}
        presentationStyle={null}>
        {this._getContent(onClose)}
      </DinoModal>
    );
  }

  _getContent(onClose) {
    const {
      prizeName = 'prize',
      backgroundModal = undefined,
      footerText,
    } = this.props;

    return (
      <View style={styles.modalContaier}>
        <ImageBackground
          source={
            backgroundModal
              ? { uri: backgroundModal }
              : localAssets.imgWinBackground
          }
          style={styles.imageBackgroundStyle}
          resizeMode="stretch">
          <ScreenContainer
            paddingTop={15}
            alignItems="center"
            backgroundColor={''}>
            <FullScreenModalHeader
              headerTitle={''}
              action={onClose}
              icon={<CloseIcon tintColor={Color.white} />}
              headerTitleColor={Color.white}
            />
            <View style={styles.contentStyle}>
              <DinoText size="h2" center color={Color.white} fontWeight="600">
                {strings('registerCodeForRaffle.winModal.congratsTitle')}
              </DinoText>
              <DinoSpacer size={2} />
              <DinoText size="h4" center color={Color.white}>
                {strings('registerCodeForRaffle.winModal.youWin')}
              </DinoText>
              <DinoText size="h3" center color={Color.white} fontWeight="500">
                {prizeName}
              </DinoText>
              <DinoSpacer size={2} />
              <ModalFooter footerText={footerText} />
              <DinoSpacer size={2} />
              <DinoButton
                buttonColor={Color.white}
                buttonTextColor={Color.primary}
                buttonText={strings('whereIsScratchModal.acceptButton')}
                onPress={onClose}
              />
            </View>
          </ScreenContainer>
        </ImageBackground>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  contentStyle: {
    width: '100%',
    height: '80%',
    justifyContent: 'center',
  },
  modalContaier: {
    width: '100%',
    height: '100%',
  },
  imageBackgroundStyle: {
    width: '100%',
    height: '100%',
  },
});
