import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View,
  ScrollView, Platform
} from 'react-native';
import {Button, FormInput} from 'react-native-elements';
// Components
import {
  CheckBoxItem,
  LinkLegal,
  TextInputLayoutItem,
  TextInputLayoutPickerItem
} from '../../../components';

// Resources
import Color from '../../../resources/values/Color';
import { Buttons, Forms, Style, Texts } from '../../../resources/styles/index';
import {strings} from '../../../resources/locales/i18n';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';


const SponsoredForm = (props) => {

  const {
    nameValue, emailValue, messageValue, checkBoxTerms, onPressLegal1, onPressLegal2,
    onSubmit, onValueChange, error, isLoading, containerStyle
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
    <KeyboardAwareScrollView
      extraHeight={ Platform.OS === 'ios' ? 0 : Style.PADDING2 }
      extraScrollHeight={ Platform.OS === 'ios' ? Style.PADDING2 : 0 }
      enableOnAndroid={false}
    >
      <View style={ [Forms.containerForm, containerStyle] }>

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
          onSubmitting={() => (this.message) ? this.message.focus() : {}}
        />

        {/* Message */}
        {renderInputLayoutError(hasError, elementError)}
        <FormInput
          ref={(input) => this.message = input}
          placeholder={strings('placeholder.message')}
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

        {/* CheckBoxTerms */}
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
              text1={strings('label.acceptThe')}
              text2={strings('label.privacyPolicy')}
              text3={''}
              text4={''}
              onPress1={onPressLegal1}
              onPress2={onPressLegal2}
            />
          }
          onPress={() => onValueChange('checkBoxTerms', !checkBoxTerms)}
        />

        {/* Button */}
        { renderSendButton(isLoading, onSubmit, strings('button.send'),) }

      </View>
    </KeyboardAwareScrollView>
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

export default SponsoredForm;
