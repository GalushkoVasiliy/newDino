import React, { Component } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiPostLoginCustomerCheck,
  clearDataLogin,
  setLoginState,
} from '../actions/LoginActions';
import { setUserLogout } from '../../../services/user/UserAction';

// Components
import LoginForm from '../components/LoginForm';

// Resources
import { strings, getLocale } from '../../../resources/locales/i18n';
import Routing from '../../../Routing';
import { getAsset } from 'resources/assets/assets';
import { Style } from '../../../resources/styles';
import DeviceInfo from 'react-native-device-info';

class LoginContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false,
  };

  async componentWillMount() {
    const { logout } = this.props;

    if (logout) {
      await this.props.setUserLogout();
    }

    this.props.clearDataLogin();

    const {
      codePhoneRememberLogin,
      phoneRememberLogin,
      usernameRememberLogin,
      storeCode,
    } = this.props;
    if (phoneRememberLogin || usernameRememberLogin) {
      this.props.apiPostLoginCustomerCheck({
        phoneCode: codePhoneRememberLogin,
        username: usernameRememberLogin,
        phone: phoneRememberLogin,
        storeCode,
        dontRedirect: true,
      });

      if (usernameRememberLogin) {
        this._handleValueChange('username', usernameRememberLogin);
      } else if (phoneRememberLogin) {
        this._handleValueChange('phone', phoneRememberLogin);
      }
      Routing.route(Routing.loginPassword, { type: 'replace' });
    }
  }

  componentDidMount() {
    Keyboard.dismiss();
  }

  render() {
    const {
      phoneCode,
      username,
      phone,
      error,
      isLoading,
      enableRegister,
      phoneRememberLogin,
      usernameRememberLogin,
      loginConfig,
    } = this.props;
    const { dataPhoneAllowedCountries } = loginConfig;

    if (phoneRememberLogin || usernameRememberLogin) {
      return <View />;
    }

    return (
      <View style={styles.container}>
        <LoginForm
          assets={this.state.assets}
          dataPhoneAllowedCountries={dataPhoneAllowedCountries}
          usernameValue={username}
          phoneValue={phone}
          phoneCode={phoneCode}
          error={error}
          isLoading={isLoading}
          onLinkPress={this._handleRememberPassword}
          onRegister={this._handleRegister}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          translation={this._loadFormTranslation()}
          enableRegister={enableRegister}
          showPassword={this.state.showPassword}
          setState={() =>
            this.setState({ showPassword: !this.state.showPassword })
          }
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
    this.props.apiPostLoginCustomerCheck(this.props);
  };

  _handleRememberPassword = () => {
    Routing.route(Routing.rememberPassword);
  };

  _handleValueChange = (prop, value) => {
    this.props.setLoginState({ prop, value });
  };

  _loadFormTranslation() {
    return {
      usernamePlaceholder: strings('placeholder.email'),
      phonePlaceholder: strings('placeholder.mobile'),
      passwordPlaceholder: strings('placeholder.password'),
      forgotPasswordLink: strings('button.forgotPasswordLink'),
      loginButton: strings('button.enter'),
      registerButton: strings('button.create'),
      titleLogin: strings('title.login'),
      descriptionLogin: strings('login.description'),
      titleRegister: strings('label.clickHere'),
      descriptionRegister: strings('login.dontHaveAccount'),
    };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Style.PADDING,
  },
});

const mapStateToProps = ({
  AppReducer,
  LoginReducer,
  UserReducer,
  UserExtraInfoReducer,
  LoginRememberReducer,
}) => {
  const { enableRegister, phoneId, tokenPush, loginConfig } = AppReducer;
  const { phoneCode, username, phone, error, isLoading } = LoginReducer;
  const { codePhoneRememberLogin, phoneRememberLogin, usernameRememberLogin } =
    LoginRememberReducer;
  const { accessToken, postalCode, matched, storeCode } = UserReducer;
  const { defaultPickupShop } = UserExtraInfoReducer;
  const { language } = getLocale;
  return {
    enableRegister,
    phoneId,
    tokenPush,
    loginConfig,
    phoneCode,
    username,
    phone,
    error,
    isLoading,
    accessToken,
    postalCode,
    matched,
    storeCode,
    codePhoneRememberLogin,
    phoneRememberLogin,
    usernameRememberLogin,
    defaultPickupShop,
    locale: language,
  };
};

const mapStateToPropsAction = {
  apiPostLoginCustomerCheck,
  clearDataLogin,
  setLoginState,
  setUserLogout,
};

export default connect(mapStateToProps, mapStateToPropsAction)(LoginContainer);
