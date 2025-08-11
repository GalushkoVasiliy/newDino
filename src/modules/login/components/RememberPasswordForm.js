import React from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View
} from 'react-native';
import {
  FormInput,
  Button,
  FormValidationMessage
} from 'react-native-elements';
// Components
import { Link, TextInputLayoutItem } from '../../../components/index';

// Resources
import {Buttons, Forms, Texts} from '../../../resources/styles/index';
import {Style} from '../../../resources/styles';
import Color from '../../../resources/values/Color';

const DEFAULT_TRANSLATION = {
  label: 'Email',
  placeholder: 'Email',
  button: 'Continue',
  instructions: 'Write your email to recover the password',
  title: 'Remember password'
};

const RememberPasswordForm = (props) => {
  const {
    enableRegister, email, error, isLoading, onCreateAccount, onSubmit, onValueChange, translation
  } = props;
  const string = handleTranslation(translation);

  return (
    <KeyboardAvoidingView
      // style={ Forms.containerForm }
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <ScrollView
        contentContainerStyle={{ width: '100%', alignItems: 'center' }}
        keyboardDismissMode={'interactive'}
        keyboardShouldPersistTaps={'handled'}
      >
        <View style={ [Forms.containerForm, Forms.width12] } >
          {/* Title and instructions */}
          <View style={ [Forms.width12, {marginBottom: Style.PADDING}] }>
            <Text style={ [Texts.titleBig, Texts.textColorPrimary, Texts.alignLeft, {fontWeight: 'normal'}] }>{ string.title }</Text>
            <Text style={ [Texts.textNormal, Texts.textColorGray, {marginTop: Style.PADDING_LESS5}] }>{ string.instructions }</Text>
          </View>

          {/* Email */}
          <TextInputLayoutItem
            reference={(input) => this.email = input}
            placeholder={string.placeholder}
            value={email}
            field={'email'}
            autoCapitalize={'none'}
            returnKey={'done'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.email) ? this.email.focus() : {}}
            onSubmitting={() => {
              Keyboard.dismiss();
              if (email) onSubmit();
            }}
          />

          {/* Bottom Fields */}
          { renderSubmitButton(isLoading, email, onSubmit, string.button) }

          {/* Create Account */}
          {!enableRegister ?
            <View/>
            :
            <Link
              containerStyle={Forms.forgotPasswordContainer}
              textStyle={Forms.forgotPasswordText}
              onPress={onCreateAccount}
            >
              {string.buttonRegister}
            </Link>
          }

          </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const handleTranslation = (translation) => {
  if (translation === undefined) return DEFAULT_TRANSLATION;

  return {
    label: (translation.label !== undefined)
      ? translation.label : DEFAULT_TRANSLATION.label,

    placeholder: (translation.placeholder !== undefined)
      ? translation.placeholder : DEFAULT_TRANSLATION.placeholder,

    button: (translation.button)
      ? translation.button : DEFAULT_TRANSLATION.button,

    buttonRegister: (translation.buttonRegister)
      ? translation.buttonRegister : DEFAULT_TRANSLATION.buttonRegister,

    instructions: (translation.instructions)
      ? translation.instructions : DEFAULT_TRANSLATION.instructions,

    title: (translation.title)
      ? translation.title : DEFAULT_TRANSLATION.title
  };
};

const renderError = (error) => {
  return (
    <FormValidationMessage containerStyle={Forms.error}>
      { error }
    </FormValidationMessage>
  );
};

const renderSubmitButton = (isLoading, email, onSubmit, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={ [Buttons.buttonPrimary, {marginTop: Style.PADDING}] }
      textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
      color={Color.white}
      loading={isLoading}
      onPress={ !isLoading ? onSubmit: null }
      // disabled={ !email || email === '' }
    />
  );
};

export default RememberPasswordForm;
