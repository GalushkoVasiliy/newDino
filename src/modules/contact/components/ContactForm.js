import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import {Button, FormInput} from 'react-native-elements';
// Components
import {
  CheckBoxItem,
  LinkLegal,
  LinkLegalBySeparator,
  TextInputLayoutItem,
} from '../../../components';
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
// Resources
import Color from '../../../resources/values/Color';
import { Buttons, Forms, Style, Texts } from '../../../resources/styles/index';
import {strings} from '../../../resources/locales/i18n';

// Types
import {LinkLegalSeparator} from 'services/app/AppTypes';

const ContactForm = (props) => {

  const {
    nameValue, surnameValue, emailValue, phoneValue, messageValue, optionValue, optionValue2, optionData, optionData2, checkBoxTerms,
    onPressLegal1, onPressLegal2, onSubmit, onValueChange, error, isLoading, isUserLogged, translation,
    containerStyle, contactLegalText, contactLegalTextEnd
  } = props;

  let hasError = false;
  let elementError = '';

  if (error) {
    error.map((item) => {
      if (item.key === 'message') {
        hasError = true;
        return elementError = item;
      }
    });
  }

  return (
      <View style={ [Forms.containerForm, containerStyle] }>
        {/* Step 1 */}
        <Text style={ [Texts.textNormal, Texts.textColorPrimary, Texts.alignLeft, styles.title] }>
          {strings('contact.labelStep1')}
        </Text>

        {/* Name */}
        <TextInputLayoutItem
          reference={(input) => this.name = input}
          placeholder={strings('placeholder.name')}
          value={nameValue}
          field={'name'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name) ? this.name.focus() : {}}
          onSubmitting={() => (this.surname) ? this.surname.focus() : {}}
        />

        {/* Surname */}
        <TextInputLayoutItem
          reference={(input) => this.surname = input}
          placeholder={strings('placeholder.surname')}
          value={surnameValue}
          field={'surname'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.surname) ? this.surname.focus() : {}}
          onSubmitting={() => (this.email) ? this.email.focus() : {}}
        />

        {/* Email */}
        <TextInputLayoutItem
          reference={(input) => this.email = input}
          placeholder={strings('placeholder.email')}
          value={emailValue}
          field={'email'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.email) ? this.email.focus() : {}}
          onSubmitting={() => (this.phone) ? this.phone.focus() : {}}
        />

        {/* Phone */}
        <TextInputLayoutItem
          reference={(input) => this.phone = input}
          placeholder={strings('placeholder.phone')}
          value={phoneValue}
          field={'phone'}
          autoCapitalize={'none'}
          keyboardType={'numeric'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.phone) ? this.phone.focus() : {}}
          onSubmitting={() => (this.message) ? this.message.focus() : {}}
        />

        {/* Step 2 */}
        <Text style={ [Texts.textNormal, Texts.textColorPrimary, Texts.alignLeft, styles.title] }>
          {strings("contact.labelStep2")}
        </Text>

        {/* Options */}
        <TextInputLayoutPickerItem
          data={optionData}
          idSelect={optionValue}
          field={'option'}
          error={error}
          selectedColor={Color.second}
          onChange={onValueChange}
        />

        {optionValue === "1" ?

        <>
          <Text style={ [Texts.textNormal, Texts.textColorPrimary, Texts.alignLeft, styles.title] }>
            {strings("contact.labelStep21")}
          </Text>

          <TextInputLayoutPickerItem
            data={optionData2}
            idSelect={optionValue2}
            field={'option2'}
            error={error}
            selectedColor={Color.second}
            onChange={onValueChange}
          />

        </>
          :
          <View/>
        }



        {/* Step 3 */}
        <Text style={ [Texts.textNormal, Texts.textColorPrimary, Texts.alignLeft, styles.title] }>
          {strings("contact.labelStep3")}
        </Text>

        {/* Message */}
        {renderInputLayoutError(hasError, elementError)}
        <FormInput
          ref={(input) => this.message = input}
          placeholder={strings('placeholder.name')}
          containerStyle={[
            Forms.input,
            Forms.inputArea,
            {
              borderColor: hasError ? Color.redError : Color.grayInputBorder,
              borderBottomColor: hasError ? Color.redError : Color.grayInputBorder
            }
          ]}
          inputStyle={ [Forms.inputText, Forms.inputTextArea, Texts.textColorSecond] }
          multiline={true}
          placeholderTextColor={Color.gray}
          underlineColorAndroid={'transparent'}
          returnKeyType={'done'}
          defaultValue={messageValue}
          onChangeText={ (text) => onValueChange('message', text) }
          onSubmitEditing={() => Keyboard.dismiss()}
        />

        <View style={{ marginTop: 10 }} />

        {
          !isUserLogged && contactLegalText.length > 0 &&
          <LinkLegalBySeparator
            legalText={contactLegalText}
            separatorStart={LinkLegalSeparator.START}
            separatorEnd={LinkLegalSeparator.END}
            onPressLink={onPressLegal1}
          />
        }

        {/*{!isUserLogged && contactLegalText.length > 0 &&*/}
        {/*  ? <Text style={[Texts.instructions, Texts.alignJustify, {marginTop: 10}]}>*/}
        {/*      {contactLegalText}*/}
        {/*      <Text onPress={onPressLegal1} style={Texts.textColorSecond}>{contactLegalTextEnd}</Text>*/}
        {/*    </Text>*/}
        {/*  : <View/>*/}
        {/*}*/}

        {/* CheckBoxTerms */}
        {
          !isUserLogged &&
          <CheckBoxItem
            field={'checkBoxTerms'}
            textStyle={Forms.checkBoxNormalText}
            text={''}
            value={checkBoxTerms}
            error={error}
            textComponent={

              <LinkLegal
                containerStyle={ Forms.checkBoxLinkContainer }
                textStyle={ Forms.checkBoxText }
                text1={strings('contact.termsAndConditions')}
                text2={''}
                text3={''}
                text4={''}
                onPress1={onPressLegal1}
                onPress2={onPressLegal2}
              />
            }
            onPress={() => onValueChange('checkBoxTerms', !checkBoxTerms)}
          />
        }

        {renderError(error)}

        {/* Button */}
        { renderSendButton(isLoading, onSubmit, strings('button.send')) }

      </View>
  );
};

const handleTranslation = (translation) => {
  if (typeof translation === 'undefined') return DEFAULT_TRANSLATION;
  return {
    labelStep1: (translation.labelStep1 !== undefined)
      ? translation.labelStep1 : DEFAULT_TRANSLATION.labelStep1,

    labelStep2: (translation.labelStep2 !== undefined)
      ? translation.labelStep2 : DEFAULT_TRANSLATION.labelStep2,

    labelStep3: (translation.labelStep3 !== undefined)
      ? translation.labelStep3 : DEFAULT_TRANSLATION.labelStep3,

    namePlaceholder: (translation.namePlaceholder !== undefined)
      ? translation.namePlaceholder : DEFAULT_TRANSLATION.namePlaceholder,

    surnamePlaceholder: (translation.surnamePlaceholder !== undefined)
      ? translation.surnamePlaceholder : DEFAULT_TRANSLATION.surnamePlaceholder,

    emailPlaceholder: (translation.emailPlaceholder !== undefined)
      ? translation.emailPlaceholder : DEFAULT_TRANSLATION.emailPlaceholder,

    phonePlaceholder: (translation.phonePlaceholder !== undefined)
      ? translation.phonePlaceholder : DEFAULT_TRANSLATION.phonePlaceholder,

    messagePlaceholder: (translation.messagePlaceholder !== undefined)
      ? translation.messagePlaceholder : DEFAULT_TRANSLATION.messagePlaceholder,

    checkBoxTermsLabel1: (translation.checkBoxTermsLabel1 !== undefined)
      ? translation.checkBoxTermsLabel1 : DEFAULT_TRANSLATION.checkBoxTermsLabel1,

    checkBoxTermsLabel2: (translation.checkBoxTermsLabel2 !== undefined)
      ? translation.checkBoxTermsLabel2 : DEFAULT_TRANSLATION.checkBoxTermsLabel2,

    sendButton: (translation.sendButton !== undefined)
      ? translation.sendButton : DEFAULT_TRANSLATION.sendButton
  };
};

const renderError = (error) => {
  if (error){
    return (
      <Text style={Forms.error}>
        {strings('placeholder.formError')}
      </Text>
    );
  }
  return <View/>
};

const renderInputLayoutError = (hasError, elementError) => {
  if (hasError) {
    return (
      <View style={Forms.inputLayoutError}>
        <Text style={Forms.inputLayoutTextError}>{elementError.value}</Text>
      </View>
    )
  }

  // No error
  return <View/>
};

const renderSendButton = (isLoading, onPress, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={ [Buttons.containerButtonAllWidth, { marginTop: Style.PADDING }]}
      buttonStyle={ [Buttons.buttonPrimary] }
      textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
      color={Color.white}
      loading={isLoading}
      onPress={!isLoading ? onPress : null}
      // disabled={ !(usernameValue && passwordValue) }
    />
  );
};

const styles = StyleSheet.create({
  title: {
    width: '100%',
    fontWeight: '800',
    marginTop: Style.PADDING3
  }
});

export default ContactForm;
