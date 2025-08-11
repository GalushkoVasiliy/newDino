import { setCmsState } from 'modules/cms/CmsActions';
import React, { Component } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import { LinkLegalSeparator } from 'services/app/AppTypes';
import {
  CheckBoxItem,
  DinoButton,
  DinoSelect,
  DinoSpacer,
  LinkLegalBySeparator,
  PaddingContainer,
  TextInputSimple,
} from '../../../../../components';
import { strings } from '../../../../../resources/locales/i18n';
import {
  apiPostRgpdForm,
  clearRgpdFormError,
  clearRgpdRequestError,
  cleartRgpdState,
  setCodeForm,
  setRgpdFormError,
  setStateForm,
} from '../../../redux/actions';
import { RGPDFormManager } from './utils/RGPDFormManager';

class RGPDForm extends Component {
  /* PRIVATE METHODS */
  _onClosingForm = () => {
    const { onClose } = this.props;
    this.props.cleartRgpdState();
    onClose();
  };
  _handleSubmit = async () => {
    this.props.clearRgpdFormError();
    const { dni, island, phone, acceptedRpgd } = this.props;
    let error = RGPDFormManager({ dni, island, phone, acceptedRpgd });

    if (error?.length) {
      this.props.setRgpdFormError(error);
      return;
    }
    const { errorResponse, successResponse } = await this.props.apiPostRgpdForm(
      { dni, island, phone },
    );

    if (errorResponse) {
      Alert.alert(
        errorResponse?.message || strings('rgpdForm.response.onError.title'),
        '',
        [{ text: strings('rgpdForm.response.onError.button') }],
      );
      return;
    }
    if (successResponse) {
      Alert.alert(
        successResponse?.message ||
          strings('rgpdForm.response.onSuccess.title'),
        '',
        [
          {
            text: strings('rgpdForm.response.onSuccess.button'),
            onPress: this._onClosingForm,
          },
        ],
      );
    }
  };

  _handleValueChange = (prop, value) => {
    this.props.setStateForm({
      prop,
      value,
    });
    this.props.setStateForm({
      prop: 'formError',
      value: null,
    });
  };

  _hanldeOpenCms = legalLink => {
    const { onClose } = this.props;
    this.props.setCmsState({ prop: 'cmsSelect', value: legalLink });
    onClose && onClose();
    Routing.route(Routing.cmsFullScreen, {
      title: strings('recipes.information'),
      onBack: () => {
        this.props.setCodeForm({ prop: 'goingToCms', value: true });
        Routing.pop();
      },
    });
  };
  /* COMPONENT METHODS */

  render() {
    const {
      dni,
      island,
      phone,
      acceptedRpgd,
      formError,
      islands,
      isLoadingRgpd,
      termsAccept,
      termsAndConditions,
      urlPageTermsPromotion,
      urlPageTermsPromotion2,
    } = this.props;
    return (
      <View style={styles.formContainer}>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <PaddingContainer>
            <TextInputSimple
              label={strings('rgpdForm.inputs.dni.label')}
              placeholder={strings('rgpdForm.inputs.dni.placeholder')}
              value={dni}
              onValueChange={this._handleValueChange}
              field={'dni'}
              error={formError}
            />
            <TextInputSimple
              label={strings('rgpdForm.inputs.phone.label')}
              placeholder={strings('rgpdForm.inputs.phone.placeholder')}
              value={phone}
              onValueChange={this._handleValueChange}
              field={'phone'}
              error={formError}
            />
            <DinoSelect
              data={islands || []}
              label={strings('rgpdForm.inputs.island.label')}
              value={island}
              error={formError}
              field={'island'}
              onSelect={item => {
                this._handleValueChange('island', item);
              }}
              placeholder={strings('rgpdForm.inputs.island.placeholder')}
            />
            <DinoSpacer />
            <LinkLegalBySeparator
              textStyle={styles.checkboxTextAlign}
              textLinkStyle={styles.linkLegal}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              legalText={termsAndConditions}
              onPressLink={() => this._hanldeOpenCms(urlPageTermsPromotion)}
            />
            <CheckBoxItem
              field={'acceptedRpgd'}
              error={formError}
              value={acceptedRpgd}
              onPress={() => {
                this._handleValueChange('acceptedRpgd', !acceptedRpgd);
              }}
              textComponent={
                <LinkLegalBySeparator
                  textStyle={styles.checkboxTextAlign}
                  textLinkStyle={styles.linkLegal}
                  separatorStart={LinkLegalSeparator.START}
                  separatorEnd={LinkLegalSeparator.END}
                  legalText={termsAccept}
                  onPressLink={() => this._hanldeOpenCms(urlPageTermsPromotion)}
                  onPressSecondLink={() =>
                    this._hanldeOpenCms(urlPageTermsPromotion2)
                  }
                />
              }
            />

            <DinoSpacer />
            <DinoButton
              buttonText={strings('rgpdForm.buttons.sendForm')}
              onPress={this._handleSubmit}
              size={40}
              loading={isLoadingRgpd}
            />
          </PaddingContainer>
        </ScrollView>
      </View>
    );
  }
}
/* Styles */
const styles = StyleSheet.create({
  formContainer: {
    height: '80%',
    width: '100%',
  },
  scrollView: {
    flexGrow: 1,
    paddingBottom: '10%',
  },
  linkLegal: {
    textDecorationLine: 'underline',
    color: Color.primary,
  },
  checkboxTextAlign: {
    textAlign: 'left',
    marginTop: 0,
  },
});
/* Redux connetion */
const mapStateToProps =
  state =>
  ({ RGPDFormReducer, AppReducer }) => {
    const {
      dni,
      phone,
      island,
      acceptedRpgd,
      formError,
      requestError,
      success,
      isRgpdModalOpen,
      isLoadingRgpd,
    } = RGPDFormReducer;

    const {
      anniversary2020: {
        islands,
        text_terms_promotion,
        terms_accept: termsAccept,
        url_page_terms_promotion: urlPageTermsPromotion,
        url_page_terms_promotion2: urlPageTermsPromotion2,
      },
    } = AppReducer;

    const islandsModified = islands?.slice(1);
    return {
      dni,
      phone,
      island,
      acceptedRpgd,
      formError,
      requestError,
      success,
      isRgpdModalOpen,
      isLoadingRgpd,
      islands: islandsModified,
      termsAndConditions: text_terms_promotion,
      termsAccept,
      urlPageTermsPromotion,
      urlPageTermsPromotion2,
    };
  };
const mapStateToPropsAction = {
  apiPostRgpdForm,
  setStateForm,
  setRgpdFormError,
  clearRgpdRequestError,
  clearRgpdFormError,
  cleartRgpdState,
  setCmsState,
  setCodeForm,
};

export default connect(mapStateToProps, mapStateToPropsAction)(RGPDForm);
