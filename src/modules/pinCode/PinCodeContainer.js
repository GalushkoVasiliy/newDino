import React, { Component } from 'react';
import {
  Keyboard,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { connect } from 'react-redux';
import { getAsset } from 'resources/assets/assets';
import Title from '../checkout/components/Title';
import { Buttons, Forms, Style, Texts } from '../../resources/styles';
import Color from '../../resources/values/Color';
import { FloatingCloseButton } from '../../components';
import { TextInputSimple } from '../../components/TextInputSimple';
import { strings } from '../../resources/locales/i18n';
import { Button } from 'react-native-elements';
import {
  apiPostCustomerCodeResend,
  clearDataPinCode,
  setPinCodeDataState,
} from './PinCodeActions';
import Routing from '../../Routing';
import {
  apiPutCustomerInfo,
  apiPutCustomerNewPassword,
} from '../myAccount/accessData/AccessDataActions';
import { apiPostRegister } from '../login/actions/RegisterAction';
import moment from 'moment';
import FormValidationManager from '../../utils/managers/FormValidationManager';
import { apiPostLoginSms } from '../login/actions/LoginActions';
import * as LoginManager from '../login/LoginManager';
import { apiPutCustomerSecurity } from '../myAccount/security/SecurityActions';

let interval = 1000;

// import { getHash, startOtpListener } from 'react-native-otp-verify';
import { RecoveryPlatformType } from '../../utils/managers';
import { translationsByRecoveryPlatform } from './utils';

class PinCodeContainer extends Component {
  state = {
    assets: getAsset(),
    duration: null,
    idInterval: null,
  };

  componentDidMount() {
    this.props.clearDataPinCode();
    // getHash()
    //   .then(hash => {
    //     console.log('hashSMS', hash);
    //     // use this hash in the message.
    //   })
    //   .catch(console.log);

    // startOtpListener(message => {
    //   // extract the otp using regex e.g. the below regex extracts 4 digit otp from message
    //   if (__DEV__) {
    //     console.log('message', message);
    //   }
    //   const code = /(\d{4})/g.exec(message)[1];
    //   if (__DEV__) {
    //     console.log('code', code);
    //   }

    //   this._handleValueChange('pincode', code);
    // });
  }

  componentWillUnmount() {
    this.stopRenew();
  }

  stopRenew = () => {
    clearInterval(this.state.idInterval);
    this.setState({ idInterval: null, duration: null });
    this.props.clearDataPinCode();
  };

  startRenew = () => {
    if (!this.state.duration && this.props.dataResend.cool_down) {
      let eventTime = moment()
        .utc()
        .add(this.props.dataResend.cool_down, 's')
        .unix();
      let currentTime = moment().utc().unix();

      let diffTime = eventTime - currentTime;

      this.setState({
        duration: moment.duration(diffTime * 1000, 'milliseconds'),
      });

      const idInterval = setInterval(() => {
        const duration = moment.duration(
          this.state.duration - interval,
          'milliseconds',
        );
        this.setState({ duration });

        if (duration.minutes() === 0 && duration.seconds() <= 0) {
          this.stopRenew();
        }
      }, interval);

      this.setState({ idInterval });
    }
  };

  renderTextOnPress() {
    const duration = this.state.duration;

    if (duration) {
      let durationMinute = duration.minutes();
      let durationSecond = duration.seconds();

      if (durationMinute.toString().length === 1) {
        durationMinute = '0' + durationMinute;
      }

      if (durationSecond.toString().length === 1) {
        durationSecond = '0' + durationSecond;
      }

      return (
        <Text
          style={[
            Texts.textNormal,
            Texts.textColorGray,
            { fontWeight: '800', marginTop: Style.PADDING },
          ]}>
          {strings('label.clickHere')} {durationMinute || '00'}
          {':'}
          {durationSecond || '00'}
        </Text>
      );
    }

    return (
      <Text
        onPress={() => {
          this._apiPostCustomerCodeResend();
        }}
        style={[
          Texts.textNormal,
          Texts.textColorPrimary,
          Texts.textDecorationUnderline,
          { fontWeight: '800', marginTop: Style.PADDING },
        ]}>
        {strings('pinCode.receiveANewCode')}
      </Text>
    );
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        {this.renderContent()}
      </SafeAreaView>
    );
  }

  renderContent() {
    const {
      lastScene,
      isLoadingAccessData,
      isLoadingRegister,
      isLoadingPostLoginSms,
      isLoadingPutCustomerSecurity,
      error,
      dataLoginCheck,
      phone,
      phoneAccessData,
      pincode,
      recoveryPlatform = RecoveryPlatformType.SMS,
    } = this.props;
    const isLoading =
      isLoadingAccessData ||
      isLoadingRegister ||
      isLoadingPostLoginSms ||
      isLoadingPutCustomerSecurity;

    let phoneCheck = LoginManager.getPhone(dataLoginCheck);
    let email = LoginManager.getEmail(dataLoginCheck);

    if (lastScene === Routing.accessData) {
      phoneCheck = phoneAccessData;
    }
    const recoveryPlatformInfo = {
      [RecoveryPlatformType.SMS]: phoneCheck || phone,
      [RecoveryPlatformType.EMAIL]: email,
    };

    const { title, paragraph, inputLabel, recieveCode } =
      translationsByRecoveryPlatform[recoveryPlatform];

    return (
      <View style={styles.container}>
        <View style={styles.containerFlex}>
          <FloatingCloseButton
            containerStyle={{ paddingTop: 0, paddingRight: 0 }}
          />
          <Title title={title} textTitleStyle={{ color: Color.primary }} />
          <View style={styles.containerText}>
            <Text style={Texts.textNormal}>
              {paragraph}
              <Text
                style={{
                  fontWeight: '800',
                  ...(recoveryPlatform === RecoveryPlatformType.EMAIL
                    ? { color: Color.primary }
                    : {}),
                }}>
                {recoveryPlatformInfo[recoveryPlatform]}
              </Text>
            </Text>
            <View style={styles.containerInput}>
              <TextInputSimple
                reference={input => (this.password = input)}
                label={inputLabel}
                placeholder={strings('pinCode.enterReceivedCode')}
                value={pincode}
                field={'pincode'}
                autoCapitalize={'none'}
                keyboardType={'number-pad'}
                returnKey={'done'}
                selectTextOnFocus={true}
                error={error}
                maxLength={6}
                onValueChange={this._handleValueChange}
                onPressCurrent={() =>
                  this.password ? this.password.focus() : {}
                }
                onSubmitting={() => {
                  Keyboard.dismiss();
                }}
                autoFocus={true}
                textContentType={Platform.OS === 'ios' ? 'oneTimeCode' : ''}
                autoComplete={Platform.OS === 'ios' ? 'oneTimeCode' : 'off'}
              />
            </View>

            <View style={styles.containerText}>
              <View style={[Forms.width12, { marginBottom: Style.PADDING }]}>
                <Text style={[Texts.textNormal, Texts.textColorGray]}>
                  {recieveCode}
                  <Text
                    style={[
                      Texts.textNormal,
                      Texts.textColorBlack,
                      { fontWeight: '700' },
                    ]}>
                    {' '}
                  </Text>
                </Text>

                {this.renderTextOnPress()}
              </View>
            </View>
          </View>
        </View>
        <Button
          title={!isLoading ? strings('button.continue') : ''}
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            { marginTop: Style.PADDING2 },
          ]}
          buttonStyle={Buttons.buttonPrimary}
          textStyle={[Buttons.buttonText, Texts.textColorWhite]}
          color={Color.white}
          loading={isLoading}
          onPress={!isLoading ? () => this._onPressButton() : null}
          disabledStyle={[
            Buttons.buttonPrimary,
            { backgroundColor: Color.primaryButtonDisable },
          ]}
        />
      </View>
    );
  }

  _handleValueChange = (prop, value) => {
    this.props.setPinCodeDataState({ prop, value });
  };

  _apiPostCustomerCodeResend = () => {
    const { codeId } = this.props;
    this.props.apiPostCustomerCodeResend({ codeId }, () => this.startRenew());
  };

  _onPressButton = () => {
    const {
      codeId,
      pincode,
      lastScene,
      checkBoxRememberLogin,
      usernameLogin,
      phoneLogin,
      phoneCode,
      isPasswordRequest,
      accessToken,
      storeCode,
    } = this.props;

    const error = FormValidationManager.formPinCode(pincode);

    if (error !== null) {
      return this._handleValueChange('error', error);
    }

    this._handleValueChange('error', null);

    if (lastScene === Routing.accessData) {
      if (isPasswordRequest) {
        return this.props.apiPutCustomerNewPassword(
          { codeId, pincode, dontValidation: true, accessToken, storeCode },
          () => {
            Routing.pop();
          },
        );
      }
      this.props.apiPutCustomerInfo(
        { codeId, pincode, dontValidation: true, accessToken, storeCode },
        () => {
          Routing.pop();
        },
      );
    }

    if (lastScene === Routing.register) {
      this.props.apiPostRegister(
        { ...this.props, codeId, pincode: pincode, dontValidation: true },
        () => {
          Routing.pop();
        },
      );
    }

    if (lastScene === Routing.loginPassword) {
      this.props.apiPostLoginSms(
        {
          codeId,
          pincode,
          dontValidation: true,
          checkBoxRemember: checkBoxRememberLogin,
          username: usernameLogin,
          phone: phoneLogin,
          phoneCode,
        },
        () => {
          Routing.pop();
        },
      );
    }

    if (lastScene === Routing.myAccountSecurity) {
      this.props.apiPutCustomerSecurity(
        {
          codeId,
          pincode,
        },
        () => {
          Routing.pop();
        },
      );
    }
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING,
    paddingBottom: Style.PADDING_LESS5,
  },
  containerFlex: {
    flex: 1,
  },
  containerText: {
    paddingTop: Style.PADDING,
  },

  containerInput: {
    paddingTop: Style.PADDING5,
  },
  containerList: {
    flex: 0.85,
  },
});

const mapStateToProps = ({
  AppReducer,
  AccessDataReducer,
  UserReducer,
  PinCodeReducer,
  RegisterReducer,
  LoginReducer,
  UserExtraInfoReducer,
  SecurityReducer,
}) => {
  const { pincode, dataResend, error } = PinCodeReducer;
  const { accessToken, storeCode, postalCode } = UserReducer;
  const { isLoadingPostLoginSms, dataLoginCheck, phoneCode } = LoginReducer;
  const { phone, name, surname, checkBoxRemember, email } = RegisterReducer;

  const { blackFridayStore } = AppReducer;
  const { sopladeraRealPostcode } = UserExtraInfoReducer;
  const { isLoadingPutCustomerSecurity } = SecurityReducer;

  return {
    pincode,
    dataResend,
    error,
    isLoadingAccessData: AccessDataReducer.isLoading,
    phoneAccessData: AccessDataReducer.phone,
    isLoadingRegister: RegisterReducer.isLoading,
    usernameLogin: LoginReducer.username,
    phoneLogin: LoginReducer.phone,
    checkBoxRememberLogin: LoginReducer.checkBoxRemember,
    isLoadingPostLoginSms,
    dataLoginCheck,
    phoneCode,
    accessToken,
    storeCode,
    postalCode,
    phone,
    name,
    surname,
    checkBoxRemember,
    email,
    blackFridayStore,
    sopladeraRealPostcode,
    isLoadingPutCustomerSecurity,
  };
};

const mapStateToPropsAction = {
  apiPostRegister,
  apiPostLoginSms,
  apiPostCustomerCodeResend,
  apiPutCustomerInfo,
  apiPutCustomerNewPassword,
  apiPutCustomerSecurity,
  clearDataPinCode,
  setPinCodeDataState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(PinCodeContainer);
