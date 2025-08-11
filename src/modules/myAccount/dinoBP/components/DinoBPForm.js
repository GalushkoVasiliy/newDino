import React from 'react'
import {
  Image,
  Keyboard, Linking,
  Text, TouchableOpacity,
  View
} from 'react-native';
import {
  Button,
} from 'react-native-elements';
// Components
import {LinkLegalBySeparator, TextInputLayoutItem} from '../../../../components';

// Resources
import { strings } from '../../../../resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from '../../../../resources/styles/index';
import Color from '../../../../resources/values/Color';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Config from 'react-native-config';
import {LinkLegalSeparator} from "../../../../services/app/AppTypes";

const DEFAULT_TRANSLATION = {
  cardNumberPlaceholder: 'Card',
  usernamePlaceholder: 'Username',
  passwordPlaceholder: 'Password',
  titleLogin: 'Login',
  titleRegister: 'Register on DinoBP Plan',
  descriptionLogin: 'DinoBP Plan.',
  descriptionRegister: 'Please, introduce your information to create a new account.',
  buttonContinue: 'Continue',
  buttonRegister: 'Create account',
};

const DinoBPForm = (props) => {
  const {
    cardNumberValue, usernameValue, passwordValue, onSubmit, onRegister,
    onValueChange, error, isLoading, isIntoMyAccount, translation, containerStyle,
    showPassword, setState, assets, isLoginFromWallet, dinoBpHomeUrl, dinoBpResetUrl, dinoBpHomeText
  } = props;
  const string = handleTranslation(translation);

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ width: '100%', alignItems: 'center' }}
      extraScrollHeight={Style.PADDING2}
      keyboardShouldPersistTaps={'handled'}
    >
      <View style={[Forms.containerForm, Forms.width12, containerStyle]} >
        {/* Title */}
        {isLoginFromWallet ?
          <View style={Forms.width12}>
            <Text style={[Texts.title, Texts.textColorThird, Texts.alignLeft]}>
              {strings('title.applyDinoBP')}
            </Text>
          </View>
          :
          isIntoMyAccount === false &&
          <View style={Forms.width12}>
            <Text style={[Texts.textNormal, Texts.textColorGray]}>{string.descriptionLogin}</Text>
            <Text style={[Texts.titleBig, Texts.textColorPrimary, Texts.alignLeft, { fontWeight: 'normal' }]}>{string.titleLogin}</Text>
          </View>
        }

        {/* CardNumber */}
        {!isLoginFromWallet ?
          <>
            <TextInputLayoutItem
              reference={(input) => this.cardNumber = input}
              placeholder={strings('dinoBP.cardDinoBP')}
              value={cardNumberValue}
              field={'cardNumber'}
              autoCapitalize={'none'}
              keyboardType={'numeric'}
              returnKey={'next'}
              error={error}
              onValueChange={onValueChange}
              onPressCurrent={() => (this.cardNumber) ? this.cardNumber.focus() : {}}
              onSubmitting={() => (this.password) ? this.password.focus() : {}}
            />

            <View style={{ width: '100%', marginTop: Style.PADDING_LESS2 }}>
              <Text style={[Texts.textSmaller, Texts.alignLeft, Texts.textColorGray]}>
                {strings('dinoBP.cardDescription')}
              </Text>
            </View>
          </>
          : <View />
        }

        {/* Username */}
        <TextInputLayoutItem
          reference={(input) => this.username = input}
          placeholder={strings('dinoBP.userDinoBP')}
          value={usernameValue}
          field={'username'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.username) ? this.username.focus() : {}}
          onSubmitting={() => (this.password) ? this.password.focus() : {}}
        />

        {/* Password */}
        <View style={{ width: "100%" }}>
          <TextInputLayoutItem
            reference={(input) => this.password = input}
            placeholder={strings('dinoBP.passwordDinoBP')}
            value={passwordValue}
            field={'password'}
            autoCapitalize={'none'}
            returnKey={'done'}
            secureTextEntry={!showPassword}
            selectTextOnFocus={true}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.password) ? this.password.focus() : {}}
            onSubmitting={() => {
              Keyboard.dismiss();
              if (usernameValue && passwordValue) onSubmit();
            }}
          />
          <TouchableOpacity
            style={Forms.viewEyesPassword}
            onPress={() => setState()} >
            <Image
              source={assets.eye}
              style={Forms.viewEyesPasswordImage}
            />
          </TouchableOpacity>
        </View>
        <View />

        {/* Buttons */}
        {renderLoginButton(string.buttonContinue, isLoading, onSubmit)}

        <Text style={[Texts.textNormal, Texts.alignLeft, Texts.textColorGray, { marginTop: Style.PADDING }]}>
          {strings("dinoBP.contactServiceStart")}
          <Text
            onPress={() => Linking.openURL(dinoBpResetUrl).catch(error => console.error('An error occurred', error))}
            style={Texts.textColorPrimary} >
            {strings("dinoBP.contactServiceMedium")}
          </Text>
          {strings("dinoBP.contactServiceFinish")}
        </Text>
        {!isLoginFromWallet ?
          <>
            <View style={[Forms.containerForm, Forms.width12, { justifyContent: 'center', marginTop: Style.PADDING3, marginBottom: 0 }]} >
              <View style={[Forms.width12, { marginBottom: Style.PADDING }]}>
                <Text style={[Texts.titleBig, Texts.textColorPrimary, Texts.alignLeft, { fontWeight: 'normal' }]}>{string.titleRegister}</Text>
                <Text style={[Texts.textNormal, Texts.textColorGray]}>{string.descriptionRegister}</Text>
              </View>
              {renderRegisterButton(strings('button.createAccountDinoBP'), onRegister)}
            </View>

            <LinkLegalBySeparator
              legalText={dinoBpHomeText}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              onPressLink={() => Linking.openURL(dinoBpHomeUrl).catch(error => console.error('An error occurred', error))}
              textStyle={[Texts.textSmall, Texts.alignLeft, Texts.textColorGray, { marginTop: Style.PADDING, width: '100%' }]}
            />
          </>
          : <View />
        }

        </View>
    </KeyboardAwareScrollView>
  );
};

DinoBPForm.defaultProps = {
  isIntoMyAccount: false
};

const handleTranslation = (translation) => {
  if (typeof translation === 'undefined') return DEFAULT_TRANSLATION;
  return {
    cardNumberPlaceholder: (translation.cardNumberPlaceholder)
      ? translation.cardNumberPlaceholder : DEFAULT_TRANSLATION.cardNumberPlaceholder,

    usernamePlaceholder: (translation.usernamePlaceholder)
      ? translation.usernamePlaceholder : DEFAULT_TRANSLATION.usernamePlaceholder,

    passwordPlaceholder: (translation.passwordPlaceholder)
      ? translation.passwordPlaceholder : DEFAULT_TRANSLATION.passwordPlaceholder,

    titleLogin: (translation.titleLogin)
      ? translation.titleLogin : DEFAULT_TRANSLATION.titleLogin,

    titleRegister: (translation.titleRegister)
      ? translation.titleRegister : DEFAULT_TRANSLATION.titleRegister,

    descriptionLogin: (translation.descriptionLogin)
      ? translation.descriptionLogin : DEFAULT_TRANSLATION.descriptionLogin,

    descriptionRegister: (translation.descriptionRegister)
      ? translation.descriptionRegister : DEFAULT_TRANSLATION.descriptionRegister,

    buttonContinue: (translation.buttonContinue)
      ? translation.buttonContinue : DEFAULT_TRANSLATION.buttonContinue,

    buttonRegister: (translation.buttonRegister)
      ? translation.buttonRegister : DEFAULT_TRANSLATION.buttonRegister
  };
};

const renderLoginButton = (title, isLoading, onSubmit) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={Buttons.buttonPrimary}
      textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
      color={Color.white}
      loading={isLoading}
      onPress={ !isLoading ? onSubmit : null }
    />
  );
};

const renderRegisterButton = (title, onPress) => {
  return (
    <Button
      title={ title }
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={Buttons.buttonWhitePrimaryBorder}
      textStyle={ [Buttons.buttonTextBold, Texts.textColorPrimary] }
      onPress={ onPress }
    />
  );
};

export default DinoBPForm;
