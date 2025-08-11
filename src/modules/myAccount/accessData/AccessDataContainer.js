import React, { Component } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiGetCustomerInfo,
  apiPutCustomerInfo,
  apiPutCustomerNewPassword,
  clearAccessData,
  setAccessDataState,
} from './AccessDataActions';

// Components
import AccessDataForm from './components/AccessDataForm';

// Resources
import { strings } from '../../../resources/locales/i18n';
import { Style } from '../../../resources/styles';
import { getAsset } from '../../../resources/assets/assets';
import Routing from '../../../Routing';
import { setCheckoutState } from '../../checkout/CheckoutAction';

class AccessDataContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false,
    showNewPassword: false,
    showRepeatNewPassword: false,
  };

  componentDidMount() {
    this.props.clearAccessData();
    this._apiGetCustomerInfo();
  }

  render() {
    const {
      checkBoxChangePassword,
      email,
      name,
      password,
      passwordNew,
      passwordNewRepeat,
      surname,
      error,
      errorPassword,
      isLoading,
      isLoadingPassword,
      phone,
      loginConfig,
      phoneCode,
      currentPhoneCode,
      currentPhone,
      recoveryMethod,
      messageForNoPhone,
      removeCustomer,
    } = this.props;

    const { dataPhoneAllowedCountries } = loginConfig;

    return (
      <View style={styles.container}>
        <AccessDataForm
          assets={this.state.assets}
          containerStyle={styles.form}
          nameValue={name}
          phoneValue={phone}
          surnameValue={surname}
          emailValue={email}
          passwordValue={password}
          passwordNewValue={passwordNew}
          passwordNewRepeatValue={passwordNewRepeat}
          checkBoxChangePasswordValue={checkBoxChangePassword}
          dataPhoneAllowedCountries={dataPhoneAllowedCountries}
          phoneCode={phoneCode}
          error={error}
          errorPassword={errorPassword}
          isLoading={isLoading}
          isLodingPassword={isLoadingPassword}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          translation={this._loadFormTranslation()}
          state={this.state}
          setState={this._handleValueStateChange}
          onSubmitPassword={this._handlePasswordFormSubmit}
          recoveryMethod={recoveryMethod}
          messageForNoPhone={messageForNoPhone}
          currentPhoneCode={currentPhoneCode}
          currentPhone={currentPhone}
          removeAccountEnabled={removeCustomer?.enabled}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCustomerInfo = () => {
    this.props.apiGetCustomerInfo(this.props);
  };

  _handleFormSubmit = async () => {
    Keyboard.dismiss();

    const { emailOriginal, email, checkoutPassword, password } = this.props;

    if (email !== emailOriginal && !checkoutPassword && !password) {
      Routing.route(Routing.lightBoxPassword, {
        callBackSuccess: () => this._handleFormSubmit(),
        description: strings('myAccount.changePassword'),
      });
      return;
    }

    this.props.apiPutCustomerInfo(this.props);
    this.props.setCheckoutState({ prop: 'password', value: '' });
  };

  _handlePasswordFormSubmit = async () => {
    Keyboard.dismiss();

    this.props.apiPutCustomerNewPassword(this.props);
  };
  _handleValueChange = (prop, value) => {
    this.props.setAccessDataState({ prop, value });
  };

  _handleValueStateChange = (prop, value) => {
    this.setState({ [prop]: value });
  };

  _loadFormTranslation() {
    return {
      labelChangePassword: strings('label.changePassword'),
      namePlaceholder: strings('placeholder.name'),
      surnamePlaceholder: strings('placeholder.surname'),
      emailPlaceholder: strings('placeholder.email'),
      passwordPlaceholder: strings('placeholder.password'),
      phonePlaceholder: strings('placeholder.phone'),
      passwordNewPlaceholder: strings('placeholder.passwordCurrent'),
      passwordNewRepeatPlaceholder: strings('placeholder.passwordNewRepeat'),
      checkBoxChangePassword: strings('placeholder.changePassword'),
      saveButton: strings('button.save'),
    };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: Style.PADDING,
  },
});

const mapStateToProps = ({
  AppReducer,
  AccessDataReducer,
  CheckoutReducer,
  UserReducer,
}) => {
  const {
    checkBoxChangePassword,
    email,
    emailOriginal,
    name,
    password,
    passwordNew,
    passwordNewRepeat,
    surname,
    error,
    errorPassword,
    isLoading,
    isLoadingPassword,
    phone,
    phoneCode,
    currentPhoneCode,
    currentPhone,
  } = AccessDataReducer;
  const { accessToken, storeCode } = UserReducer;
  const {
    loginConfig,
    customerPasswordConfig: {
      customer_password_method,
      code_method,
      phone_message,
    },
    removeCustomer,
  } = AppReducer;

  const checkoutPassword = CheckoutReducer.password;

  return {
    checkBoxChangePassword,
    email,
    name,
    emailOriginal,
    password,
    passwordNew,
    passwordNewRepeat,
    surname,
    error,
    errorPassword,
    isLoading,
    isLoadingPassword,
    phone,
    accessToken,
    storeCode,
    checkoutPassword,
    phoneCode,
    currentPhoneCode,
    currentPhone,
    loginConfig,
    recoveryMethod: customer_password_method,
    recoveryPlatform: code_method,
    messageForNoPhone: phone_message,
    removeCustomer,
  };
};

const mapStateToPropsAction = {
  apiGetCustomerInfo,
  apiPutCustomerInfo,
  apiPutCustomerNewPassword,
  clearAccessData,
  setAccessDataState,
  setCheckoutState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(AccessDataContainer);
