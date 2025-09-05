import React from 'react';
import { Keyboard, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '@rneui/themed';
import validationPhone from 'phone';

// Components
import {
  DinoSpacer,
  DinoText,
  TextInputLayoutPickerItemPhone,
  TitleMyAccount,
} from '../../../../components';

// Resources
import { strings } from '../../../../resources/locales/i18n';
import { Buttons, Forms, Texts } from '../../../../resources/styles/index';
import Color from '../../../../resources/values/Color';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Style } from '../../../../resources/styles';
import { TextInputSimple } from '../../../../components/TextInputSimple';
import { NewPasswordForm } from './NewPasswordForm';
import { PasswordRecoveryMethodType } from '../../../../utils/managers';
import Routing from '../../../../Routing';

const DEFAULT_TRANSLATION = {
  labelChangePassword: 'Change password',
  namePlaceholder: 'Name',
  surnamePlaceholder: 'Surname',
  emailPlaceholder: 'Email',
  phonePlaceholder: 'Phone',
  passwordPlaceholder: 'Current password*',
  passwordNewPlaceholder: 'New password*',
  passwordNewRepeatPlaceholder: 'Repeat new password*',
  checkBoxChangePassword: 'Change password',
  saveButton: 'Save',
};

const AccessDataForm = props => {
  const {
    containerStyle,
    nameValue,
    surnameValue,
    emailValue,
    passwordValue,
    passwordNewValue,
    passwordNewRepeatValue,
    checkBoxChangePasswordValue,
    onSubmit,
    onValueChange,
    error,
    errorPassword,
    isLoading,
    isLoadingPassword,
    translation,
    assets,
    state,
    setState,
    phoneValue,
    phoneCode,
    currentPhoneCode,
    currentPhone,
    dataPhoneAllowedCountries,
    recoveryMethod,
    onSubmitPassword,
    messageForNoPhone,
    removeAccountEnabled = false,
  } = props;
  const string = handleTranslation(translation);

  return (
    <KeyboardAwareScrollView extraScrollHeight={Style.PADDING2}>
      <View style={[Forms.containerForm, containerStyle]}>
        {/* Title */}
        <TitleMyAccount
          containerStyle={{ width: '100%' }}
          title={strings('myAccount.myAccessData')}
        />
        {/* Name */}
        <TextInputSimple
          uxcam
          placeholder={strings('placeholderTextSimple.name')}
          reference={input => (this.name = input)}
          label={string.namePlaceholder + ' *'}
          value={nameValue}
          field={'name'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name ? this.name.focus() : {})}
          onSubmitting={() => (this.surname ? this.surname.focus() : {})}
          containerStyle={{ marginTop: Style.PADDING_LESS5 }}
        />

        {/* Surname */}
        <TextInputSimple
          uxcam
          placeholder={strings('placeholderTextSimple.surname')}
          reference={input => (this.surname = input)}
          label={string.surnamePlaceholder + ' *'}
          value={surnameValue}
          field={'surname'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.surname ? this.surname.focus() : {})}
          onSubmitting={() => (this.email ? this.email.focus() : {})}
          containerStyle={{ marginTop: Style.PADDING_LESS5 }}
        />

        {/* Email */}
        <TextInputSimple
          placeholder={strings('placeholderTextSimple.email')}
          reference={input => (this.email = input)}
          label={string.emailPlaceholder + ' *'}
          value={emailValue}
          field={'email'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.email ? this.email.focus() : {})}
          onSubmitting={() => (this.phone ? this.phone.focus() : {})}
          containerStyle={{ marginTop: Style.PADDING_LESS5 }}
        />

        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            marginTop: Style.PADDING_LESS5,
          }}>
          <TextInputLayoutPickerItemPhone
            data={dataPhoneAllowedCountries}
            idSelect={phoneCode}
            field={'phoneCode'}
            label={strings('placeholder.mobile') + ' *'}
            error={error}
            onChange={onValueChange}
            containerViewStyle={{ flex: 0.3 }}
            selectedColor={Color.second}
            colorBorderLine={Color.black}
          />

          <View style={{ marginHorizontal: Style.PADDING_LESS5 }} />

          {/* Phone */}
          <TextInputSimple
            uxcam
            reference={input => (this.phone = input)}
            label=" "
            value={phoneValue}
            placeholder={strings('placeholderTextSimple.phone')}
            field={'phone'}
            keyboardType={'numeric'}
            autoCapitalize={'none'}
            returnKey={checkBoxChangePasswordValue ? 'next' : 'done'}
            containerStyle={{ flex: 0.7 }}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.email ? this.email.focus() : {})}
            onSubmitting={() =>
              checkBoxChangePasswordValue && this.password
                ? this.password.focus()
                : Keyboard.dismiss()
            }
          />
        </View>

        {/* Buttons */}
        {renderUpdateButton(isLoading, onSubmit, string.updateButton)}

        {removeAccountEnabled && (
          <>
            <DinoSpacer size={0.3} />
            <View style={[Buttons.containerButtonAllWidth, {justifyContent: 'center', alignItems: 'center'}]}>
              <TouchableOpacity
                style={[Buttons.buttonWhiteRedBorder, {width: 200}]}
                onPress={() => Routing.route(Routing.myAccountDeleteAccount)}
              >
                <Text style={[Buttons.buttonText, Texts.textColorRed]}>{strings('title.deleteAccount')}</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        <DinoSpacer border horizontal />
        <DinoSpacer />

        {/* Change password part */}
        <TitleMyAccount
          containerStyle={{ width: '100%' }}
          title={strings('myAccount.changePasswordTitle')}
        />
        {recoveryMethod !== PasswordRecoveryMethodType.CURRENT_PASSWORD &&
        (!currentPhone ||
          !validationPhone(currentPhone, { country: currentPhoneCode })
            .isValid) ? (
          <View style={{ width: '100%' }}>
            <DinoSpacer />
            <DinoText>{messageForNoPhone}</DinoText>
          </View>
        ) : (
          <NewPasswordForm
            {...{
              assets,
              state,
              setState,
              passwordValue,
              passwordNewValue,
              passwordNewRepeatValue,
              errorPassword,
              onValueChange,
              recoveryMethod,
              onSubmitPassword,
              isLoadingPassword,
            }}
          />
        )}
      </View>
    </KeyboardAwareScrollView>
  );
};

const handleTranslation = translation => {
  if (typeof translation === 'undefined') {
    return DEFAULT_TRANSLATION;
  }
  return {
    labelChangePassword:
      translation.labelChangePassword !== undefined
        ? translation.labelChangePassword
        : DEFAULT_TRANSLATION.labelChangePassword,

    namePlaceholder:
      translation.namePlaceholder !== undefined
        ? translation.namePlaceholder
        : DEFAULT_TRANSLATION.namePlaceholder,

    surnamePlaceholder:
      translation.surnamePlaceholder !== undefined
        ? translation.surnamePlaceholder
        : DEFAULT_TRANSLATION.surnamePlaceholder,

    emailPlaceholder:
      translation.emailPlaceholder !== undefined
        ? translation.emailPlaceholder
        : DEFAULT_TRANSLATION.emailPlaceholder,

    phonePlaceholder:
      translation.emailPlaceholder !== undefined
        ? translation.phonePlaceholder
        : DEFAULT_TRANSLATION.phonePlaceholder,

    checkBoxChangePassword:
      translation.checkBoxChangePassword !== undefined
        ? translation.checkBoxChangePassword
        : DEFAULT_TRANSLATION.checkBoxChangePassword,

    passwordPlaceholder:
      translation.passwordPlaceholder !== undefined
        ? translation.passwordPlaceholder
        : DEFAULT_TRANSLATION.passwordPlaceholder,

    passwordNewPlaceholder:
      translation.passwordNewPlaceholder !== undefined
        ? translation.passwordNewPlaceholder
        : DEFAULT_TRANSLATION.passwordNewPlaceholder,

    passwordNewRepeatPlaceholder:
      translation.passwordNewRepeatPlaceholder !== undefined
        ? translation.passwordNewRepeatPlaceholder
        : DEFAULT_TRANSLATION.passwordNewRepeatPlaceholder,

    updateButton:
      translation.saveButton !== undefined
        ? translation.saveButton
        : DEFAULT_TRANSLATION.saveButton,
  };
};

const renderUpdateButton = (isLoading, onSubmit, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={Buttons.buttonPrimary}
      textStyle={[Buttons.buttonText, Texts.textColorWhite]}
      color={Color.white}
      loading={isLoading}
      titleStyle={{
        textAlign: 'center',
        width: '100%',
      }}
      loadingStyle={{
        width: '100%',
        textAlign: 'center',
      }}
      onPress={!isLoading ? onSubmit : null}
    />
  );
};

export default AccessDataForm;
