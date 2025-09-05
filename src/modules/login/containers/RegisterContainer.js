import React, { Component } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { setCmsState } from 'modules/cms/CmsActions';
import {
  apiPostRegister,
  clearDataRegister,
  getArrayPickerProvince,
  setRegisterState,
} from '../actions/RegisterAction';

// Components
import RegisterForm from '../components/RegisterForm';

// Resources
import * as RegisterManager from 'modules/login/RegisterManager';
import { strings } from 'resources/locales/i18n';
import Routing from '../../../Routing';
import { getAsset } from '../../../resources/assets/assets';
import { setUserDataProps } from '../../../services/user/UserAction';
import { PagesCms } from '../../cms/CmsType';
import Color from '../../../resources/values/Color';

class RegisterContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false,
  };

  componentDidMount() {
    this.props.clearDataRegister();
  }

  componentWillUnmount() {
    Keyboard.dismiss();
  }

  render() {
    const {
      availableRegions,
      name,
      surname,
      email,
      phone,
      birthDate,
      password,
      address,
      city,
      postalCode,
      province,
      checkBoxTerms,
      checkBoxNews,
      checkBoxAnalysis,
      error,
      isLoading,
      matched,
      registerLegalText,
      registerLegalUrl,
      sopladeraRealPostcode,
      sopladeraPostcode,
      blackFridayStore,
      checkBoxRemember,
      sopladeraStore,
      phoneCode,
      loginConfig,
      registerTexts,
    } = this.props;
    const provinceData = getArrayPickerProvince(availableRegions || []);

    const { dataPhoneAllowedCountries } = loginConfig || {};

    let postalCodeValue = postalCode;

    if (sopladeraPostcode === postalCode) {
      postalCodeValue = sopladeraRealPostcode;
    }

    if (blackFridayStore && sopladeraRealPostcode !== '') {
      postalCodeValue = sopladeraRealPostcode;
    }

    return (
      <View style={styles.container}>
        <RegisterForm
          assets={this.state.assets}
          dataPhoneAllowedCountries={dataPhoneAllowedCountries || []}
          nameValue={name || ''}
          surnameValue={surname || ''}
          emailValue={email || ''}
          phoneValue={phone || ''}
          birthDateValue={birthDate}
          passwordValue={password || ''}
          addressValue={address || ''}
          cityValue={city || ''}
          postalCodeValue={postalCodeValue || ''}
          provinceValue={province || ''}
          provinceData={provinceData || []}
          checkBoxAnalysis={checkBoxAnalysis || false}
          checkBoxNews={checkBoxNews || false}
          checkBoxTerms={checkBoxTerms || false}
          error={error || null}
          isLoading={isLoading || false}
          matched={matched || false}
          legalText={registerLegalText || ''}
          onPressLegal1={() => this._onPressLegal(registerLegalUrl)}
          onPressLegal2={() => this._onPressLegal2()}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          onValueChangePostalCode={this._setUserDataProps}
          translation={this._loadFormTranslation()}
          showPassword={this.state.showPassword}
          checkBoxRemember={checkBoxRemember || false}
          registerSubscribeUrlApp={() =>
            this._onPressLegal(
              RegisterManager.getRegisterSubscribeUrlApp(registerTexts || {}),
            )
          }
          registerTermsSecondUrlApp={() =>
            this._onPressLegal(
              RegisterManager.getRegisterTermsSecondUrlApp(registerTexts || {}),
              false,
            )
          }
          registerTermsUrlApp={() =>
            this._onPressLegal(
              RegisterManager.getRegisterTermsUrlApp(registerTexts || {}),
              false,
            )
          }
          registerAnalysisUrlApp={() =>
            this._onPressLegal(
              RegisterManager.getRegisterAnalysisUrlApp(registerTexts || {}),
              false,
            )
          }
          setState={() =>
            this.setState({ showPassword: !this.state.showPassword })
          }
          phoneCode={phoneCode || ''}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _handleFormSubmit = async () => {
    Keyboard.dismiss();
    console.log('=========================== _handleFormSubmit DEBUG ====', this.props);
    await this.props.apiPostRegister(this.props);
  };

  _handleValueChange = (prop, value) => {
    console.log('=========================== setRegisterState', prop, value);
    this.props.setRegisterState({ prop, value });
  };

  _setUserDataProps = (prop, value) => {
    this.props.setUserDataProps({ prop, value });
  };

  _loadFormTranslation() {
    const { registerTexts } = this.props;

    return {
      namePlaceholder: strings('placeholder.name'),
      surnamePlaceholder: strings('placeholder.surname'),
      emailPlaceholder: strings('placeholder.email'),
      phonePlaceholder: strings('placeholder.phone'),
      birthDatePlaceholder: strings('placeholder.birthDate'),
      passwordPlaceholder: strings('placeholder.password'),
      addressPlaceholder: strings('placeholder.address'),
      cityPlaceholder: strings('placeholder.city'),
      postalCodePlaceholder: strings('placeholder.postalCode'),
      provincePlaceholder: strings('placeholder.province'),
      checkBoxAnalysisPlaceholder:
        RegisterManager.getRegisterAnalysisTextApp(registerTexts),
      checkBoxNewsPlaceholder:
        RegisterManager.getRegisterSubscribeTextApp(registerTexts),
      checkBoxTermsPlaceholder:
        RegisterManager.getRegisterTermsTextApp(registerTexts),
      registerButton: strings('button.register'),
      labelPersonalData: strings('label.personalData'),
      labelAddress: strings('label.address'),
      title: strings('title.createHDAccount', { appName: '' }),
    };
  }

  _onPressLegal = (legalLink, withTitle = true) => {
    this.props.setCmsState({ prop: 'cmsSelect', value: legalLink });
    Routing.route(Routing.cmsFullScreen, {
      title: withTitle
        ? strings('label.privacyPolicy')
        : strings('recipes.information'),
    });
  };

  _onPressLegal2 = () => {
    this.props.setCmsState({
      prop: 'cmsSelect',
      value: PagesCms.PURCHARSECONDITIONS,
    });
    Routing.route(Routing.cmsFullScreen, {
      title: strings('label.purchaseConditions'),
    });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
});

const mapStateToProps = ({
  AppReducer,
  RegisterReducer,
  UserReducer,
  UserExtraInfoReducer,
}) => {
  const {
    availableRegions = [],
    phoneId = '',
    tokenPush = '',
    registerLegalText = '',
    registerLegalUrl = '',
    sopladeraPostcode = '',
    blackFridayStore = false,
    loginConfig = {},
    registerTexts = {},
  } = AppReducer;
  const {
    address = '',
    birthDate = '',
    city = '',
    checkBoxAnalysis = false,
    checkBoxNews = false,
    checkBoxTerms = false,
    email = '',
    name = '',
    password = '',
    phone = '',
    /*postalCode,*/ province = '',
    surname = '',
    error = null,
    isLoading = false,
    checkBoxRemember = false,
    phoneCode = '',
  } = RegisterReducer;
  const { postalCode = '', shopCodeId = '', storeCode = '', storeCodeId = '', matched = false } =
    UserReducer;
  const { sopladeraRealPostcode = '' } = UserExtraInfoReducer;
  return {
    availableRegions,
    phoneId,
    tokenPush,
    registerLegalText,
    registerLegalUrl,
    sopladeraPostcode,
    blackFridayStore,
    loginConfig,
    registerTexts,
    /*    registerSubscribeTextApp,
    registerSubscribeUrlApp,
    registerTermsUrlApp2,
    registerTermsTextApp,
    registerTermsUrlApp,
    registerAnalysisTextApp,
    registerAnalysisUrlApp,*/
    address,
    birthDate,
    city,
    checkBoxAnalysis,
    checkBoxNews,
    checkBoxTerms,
    email,
    name,
    password,
    phone,
    province,
    surname,
    error,
    isLoading,
    checkBoxRemember,
    phoneCode,
    postalCode,
    shopCodeId,
    storeCode,
    storeCodeId,
    matched,
    sopladeraRealPostcode,
  };
};

const mapStateToPropsAction = {
  apiPostRegister,
  clearDataRegister,
  setRegisterState,
  setUserDataProps,
  setCmsState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(RegisterContainer);
