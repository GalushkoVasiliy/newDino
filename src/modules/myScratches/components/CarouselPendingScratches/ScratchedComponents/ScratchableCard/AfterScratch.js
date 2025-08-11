import React, { Fragment } from 'react';
import { PrizeDiscoveredBanner } from '../../AfterScracthParticipation/PrizeDiscoveredBanner';
import { DinoButton, DinoSpacer, DinoText } from '../../../../../../components';
import { strings } from '../../../../../../resources/locales/i18n';
import { StyleSheet, View } from 'react-native';

const ModalFooter = ({ footerText }) => {
  return (
    <Fragment>
      <DinoText center>
        {footerText ||
          strings('registerCodeForRaffle.winModal.footer.paragraph1')}
      </DinoText>
    </Fragment>
  );
};

export const AfterScratch = ({
  hasPrize,
  prizeName,
  onClose = () => {},
  modalFooterText,
}) => {
  return (
    <Fragment>
      <DinoSpacer />
      <PrizeDiscoveredBanner hasPrize={hasPrize} prizeName={prizeName} />
      <DinoSpacer />
      <View style={styles.buttonContainer}>
        {hasPrize && (
          <Fragment>
            <ModalFooter footerText={modalFooterText} />
            <DinoSpacer />
          </Fragment>
        )}

        <DinoButton
          buttonText={strings('whereIsScratchModal.acceptButton')}
          onPress={onClose}
        />
      </View>
    </Fragment>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    paddingHorizontal: '5%',
  },
});
