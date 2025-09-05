import React, { Component, useEffect } from 'react';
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
import Color from '../../../resources/values/Color';

const LoginContainer1 = (props) => {
  const [assets, setAssets] = useState(getAsset());
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    Keyboard.dismiss();
  }, []);

  useLayoutEffect(async () => {
    console.log('=== LoginContainer componentWillMount START ===');
    console.log('Props:', props);
    
    const { logout } = props;
    console.log('Logout prop:', logout);

    if (logout) {
      console.log('=== Logout detected, calling setUserLogout ===');
      await this.props.setUserLogout();
    }

    props.clearDataLogin();

    const {
      codePhoneRememberLogin,
      phoneRememberLogin,
      usernameRememberLogin,
      storeCode,
    } = props;

    if (phoneRememberLogin || usernameRememberLogin) {
      console.log('=== Found remembered login data, calling apiPostLoginCustomerCheck ===');
      props.apiPostLoginCustomerCheck({
        phoneCode: codePhoneRememberLogin,
        username: usernameRememberLogin,
        phone: phoneRememberLogin,
        storeCode,
        dontRedirect: true,
      });

      if (usernameRememberLogin) {
        console.log('=== Setting username from remembered data ===');
        this._handleValueChange('username', usernameRememberLogin);
      } else if (phoneRememberLogin) {
        console.log('=== Setting phone from remembered data ===');
        this._handleValueChange('phone', phoneRememberLogin);
      }
      
      console.log('=== Redirecting to loginPassword ===');
      console.log('Routing.loginPassword:', Routing.loginPassword);
      Routing.route(Routing.loginPassword, { type: 'replace' });
    }
  }, [])


  /** PRIVATE METHODS **/
  _handleRegister = () => {
    const { typeOfRegister } = props;
    Routing.route(Routing.register, {
      closeAfterSuccess: props.closeAfterSuccess,
      typeOfRegister: typeOfRegister,
    });
  };

  _handleFormSubmit = async () => {
    console.log('=== _handleFormSubmit START ===');
    console.log('Form props:', props);
    console.log('Username:', props.username);
    console.log('Phone:', props.phone);
    console.log('PhoneCode:', props.phoneCode);
    console.log('StoreCode:', props.storeCode);
    
    Keyboard.dismiss();
    console.log('=== Calling apiPostLoginCustomerCheck ===');
    
    try {
      await props.apiPostLoginCustomerCheck(this.props);
      console.log('=== apiPostLoginCustomerCheck completed ===');
    } catch (error) {
      console.log('=== Error in apiPostLoginCustomerCheck ===', error);
    }
    
    console.log('=== _handleFormSubmit END ===');
  };

  _handleRememberPassword = () => {
    Routing.route(Routing.rememberPassword);
  };

  _handleValueChange = (prop, value) => {
    props.setLoginState({ prop, value });
  };

  _loadFormTranslation =() => {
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
  } = props;
  const { dataPhoneAllowedCountries } = loginConfig;

  if (phoneRememberLogin || usernameRememberLogin) {
    return <View />;
  }

  return (
    <View style={styles.container}>
      <LoginForm
        assets={assets}
        dataPhoneAllowedCountries={dataPhoneAllowedCountries}
        usernameValue={username}
        phoneValue={phone}
        phoneCode={phoneCode}
        error={error}
        isLoading={isLoading}
        onLinkPress={_handleRememberPassword}
        onRegister={_handleRegister}
        onSubmit={_handleFormSubmit}
        onValueChange={_handleValueChange}
        translation={_loadFormTranslation()}
        enableRegister={enableRegister}
        showPassword={showPassword}
        setState={() =>
          setShowPassword((val) => !val)
        }
      />
    </View>
  );
}



class LoginContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false,
  };

  async componentWillMount() {
    console.log('=== LoginContainer componentWillMount START ===');
    console.log('Props:', this.props);
    
    const { logout } = this.props;
    console.log('Logout prop:', logout);

    if (logout) {
      console.log('=== Logout detected, calling setUserLogout ===');
      await this.props.setUserLogout();
    }

    console.log('=== Clearing login data ===');
    this.props.clearDataLogin();

    const {
      codePhoneRememberLogin,
      phoneRememberLogin,
      usernameRememberLogin,
      storeCode,
    } = this.props;
    
    console.log('Remembered data:', {
      codePhoneRememberLogin,
      phoneRememberLogin,
      usernameRememberLogin,
      storeCode,
    });
    
    if (phoneRememberLogin || usernameRememberLogin) {
      console.log('=== Found remembered login data, calling apiPostLoginCustomerCheck ===');
      this.props.apiPostLoginCustomerCheck({
        phoneCode: codePhoneRememberLogin,
        username: usernameRememberLogin,
        phone: phoneRememberLogin,
        storeCode,
        dontRedirect: true,
      });

      if (usernameRememberLogin) {
        console.log('=== Setting username from remembered data ===');
        this._handleValueChange('username', usernameRememberLogin);
      } else if (phoneRememberLogin) {
        console.log('=== Setting phone from remembered data ===');
        this._handleValueChange('phone', phoneRememberLogin);
      }
      
      console.log('=== Redirecting to loginPassword ===');
      console.log('Routing.loginPassword:', Routing.loginPassword);
      Routing.route(Routing.loginPassword, { type: 'replace' });
    }
    
    console.log('=== LoginContainer componentWillMount END ===');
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
    console.log('=== _handleFormSubmit START ===');
    console.log('Form props:', this.props);
    console.log('Username:', this.props.username);
    console.log('Phone:', this.props.phone);
    console.log('PhoneCode:', this.props.phoneCode);
    console.log('StoreCode:', this.props.storeCode);
    
    Keyboard.dismiss();
    console.log('=== Calling apiPostLoginCustomerCheck ===');
    
    try {
      await this.props.apiPostLoginCustomerCheck(this.props);
      console.log('=== apiPostLoginCustomerCheck completed ===');
    } catch (error) {
      console.log('=== Error in apiPostLoginCustomerCheck ===', error);
    }
    
    console.log('=== _handleFormSubmit END ===');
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
    backgroundColor: Color.white,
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
