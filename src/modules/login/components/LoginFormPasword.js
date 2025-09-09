import React from 'react';
import {
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  View,
} from 'react-native';
import { Button } from '@rneui/themed';
// Components
import { CheckBoxItem, Link, Loading } from '../../../components/index';

// Resources
import { Buttons, Forms, Style, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import { TextInputSimple } from '../../../components/TextInputSimple';
import { strings } from '../../../resources/locales/i18n';

const DEFAULT_TRANSLATION = {
  usernameLabel: 'Email',
  usernamePlaceholder: 'Email',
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
import * as LoginManager from '../LoginManager';

const LoginForm = props => {
  const {
    assets,
    usernameValue,
    phoneValue,
    passwordValue,
    error,
    isLoading,
    isLoadingCodeSms,
    isLoadingRecoverPassword,
    onLinkPress,
    onSubmit,
    onValueChange,
    onSubmitSMSCode,
    translation,
    showPassword,
    setState,
    securityInfo,
    checkBoxRemember,
    nameRememberLogin,
    onClickHere,
    onSubmitFingerPrint,
    passwordRememberLogin,
    hasFaceId,
  } = props;
  const string = handleTranslation(translation);

  const securityInfoValidatedPhone =
    LoginManager.getSecurityInfoValidatedPhone(securityInfo);
  const securityInfoFingerPrintActive = passwordRememberLogin;

  return (
    <ScrollView
      contentContainerStyle={{ width: '100%', alignItems: 'center' }}
      extraScrollHeight={Style.PADDING2}
      keyboardShouldPersistTaps={'handled'}>
      <View
        style={[
          Forms.containerForm,
          Forms.width12,
          { flex: 0.6, marginBottom: 50 },
        ]}>
        {/* Title */}
        <View style={[Forms.width12]}>
          <Text
            style={[
              Texts.titleBig,
              Texts.alignCenter,
              Texts.textColorPrimary,
              Texts.alignLeft,
              { fontWeight: '600' },
            ]}>
            {string.titleLogin}
          </Text>
        </View>

        <View style={{ alignItems: 'flex-start' }}>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorBlack,
              { marginVertical: Style.PADDING2 },
            ]}>
            {usernameValue
              ? strings('login.descriptionPasswordEmail')
              : strings('login.descriptionPasswordPhone')}
          </Text>

          <Text style={[Texts.textNormal, Texts.textColorBlack]}>
            {usernameValue
              ? string.usernamePlaceholder
              : string.phonePlaceholder}
          </Text>

          <Text
            style={[
              Texts.textNormal,
              Texts.textColorPrimary,
              { marginBottom: Style.PADDING },
            ]}>
            {usernameValue || phoneValue}
          </Text>
        </View>

        {/* Password */}
        <View style={{ width: '100%' }}>
          <TextInputSimple
            uxcam
            reference={input => (this.password = input)}
            //label={string.passwordPlaceholder}
            label={string.passwordPlaceholder}
            placeholder={strings('title.introduceYourPassword')}
            value={passwordValue}
            field={'password'}
            autoCapitalize={'none'}
            returnKey={'done'}
            secureTextEntry={!showPassword}
            selectTextOnFocus={true}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.password ? this.password.focus() : {})}
            onSubmitting={() => {
              Keyboard.dismiss();
              if (passwordValue) onSubmit();
            }}
          />

          <TouchableOpacity
            style={Forms.viewEyesPasswordSimple}
            onPress={() => setState()}>
            <Image source={assets.eye} style={Forms.viewEyesPasswordImage} />
          </TouchableOpacity>
        </View>
        <View />

        {!nameRememberLogin ? (
          <CheckBoxItem
            textStyle={Forms.checkBoxNormalText}
            text={strings('label.remember')}
            value={checkBoxRemember}
            onPress={() => onValueChange('checkBoxRemember', !checkBoxRemember)}
          />
        ) : (
          <></>
        )}

        {/* Forgot Password */}

        {isLoadingRecoverPassword ? (
          <View style={{ paddingVertical: Style.PADDING2 }}>
            <Loading size={'small'} color={Color.gray} />
          </View>
        ) : (
          <Link
            containerStyle={Forms.forgotPasswordContainer}
            textStyle={
              isLoadingRecoverPassword
                ? Forms.forgotPasswordTextLoading
                : Forms.forgotPasswordText
            }
            onPress={onLinkPress}
            disabled={isLoadingRecoverPassword}>
            {string.forgotPasswordLink}
          </Link>
        )}

        {/* Login button */}
        {renderLoginButton(isLoading, onSubmit, string.loginButton, passwordValue)}

        {securityInfoValidatedPhone || securityInfoFingerPrintActive ? (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: Style.PADDING,
            }}>
            <View style={{ flex: 0.25, height: 1, backgroundColor: 'black' }} />
            <Text
              style={[
                Texts.textNormal,
                Texts.textColorBlack,
                Texts.alignCenter,
                { flex: 0.5 },
              ]}>
              {strings('login.otherOption')}
            </Text>
            <View style={{ flex: 0.25, height: 1, backgroundColor: 'black' }} />
          </View>
        ) : (
          <></>
        )}

        {securityInfoValidatedPhone ? (
          <View style={[Buttons.containerButtonAllWidth, { marginTop: Style.PADDING_LESS5 }]}>
            <Button
              title={!isLoadingCodeSms ? strings('button.requestSMSCode') : ''}
              containerViewStyle={Buttons.containerButtonAllWidth}
              buttonStyle={[
                Buttons.buttonPrimary,
                {
                  justifyContent: 'center',
                  alignItems: 'center',
                },
                !isLoadingCodeSms && {
                  backgroundColor: Color.primaryButtonDisable,
                },
              ]}
              titleStyle={[Buttons.buttonText, Texts.textColorWhite]}
              color={Color.white}
              disabled={!isLoadingCodeSms}
              loadingStyle={{
                width: '100%',
                alignItems: 'center'
              }}
              loading={isLoadingCodeSms}
              onPress={!isLoadingCodeSms ? onSubmitSMSCode : null}
            />
          </View>
        ) : (
          <></>
        )}

        {securityInfoFingerPrintActive ? (
          <Button
            title={
              hasFaceId
                ? strings('button.faceId')
                : strings('button.fingerprint')
            }
            containerViewStyle={[
              Buttons.containerButtonAllWidth,
              { marginTop: Style.PADDING_LESS5 },
            ]}
            buttonStyle={Buttons.buttonWhitePrimaryBorder}
            titleStyle={[Buttons.buttonText, Texts.textColorPrimary]}
            color={Color.primary}
            onPress={onSubmitFingerPrint}
            disabled={isLoading}
            // disabled={ !(usernameValue && passwordValue) }
          />
        ) : (
          <></>
        )}

        {nameRememberLogin ? (
          <>
            <Text
              style={[
                Texts.textNormal,
                Texts.textColorBlack,
                { marginVertical: Style.PADDING_LESS5, fontWeight: '800' },
              ]}>
              {strings('login.changeUser1', { value: nameRememberLogin })}
              <Text style={[{ fontWeight: 'normal' }]}>
                {strings('login.changeUser2')}
              </Text>
            </Text>
            <Text
              onPress={() => onClickHere()}
              style={[
                Texts.textNormal,
                Texts.textColorPrimary,
                { fontWeight: '800' },
              ]}>
              {strings('label.clickHere')}
            </Text>
          </>
        ) : (
          <></>
        )}
      </View>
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

const renderLoginButton = (isLoading, onSubmit, title, passwordValue) => {
  return (
    // <View style={[Buttons.containerButtonAllWidth]}>
    //   <TouchableOpacity
    //     onPress={!isLoading ? onSubmit : null}
    //     disabled={passwordValue?.length === 0 || isLoading}
    //     style={[
    //       Buttons.buttonPrimary,
    //       { justifyContent: 'center', alignItems: 'center' },
    //       passwordValue?.length === 0 && { backgroundColor: Color.primaryButtonDisable },
    //     ]}>
    //     <Text
    //       style={[
    //         Buttons.buttonText,
    //         Texts.textColorWhite,
    //       ]}>
    //       {!isLoading ? strings('title.login') : ''}
    //     </Text>
    //   </TouchableOpacity>
    // </View>
    <Button
      title={!isLoading ? strings('title.login') : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={[
        Buttons.buttonPrimary,
        { justifyContent: 'center', alignItems: 'center' },
        passwordValue?.length === 0 && {
          backgroundColor: Color.primaryButtonDisable,
        },
      ]}
      titleStyle={[Buttons.buttonText, Texts.textColorWhite]}
      color={Color.white}
      loading={isLoading}
      loadingStyle={{
        width: '100%',
        alignItems: 'center'
      }}
      onPress={!isLoading ? onSubmit : null}
      disabled={passwordValue?.length === 0 || isLoading}
    />
  );
};

export default LoginForm;
