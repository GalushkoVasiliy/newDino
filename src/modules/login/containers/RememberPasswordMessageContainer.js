import React, { Component } from 'react';
import {
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiPostRememberPassword,
  clearDataRemember,
  setRememberPasswordState,
} from '../actions/RememberPasswordActions';

// Resources
import { strings } from '../../../resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import { TextInputSimple } from '../../../components/TextInputSimple';
import { Button } from '@rneui/themed';
import { apiPostLoginEmail, apiPostLoginSms } from '../actions/LoginActions';
import moment from 'moment';
import {
  apiPostCustomerCodeResend,
  clearDataPinCode,
} from '../../pinCode/PinCodeActions';
import { getEmail } from '../LoginManager';
import * as LoginManager from '../LoginManager';

let interval = 1000;

class RememberPasswordMessageContainer extends Component {
  state = {
    duration: null,
    idInterval: null,
  };

  componentDidMount() {
    this.props.clearDataRemember();
  }

  componentWillUnmount() {
    this.stopRenew();
  }

  render() {
    const { isLoadingPostLoginEmail, dataLoginCheck, pincode, error } =
      this.props;

    let email = LoginManager.getEmail(dataLoginCheck);

    return (
      <View style={{ flex: 1 }}>
        <ScrollView>
          <View
            style={{
              flex: 1,
              paddingTop: Style.PADDING,
              paddingHorizontal: Style.PADDING4,
            }}>
            <Text style={[Texts.titleBig, Texts.textColorPrimary]}>
              {strings('rememberPassword.title')}
            </Text>
            <Text
              style={[
                Texts.textNormal,
                Texts.textColorBlack,
                { marginTop: Style.PADDING },
              ]}>
              {strings('rememberPassword.message')}
              <Text style={[Texts.textColorPrimary, { fontWeight: '800' }]}>
                {email}
              </Text>
              {strings('rememberPassword.message2')}
            </Text>
            {/*<Text style={ [Texts.textNormal, Texts.textColorBlack, {fontWeight: '700', marginVertical: Style.PADDING}] }>
            {strings('rememberPassword.clickEmail')}
          </Text>*/}

            <View
              style={{
                height: 1.5,
                width: '100%',
                backgroundColor: Color.black,
                marginVertical: Style.PADDING,
              }}
            />

            {/*<Text style={ [Texts.textNormal, Texts.textColorBlack, {marginTop: Style.PADDING}] }>
            {strings('rememberPassword.writeCode1')}
            <Text style={ [Texts.textNormal, Texts.textColorBlack, {fontWeight: '800', marginTop: Style.PADDING}] }>
              {strings('rememberPassword.writeCode2')}
            </Text>
            {strings('rememberPassword.writeCode3')}
          </Text>*/}

            <TextInputSimple
              containerStyle={{ marginTop: Style.PADDING_LESS5 }}
              label={strings('label.enterCode')}
              placeholder={strings('pinCode.enterReceivedCode')}
              value={pincode}
              field={'pincode'}
              autoCapitalize={'none'}
              returnKey={'next'}
              error={error}
              onValueChange={this._handleValueChange}
              onPressCurrent={() => Keyboard.dismiss()}
              onSubmitting={() => {
                Keyboard.dismiss();
              }}
            />

            <Text
              style={[
                Texts.textNormal,
                Texts.textColorBlack,
                { marginTop: Style.PADDING2 },
              ]}>
              {strings('rememberPassword.receiveCode')}
              {/*            <Text style={ [Texts.textNormal, Texts.textColorBlack, {fontWeight: '800'}] }>
              {strings('rememberPassword.receiveNewCode')}
            </Text>*/}
            </Text>

            {this.renderTextOnPress()}
          </View>
        </ScrollView>
        <Button
          title={!isLoadingPostLoginEmail ? strings('button.send') : ''}
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            { padding: Style.PADDING, margin: Style.PADDING },
          ]}
          buttonStyle={[Buttons.buttonPrimary, styles.button]}
          textStyle={[Buttons.buttonText, Texts.textColorWhite]}
          color={Color.white}
          loading={isLoadingPostLoginEmail}
          titleStyle={{
            textAlign: 'center',
            width: '100%',
          }}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
          onPress={!isLoadingPostLoginEmail ? this._apiPostLoginEmail : null}
        />
      </View>
    );
  }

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

  stopRenew = () => {
    clearInterval(this.state.idInterval);
    this.setState({ idInterval: null, duration: null });
    this.props.clearDataPinCode();
    this.props.clearDataRemember();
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
          this._handleRememberPassword();
        }}
        style={[
          Texts.textNormal,
          Texts.textColorPrimary,
          Texts.textDecorationUnderline,
          { fontWeight: '800', marginTop: Style.PADDING },
        ]}>
        {strings('pinCode.receivedYourSmsCode2')}
      </Text>
    );
  }

  _apiPostLoginEmail = () => {
    this.props.apiPostLoginEmail(this.props);
  };

  _handleRememberPassword = () => {
    const { codeId } = this.props;
    this.props.apiPostCustomerCodeResend({ codeId }, () => this.startRenew());
  };

  _handleValueChange = (prop, value) => {
    this.props.setRememberPasswordState({ prop, value });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageLogo: {
    width: Style.DEVICE_WIDTH / 2,
    height: 60,
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
});

const mapStateToProps = ({
  AppReducer,
  LoginReducer,
  RememberPasswordReducer,
  PinCodeReducer,
}) => {
  const { dataResend } = PinCodeReducer;
  const { enableRegister, phoneId, tokenPush } = AppReducer;
  const { isLoadingPostLoginEmail, dataLoginCheck } = LoginReducer;
  const { pincode, error } = RememberPasswordReducer;
  return {
    enableRegister,
    phoneId,
    tokenPush,
    dataLoginCheck,
    pincode,
    dataResend,
    error,
    isLoadingPostLoginEmail,
  };
};

const mapStateToPropsAction = {
  clearDataRemember,
  clearDataPinCode,
  apiPostLoginSms,
  apiPostLoginEmail,
  apiPostCustomerCodeResend,
  apiPostRememberPassword,
  setRememberPasswordState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(RememberPasswordMessageContainer);
