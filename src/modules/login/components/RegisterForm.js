import React from 'react';
import {
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button, FormLabel } from 'react-native-elements';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

// Components
import {
  CheckBoxItem,
  DinoSpacer,
  LinkLegalBySeparator,
  TextInputLayoutDatePickerItem,
  TextInputLayoutPickerItemPhone,
} from 'components';

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';

// Types
import { LinkLegalSeparator } from 'services/app/AppTypes';
import { TextInputSimple } from '../../../components/TextInputSimple';

const DEFAULT_TRANSLATION = {
  namePlaceholder: 'Name',
  surnamePlaceholder: 'Surname',
  emailPlaceholder: 'Email',
  phonePlaceholder: 'Phone',
  birthDatePlaceholder: 'Birthdate',
  passwordPlaceholder: 'Password',
  addressPlaceholder: 'Address',
  cityPlaceholder: 'City',
  postalCodePlaceholder: 'Postal Code',
  provincePlaceholder: 'Province',
  checkBoxAnalysisPlaceholder: '',
  checkBoxNewsPlaceholder: '',
  checkBoxTermsPlaceholder: '',
  legalText: strings('register.legalText'),
  registerButton: 'Register',
  labelAddress: 'Address',
  labelPersonalData: 'Personal Data',
  title: 'Register',
};

//let errorOld: '';

const RegisterForm = props => {
  const {
    assets,
    nameValue,
    surnameValue,
    emailValue,
    phoneValue,
    birthDateValue,
    passwordValue,
    //addressValue,
    //cityValue,
    postalCodeValue,
    //provinceValue,
    //provinceData,
    checkBoxAnalysis,
    checkBoxNews,
    checkBoxTerms,
    legalText,
    error,
    isLoading,
    onPressLegal1,
    //onPressLegal2,
    onSubmit,
    onValueChange,
    onValueChangePostalCode,
    translation,
    matched,
    showPassword,
    setState,
    checkBoxRemember,
    phoneCode,
    dataPhoneAllowedCountries,
    registerSubscribeUrlApp = () => null,
    registerTermsUrlApp = () => null,
    registerTermsSecondUrlApp = () => null,
    registerAnalysisUrlApp = () => null,
  } = props;
  const string = handleTranslation(translation);
  /*
  if (this._scrollView && error && errorOld !== error) {
    errorOld = error;
    this._scrollView.scrollTo({ y: (2 * InputSize.INPUT_50) + 150 })
  }
  */

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ width: '100%', alignItems: 'center' }}
      extraScrollHeight={Style.PADDING2}
      keyboardShouldPersistTaps={'handled'}
      scrollIndicatorInsets={{ top: 1, bottom: 1 }}>
      <View style={[Forms.containerForm, Forms.width12]}>
        {/* Title */}
        <View style={Forms.width12}>
          <Text
            style={[
              Texts.titleBig,
              Texts.textColorPrimary,
              Texts.alignLeft,
              { fontWeight: 'normal', marginBottom: 0 },
            ]}>
            {string.title}
          </Text>
        </View>

        {/* Personal Data part */}
        <FormLabel
          containerStyle={Forms.formLabelContainer}
          labelStyle={Forms.formLabel}>
          {string.labelPersonalData}
        </FormLabel>

        {/* Name */}
        <TextInputSimple
          reference={input => (this.name = input)}
          label={string.namePlaceholder + ' *'}
          placeholder={strings('placeholderTextSimple.name')}
          value={nameValue}
          field={'name'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name ? this.name.focus() : {})}
          onSubmitting={() => (this.surname ? this.surname.focus() : {})}
        />

        {/* Surname */}
        <TextInputSimple
          reference={input => (this.surname = input)}
          label={string.surnamePlaceholder + ' *'}
          placeholder={strings('placeholderTextSimple.surname')}
          value={surnameValue}
          field={'surname'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.surname ? this.surname.focus() : {})}
          onSubmitting={() => (this.email ? this.email.focus() : {})}
        />

        {/* Email */}
        <TextInputSimple
          reference={input => (this.email = input)}
          label={string.emailPlaceholder + ' *'}
          value={emailValue}
          field={'email'}
          placeholder={strings('placeholderTextSimple.email')}
          keyboardType={'email-address'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.email ? this.email.focus() : {})}
          onSubmitting={() => (this.phone ? this.phone.focus() : {})}
        />

        <View style={{ flexDirection: 'row', marginTop: Style.PADDING_LESS1 }}>
          <TextInputLayoutPickerItemPhone
            data={dataPhoneAllowedCountries}
            label={strings('placeholder.mobile') + ' *'}
            idSelect={phoneCode}
            field={'phoneCode'}
            error={error}
            onChange={onValueChange}
            containerViewStyle={{ flex: 0.3 }}
            selectedColor={Color.second}
            colorBorderLine={Color.black}
          />

          <View style={{ marginHorizontal: Style.PADDING_LESS5 }} />

          {/* Phone */}
          <TextInputSimple
            reference={input => (this.phone = input)}
            label=" "
            value={phoneValue}
            field={'phone'}
            autoCapitalize={'none'}
            placeholder={strings('placeholderTextSimple.phone')}
            returnKey={'next'}
            keyboardType={'numeric'}
            error={error}
            containerStyle={{ flex: 0.7 }}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.phone ? this.phone.focus() : {})}
            onSubmitting={() => (this.password ? this.password.focus() : {})}
          />
        </View>

        {/* BirthDate */}
        <TextInputLayoutDatePickerItem
          reference={input => (this.datePicker = input)}
          label={string.birthDatePlaceholder + ' *'}
          value={birthDateValue}
          field={'birthDate'}
          error={error}
          onValueChange={onValueChange}
          colorBorderLine={Color.black}
        />

        <View style={{ marginTop: Style.PADDING_LESS5 }} />

        {/* Password */}
        <View style={{ width: '100%' }}>
          <TextInputSimple
            reference={input => (this.password = input)}
            label={string.passwordPlaceholder + ' *'}
            placeholder={strings('title.introduceYourPassword')}
            value={passwordValue}
            field={'password'}
            autoCapitalize={'none'}
            returnKey={'next'}
            secureTextEntry={!showPassword}
            selectTextOnFocus={true}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.password ? this.password.focus() : {})}
            onSubmitting={() => (this.address ? this.address.focus() : {})}
          />

          <TouchableOpacity
            style={Forms.viewEyesPasswordSimple}
            onPress={() => setState()}>
            <Image source={assets.eye} style={Forms.viewEyesPasswordImage} />
          </TouchableOpacity>
        </View>

        {/* Address part */}
        {/*          <FormLabel
            containerStyle={ Forms.formLabelContainer }
            labelStyle={ Forms.formLabel }
          >
            { string.labelAddress }
          </FormLabel>*/}

        {/*  Address
          <TextInputSimple
            reference={(input) => this.address = input}
            placeholder={string.addressPlaceholder}
            value={addressValue}
            field={'address'}
            autoCapitalize={'none'}
            returnKey={'next'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.address) ? this.address.focus() : {}}
            onSubmitting={() => (this.city) ? this.city.focus() : {}}
          />

           City
          <TextInputSimple
            reference={(input) => this.city = input}
            placeholder={string.cityPlaceholder}
            value={cityValue}
            field={'city'}
            autoCapitalize={'none'}
            returnKey={'done'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.city) ? this.city.focus() : {}}
            onSubmitting={() => Keyboard.dismiss()}
          />*/}

        {/* PostalCode */}
        <TextInputSimple
          reference={input => (this.postalCode = input)}
          label={string.postalCodePlaceholder + ' *'}
          style={{ backgroundColor: matched ? Color.lightGrey : Color.white }}
          value={postalCodeValue}
          field={'postalCode'}
          autoCapitalize={'none'}
          returnKey={'done'}
          keyboardType={'numeric'}
          placeholder={strings('placeholderTextSimple.postalCode')}
          editable={!matched}
          error={error}
          onValueChange={onValueChangePostalCode}
          onPressCurrent={() =>
            this.postalCode ? this.postalCode.focus() : {}
          }
          onSubmitting={() => Keyboard.dismiss()}
        />

        {/* CheckBoxAnalysis */}
        <CheckBoxItem
          textStyle={Forms.checkBoxNormalText}
          text={strings('label.remember')}
          value={checkBoxRemember}
          onPress={() => onValueChange('checkBoxRemember', !checkBoxRemember)}
        />

        {/* Province */}
        {/*<TextInputLayoutProvinceItem*/}
        {/*placeholder={string.provincePlaceholder}*/}
        {/*value={provinceValue}*/}
        {/*data={provinceData}*/}
        {/*field={'province'}*/}
        {/*pickerSize={ButtonSize.BUTTON_65}*/}
        {/*error={error}*/}
        {/*onValueChange={onValueChange}*/}
        {/*/>*/}
        {/*<TextInputLayoutPickerItem
            data={provinceData}
            idSelect={provinceValue}
            field={'province'}
            error={error}
            selectedColor={Color.second}
            onChange={onValueChange}
          />*/}

        <DinoSpacer />

        <LinkLegalBySeparator
          legalText={legalText}
          separatorStart={LinkLegalSeparator.START}
          separatorEnd={LinkLegalSeparator.END}
          onPressLink={onPressLegal1}
          textLinkStyle={styles.linkText}
        />
        {/*<Text style={[Texts.textNormal, Texts.alignJustify]}>*/}
        {/*  {legalText}{' '}*/}
        {/*  <Text style={Texts.textColorSecond} onPress={ ()=> onPressLegal1() }>*/}
        {/*    {strings('label.privacyPolicy')}*/}
        {/*  </Text>*/}
        {/*</Text>*/}

        {/* CheckBoxTerms */}
        <CheckBoxItem
          field={'checkBoxTerms'}
          textStyle={Forms.checkBoxNormalText}
          text={''}
          value={checkBoxTerms}
          error={error}
          textComponent={
            <LinkLegalBySeparator
              legalText={string.checkBoxTermsPlaceholder}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              onPressLink={registerTermsUrlApp}
              onPressSecondLink={registerTermsSecondUrlApp}
              textStyle={styles.texStyle}
              textLinkStyle={styles.linkText}
            />
          }
          onPress={() => onValueChange('checkBoxTerms', !checkBoxTerms)}
        />

        {/* CheckBoxNews */}
        <CheckBoxItem
          textStyle={Forms.checkBoxNormalText}
          text={string.checkBoxNewsPlaceholder}
          value={checkBoxNews}
          textComponent={
            <LinkLegalBySeparator
              legalText={string.checkBoxNewsPlaceholder}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              onPressLink={registerSubscribeUrlApp}
              textStyle={styles.texStyle}
              textLinkStyle={styles.linkText}
            />
          }
          onPress={() => onValueChange('checkBoxNews', !checkBoxNews)}
        />

        {/* CheckBoxAnalysis */}
        <CheckBoxItem
          textStyle={Forms.checkBoxNormalText}
          text={''}
          value={checkBoxAnalysis}
          textComponent={
            <LinkLegalBySeparator
              legalText={string.checkBoxAnalysisPlaceholder}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              onPressLink={registerAnalysisUrlApp}
              textStyle={styles.texStyle}
              textLinkStyle={styles.linkText}
            />
          }
          onPress={() => onValueChange('checkBoxAnalysis', !checkBoxAnalysis)}
        />

        {renderError(error)}

        {/* Button */}
        {renderRegisterButton(isLoading, onSubmit, string.registerButton)}
      </View>
    </KeyboardAwareScrollView>
  );
};

const handleTranslation = translation => {
  if (typeof translation === 'undefined') {
    return DEFAULT_TRANSLATION;
  }
  return {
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
      translation.phonePlaceholder !== undefined
        ? translation.phonePlaceholder
        : DEFAULT_TRANSLATION.phonePlaceholder,

    birthDatePlaceholder:
      translation.birthDatePlaceholder !== undefined
        ? translation.birthDatePlaceholder
        : DEFAULT_TRANSLATION.birthDatePlaceholder,

    passwordPlaceholder:
      translation.passwordPlaceholder !== undefined
        ? translation.passwordPlaceholder
        : DEFAULT_TRANSLATION.passwordPlaceholder,

    addressPlaceholder:
      translation.addressPlaceholder !== undefined
        ? translation.addressPlaceholder
        : DEFAULT_TRANSLATION.addressPlaceholder,

    cityPlaceholder:
      translation.cityPlaceholder !== undefined
        ? translation.cityPlaceholder
        : DEFAULT_TRANSLATION.cityPlaceholder,

    postalCodePlaceholder:
      translation.postalCodePlaceholder !== undefined
        ? translation.postalCodePlaceholder
        : DEFAULT_TRANSLATION.postalCodePlaceholder,

    provincePlaceholder:
      translation.provincePlaceholder !== undefined
        ? translation.provincePlaceholder
        : DEFAULT_TRANSLATION.provincePlaceholder,

    checkBoxNewsPlaceholder:
      translation.checkBoxNewsPlaceholder !== undefined
        ? translation.checkBoxNewsPlaceholder
        : DEFAULT_TRANSLATION.checkBoxNewsPlaceholder,

    checkBoxAnalysisPlaceholder:
      translation.checkBoxAnalysisPlaceholder !== undefined
        ? translation.checkBoxAnalysisPlaceholder
        : DEFAULT_TRANSLATION.checkBoxAnalysisPlaceholder,

    checkBoxTermsPlaceholder:
      translation.checkBoxTermsPlaceholder !== undefined
        ? translation.checkBoxTermsPlaceholder
        : DEFAULT_TRANSLATION.checkBoxTermsPlaceholder,

    registerButton:
      translation.registerButton !== undefined
        ? translation.registerButton
        : DEFAULT_TRANSLATION.registerButton,

    labelAddress:
      translation.labelAddress !== undefined
        ? translation.labelAddress
        : DEFAULT_TRANSLATION.labelAddress,

    labelPersonalData:
      translation.labelPersonalData !== undefined
        ? translation.labelPersonalData
        : DEFAULT_TRANSLATION.labelPersonalData,

    title:
      translation.title !== undefined
        ? translation.title
        : DEFAULT_TRANSLATION.title,
  };
};

const renderError = error => {
  if (error) {
    return <Text style={Forms.error}>{strings('placeholder.formError')}</Text>;
  }
  return <View />;
};

const renderRegisterButton = (isLoading, onSubmit, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={[
        Buttons.containerButtonAllWidth,
        { marginTop: Style.PADDING },
      ]}
      buttonStyle={Buttons.buttonPrimary}
      textStyle={[Buttons.buttonText, Texts.textColorWhite]}
      color={Color.white}
      loading={isLoading}
      onPress={!isLoading ? onSubmit : null}
      // disabled={ !(usernameValue && passwordValue) }
    />
  );
};

const styles = StyleSheet.create({
  linkText: {
    color: Color.primary,
    textDecorationLine: 'underline',
  },
  texStyle: {
    marginTop: 0,
    marginBottom: 0,
  },
});
export default RegisterForm;
