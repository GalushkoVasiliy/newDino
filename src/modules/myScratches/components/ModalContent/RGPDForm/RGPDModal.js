import React, { Component } from 'react';
import { StyleSheet } from 'react-native';
import {
  DinoSpacer,
  DinoText,
  FullScreenModalHeader,
  PaddingContainer,
  ScreenContainer,
} from '../../../../../components';
import { CloseIcon } from '../../../../../resources/assets/iconComponents';
import { strings } from '../../../../../resources/locales/i18n';
import { modalMarginByPlatform } from '../../common/helpers';
import RGPDForm from './RGPDForm';

export default class RGPDModal extends Component {
  render() {
    const { title } = this.props;
    return (
      <ScreenContainer
        paddingTop={modalMarginByPlatform}
        paddingHorizontal={0}
        alignItems="center">
        <PaddingContainer containerStyles={styles.headerContainer}>
          <FullScreenModalHeader
            headerTitle={title || strings('rgpdForm.title')}
            action={this.props.onClose}
            icon={<CloseIcon />}
          />

          <DinoText justifyText>{strings('rgpdForm.subtitle')}</DinoText>
        </PaddingContainer>
        <DinoSpacer />
        <RGPDForm onClose={this.props.onClose} />
      </ScreenContainer>
    );
  }
}
const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
  },
});
