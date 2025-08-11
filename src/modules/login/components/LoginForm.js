import React from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  View,
} from 'react-native';
import {
  FormInput,
  Button,
  FormValidationMessage,
} from 'react-native-elements';
// Components

// Resources
import {
  Buttons,
  Forms,
  InputSize,
  Style,
  Texts,
} from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { bindActionCreators } from 'redux';
import { TextInputSimple } from '../../../components/TextInputSimple';
import { strings } from '../../../resources/locales/i18n';
import * as LoginManager from '../LoginManager';
import { getSecurityInfoValidatedPhone } from '../LoginManager';
import {
  CheckBoxItem,
  TextInputLayoutPickerItem,
  TextInputLayoutPickerItemPhone,
} from '../../../components';

const DEFAULT_TRANSLATION = {
  usernameLabel: 'Email',
  usernamePlaceholder: 'Email',
  phonePlaceholder: 'Phone',
  passwordLabel: 'Password',
  passwordPlaceholder: 'Password',
  forgotPasswordLink: 'Remember password',
  loginButton: 'Enter',
  registerButton: 'Create your account',
  titleLogin: 'Login',
  titleRegister: 'Create a HiperDino account',
  descriptionLogin: 'I have already an account.',
  descriptionRegister:
    'Please, introduce your information to create a new account.',
};

const LoginForm = props => {
  const {
    usernameValue,
    passwordValue,
    error,
    isLoading,
    onRegister,
    enableRegister,
    onSubmit,
    onValueChange,
    translation,
    phoneValue,
    phoneCode,
    dataPhoneAllowedCountries,
  } = props;
  const string = handleTranslation(translation);

  return (
    <ScrollView
      contentContainerStyle={{ width: '100%', alignItems: 'center' }}
      extraScrollHeight={Style.PADDING2}
      keyboardShouldPersistTaps={'handled'}>
      <View style={[Forms.containerForm, Forms.width12, { flex: 0.6 }]}>
        {/* Title */}
        <View style={Forms.width12}>
          <Text
            style={[
              Texts.titleBig,
              Texts.textColorPrimary,
              Texts.alignLeft,
              { fontWeight: '600' },
            ]}>
            {string.titleLogin}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorBlack,
              { marginVertical: Style.PADDING2 },
            ]}>
            {string.descriptionLogin}
          </Text>
        </View>

        {/* phone */}

        <View style={{ flexDirection: 'row' }}>
          <TextInputLayoutPickerItemPhone
            data={dataPhoneAllowedCountries}
            idSelect={phoneCode}
            field={'phoneCode'}
            error={error}
            onChange={onValueChange}
            label={string.phonePlaceholder}
            containerViewStyle={{ flex: 0.3 }}
            colorBorderLine={
              usernameValue ? Color.grayInputBorder : Color.black
            }
            selectedColor={Color.second}
            disabled={usernameValue}
          />

          <View style={{ marginHorizontal: Style.PADDING_LESS5 }} />

          <TextInputSimple
            uxcam
            label={' '}
            editable={!usernameValue}
            reference={input => (this.phone = input)}
            placeholder={strings('placeholderTextSimple.phone')}
            value={phoneValue}
            field={'phone'}
            autoCapitalize={'none'}
            returnKey={'next'}
            keyboardType={'numeric'}
            error={error}
            onValueChange={onValueChange}
            containerStyle={{ flex: 0.7 }}
            onPressCurrent={() => Keyboard.dismiss()}
            onSubmitting={() => {
              Keyboard.dismiss();
              if (phoneValue) onSubmit();
            }}
          />
        </View>

        <TextInputSimple
          style={{ marginBottom: 0 }}
          label={string.usernamePlaceholder}
          editable={!phoneValue}
          reference={input => (this.username = input)}
          placeholder={strings('placeholderTextSimple.email')}
          value={usernameValue}
          field={'username'}
          autoCapitalize={'none'}
          returnKey={'next'}
          keyboardType={'email-address'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => Keyboard.dismiss()}
          onSubmitting={() => {
            Keyboard.dismiss();
            if (usernameValue) onSubmit();
          }}
        />

        <View />

        {/* Login button */}
        {renderLoginButton(
          isLoading,
          onSubmit,
          string.loginButton,
          (phoneValue && phoneCode) || usernameValue,
        )}
      </View>

      {/* Register */}
      {!enableRegister ? (
        <View />
      ) : (
        <View
          style={[
            Forms.containerForm,
            Forms.width12,
            {
              flex: 0.4,
              justifyContent: 'center',
              marginTop: Style.PADDING,
            },
          ]}>
          <View style={[Forms.width12, { marginBottom: Style.PADDING }]}>
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {string.descriptionRegister}
              {/*<Text style={ [Texts.textNormal, Texts.textColorBlack, {fontWeight: '700'}] }>{ strings('login.dontHaveAccount2') }</Text>*/}
            </Text>
            <Text
              onPress={() => {
                onRegister();
              }}
              style={[
                Texts.textNormal,
                Texts.textColorPrimary,
                Texts.textDecorationUnderline,
                { fontWeight: '800', marginTop: Style.PADDING },
              ]}>
              {strings('login.dontHaveAccount2')}
            </Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const handleTranslation = translation => {
  if (typeof translation === 'undefined') return DEFAULT_TRANSLATION;
  return {
    usernameLabel:
      translation.usernameLabel !== undefined
        ? translation.usernameLabel
        : DEFAULT_TRANSLATION.usernameLabel,

    usernamePlaceholder:
      translation.usernamePlaceholder !== undefined
        ? translation.usernamePlaceholder
        : DEFAULT_TRANSLATION.usernamePlaceholder,

    phonePlaceholder:
      translation.phonePlaceholder !== undefined
        ? translation.phonePlaceholder
        : DEFAULT_TRANSLATION.phonePlaceholder,

    passwordLabel:
      translation.passwordLabel !== undefined
        ? translation.passwordLabel
        : DEFAULT_TRANSLATION.passwordLabel,

    passwordPlaceholder:
      translation.passwordPlaceholder !== undefined
        ? translation.passwordPlaceholder
        : DEFAULT_TRANSLATION.passwordPlaceholder,

    forgotPasswordLink:
      translation.forgotPasswordLink !== undefined
        ? translation.forgotPasswordLink
        : DEFAULT_TRANSLATION.forgotPasswordLink,

    loginButton:
      translation.loginButton !== undefined
        ? translation.loginButton
        : DEFAULT_TRANSLATION.loginButton,

    registerButton:
      translation.registerButton !== undefined
        ? translation.registerButton
        : DEFAULT_TRANSLATION.registerButton,

    titleLogin:
      translation.titleLogin !== undefined
        ? translation.titleLogin
        : DEFAULT_TRANSLATION.titleLogin,

    titleRegister:
      translation.titleRegister !== undefined
        ? translation.titleRegister
        : DEFAULT_TRANSLATION.titleRegister,

    descriptionLogin:
      translation.descriptionLogin !== undefined
        ? translation.descriptionLogin
        : DEFAULT_TRANSLATION.descriptionLogin,

    descriptionRegister:
      translation.descriptionRegister !== undefined
        ? translation.descriptionRegister
        : DEFAULT_TRANSLATION.descriptionRegister,
  };
};

const renderError = error => {
  return (
    <FormValidationMessage containerStyle={Forms.error}>
      {error}
    </FormValidationMessage>
  );
};

const renderLoginButton = (isLoading, onSubmit, title, disableButton) => {
  return (
    <Button
      title={!isLoading ? strings('button.continue') : ''}
      containerViewStyle={[Buttons.containerButtonAllWidth]}
      buttonStyle={Buttons.buttonPrimary}
      textStyle={[Buttons.buttonText, Texts.textColorWhite]}
      color={Color.white}
      loading={isLoading}
      onPress={!isLoading ? onSubmit : null}
      disabled={!disableButton}
      disabledStyle={[
        Buttons.buttonPrimary,
        { backgroundColor: Color.primaryButtonDisable },
      ]}
    />
  );
};

const renderRegisterButton = (onPress, title) => {
  return (
    <Button
      title={title}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={[Buttons.buttonPrimary, Buttons.backgroundSecond]}
      textStyle={[Buttons.buttonText, Texts.textColorWhite]}
      onPress={onPress}
    />
  );
};

export default LoginForm;
