import React, { Component } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiPostLogin,
  apiPostLoginSms,
  clearDataLogin,
  clearDataRememberLogin,
  setLoginState,
} from '../actions/LoginActions';
import { setUserLogout } from '../../../services/user/UserAction';

// Components
import LoginForm from '../components/LoginForm';

// Resources
import { strings, getLocale } from '../../../resources/locales/i18n';
import Routing from '../../../Routing';
import { getAsset } from 'resources/assets/assets';
import LoginFormPasword from '../components/LoginFormPasword';
import { Style } from '../../../resources/styles';
import { apiPostRememberPassword } from '../actions/RememberPasswordActions';
import * as LoginManager from '../LoginManager';
// import TouchID from 'react-native-touch-id';
import { optionalConfigObject } from '../../categories/AtributeCategories';
import Color from '../../../resources/values/Color';

class LoginPasswordContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false,
    showFaceId: true,
    hasFaceId: false,
  };

  componentDidMount() {
    // TouchID.isSupported(optionalConfigObject).then(biometryType => {
    //   if (biometryType === 'FaceID') {
    //     this.setState({ hasFaceId: true });
    //   }
    // });
  }

  render() {
    const {
      username,
      phone,
      password,
      error,
      isLoading,
      isLoadingPostLoginSms,
      isLoadingRecoverPassword,
      enableRegister,
      dataLoginCheck,
      checkBoxRemember,
      nameRememberLogin,
      phoneRememberLogin,
      passwordRememberLogin,
    } = this.props;
    const { showFaceId, hasFaceId } = this.state;

    const securityInfo = LoginManager.getSecurityInfo(dataLoginCheck);

    if (showFaceId && passwordRememberLogin) {
      this.setState({ showFaceId: false });
      this._fingerprint();
    }

    return (
      <View style={styles.container}>
        <LoginFormPasword
          assets={this.state.assets}
          securityInfo={securityInfo}
          usernameValue={username}
          phoneValue={phone}
          passwordValue={password}
          error={error}
          isLoading={isLoading}
          isLoadingCodeSms={isLoadingPostLoginSms}
          isLoadingRecoverPassword={isLoadingRecoverPassword}
          onLinkPress={this._handleForgotPassword}
          onRegister={this._handleRegister}
          onSubmit={this._handleFormSubmit}
          onSubmitSMSCode={this._handleFormSubmitCodeSms}
          onSubmitFingerPrint={this._fingerprint}
          onValueChange={this._handleValueChange}
          onClickHere={this._onClickHere}
          translation={this._loadFormTranslation()}
          enableRegister={enableRegister}
          checkBoxRemember={checkBoxRemember}
          showPassword={this.state.showPassword}
          nameRememberLogin={nameRememberLogin || phoneRememberLogin}
          passwordRememberLogin={passwordRememberLogin}
          setState={() =>
            this.setState({ showPassword: !this.state.showPassword })
          }
          hasFaceId={hasFaceId}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _handleRegister = () => {
    const { typeOfRegister } = this.props;
    Routing.route(Routing.register, {
      closeAfterSuccess: this.props.closeAfterSuccess,
      typeOfRegister: typeOfRegister,
    });
  };

  _handleFormSubmit = async () => {
    Keyboard.dismiss();
    this.props.apiPostLogin(this.props);
  };

  _handleFormSubmitCodeSms = async () => {
    this.props.apiPostLoginSms({ ...this.props, dontValidation: true });
  };

  _handleForgotPassword = () => {
    this.props.apiPostRememberPassword(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setLoginState({ prop, value });
  };

  _fingerprint = () => {
    // return TouchID.authenticate('', optionalConfigObject)
    //   .then(() => {
    //     if (__DEV__) console.log('TouchID - Success: Authenticated!!');
    //     const {
    //       username,
    //       phone,
    //       phoneRememberLogin,
    //       usernameRememberLogin,
    //       passwordRememberLogin,
    //     } = this.props;

    //     this.props.apiPostLogin({
    //       ...this.props,
    //       username: username || usernameRememberLogin,
    //       phone: phone || phoneRememberLogin,
    //       password: passwordRememberLogin,
    //     });
    //   })
    //   .catch(error => {
    //     if (__DEV__) console.log('TouchID - Error: Not Authenticated!!');
    //   });
  };

  _onClickHere = () => {
    this.props.clearDataRememberLogin();
    Routing.route(Routing.login, { type: 'replace' });
  };

  _loadFormTranslation() {
    const { nameRememberLogin } = this.props;

    return {
      usernamePlaceholder: strings('placeholder.email'),
      phonePlaceholder: strings('placeholder.mobile'),
      passwordPlaceholder: strings('placeholder.password'),
      forgotPasswordLink: strings('button.forgotPasswordLink'),
      loginButton: strings('button.enter'),
      registerButton: strings('button.create'),
      titleLogin: nameRememberLogin
        ? strings('title.welcomeUserLogin', {name:  nameRememberLogin[0].toUpperCase() + nameRememberLogin.slice(1).toLowerCase() })
        : strings('title.introduceYourPassword'),
      descriptionLogin: strings('login.descriptionPassword'),
      titleRegister: strings('login.createNewAccount'),
      descriptionRegister: strings('login.dontHaveAccount'),
    };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Style.PADDING,
    backgroundColor: Color.white,
  },
});

const mapStateToProps = ({
  AppReducer,
  LoginReducer,
  UserReducer,
  UserExtraInfoReducer,
  LoginRememberReducer,
  RememberPasswordReducer,
}) => {
  const { enableRegister, phoneId, tokenPush } = AppReducer;
  const {
    username,
    phone,
    password,
    error,
    isLoading,
    isLoadingPostLoginSms,
    dataLoginCheck,
    checkBoxRemember,
    phoneCode,
  } = LoginReducer;
  const { nameRememberLogin, phoneRememberLogin, passwordRememberLogin } =
    LoginRememberReducer;
  const { accessToken, postalCode, matched, storeCode } = UserReducer;
  const { defaultPickupShop } = UserExtraInfoReducer;
  const { language } = getLocale;
  const { isLoading: isLoadingRecoverPassword } = RememberPasswordReducer;
  return {
    enableRegister,
    phoneId,
    tokenPush,
    username,
    password,
    phone,
    error,
    isLoading,
    isLoadingPostLoginSms,
    isLoadingRecoverPassword,
    dataLoginCheck,
    checkBoxRemember,
    phoneCode,
    nameRememberLogin,
    phoneRememberLogin,
    passwordRememberLogin,
    accessToken,
    postalCode,
    matched,
    storeCode,
    defaultPickupShop,
    locale: language,
  };
};

const mapStateToPropsAction = {
  apiPostLogin,
  apiPostLoginSms,
  apiPostRememberPassword,
  clearDataLogin,
  clearDataRememberLogin,
  setLoginState,
  setUserLogout,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(LoginPasswordContainer);
