import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View
} from 'react-native';
import {
  Button,
  FormValidationMessage
} from 'react-native-elements';
// Components
import {TextInputLayoutItem} from '../../../components';

// Resources
import { Buttons, Forms, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import {Style} from '../../../resources/styles';

const DEFAULT_TRANSLATION = {
  postalCodePlaceholder: 'Postal Code',
  sendButton: 'Start shopping',
  instructions: 'Introduce your Postal Code and we show you the best products offer in your place',
  title: 'Introduce your Postal Code',
  welcome: 'Welcome!'
};

const PostalCodeForm = (props) => {

  const {
    postalCodeValue, onSubmit, onValueChange, error, isLoading, translation
  } = props;
  const string = translation;

  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <ScrollView
        contentContainerStyle={{ width: '100%', alignItems: 'center' }}
        scrollEnabled={false}
        keyboardDismissMode={'interactive'}
        keyboardShouldPersistTaps={'handled'}
      >
        <View style={ [Forms.containerForm, Forms.width12, {marginBottom: 0}] } >
          {/* Title and instructions */}
          <View style={ [Forms.width12, {marginBottom: Style.PADDING}] }>
            <Text style={ [Texts.textNormal, Texts.textColorGray] }>{ string.welcome }</Text>
            <Text style={ [Texts.titleBig, Texts.textColorPrimary, Texts.alignLeft, {fontWeight: 'normal'}] }>{ string.title }</Text>
            <Text style={ [Texts.textNormal, Texts.textColorGray, {marginTop: Style.PADDING_LESS5}] }>{ string.instructions }</Text>
          </View>

          {/* PostalCode */}
          <TextInputLayoutItem
            reference={(input) => this.postalCode = input}
            placeholder={string.postalCodePlaceholder}
            value={postalCodeValue}
            field={'postalCode'}
            autoCapitalize={'none'}
            returnKey={'done'}
            keyboardType={'numeric'}
            error={error}
            maxLength={5}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.postalCode) ? this.postalCode.focus() : {}}
            onSubmitting={() => {
              Keyboard.dismiss();
              onSubmit()
            }}
          />

          {/* Bottom Fields */}
          { renderSendButton(isLoading, onSubmit, string.sendButton) }

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const handleTranslation = (translation) => {
  if (typeof translation === 'undefined') return DEFAULT_TRANSLATION;
  return {
    deliveryZonePlaceholder: (translation.deliveryZonePlaceholder !== undefined) ?
      translation.deliveryZonePlaceholder : DEFAULT_TRANSLATION.deliveryZonePlaceholder,

    postalCodePlaceholder: (translation.postalCodePlaceholder !== undefined) ?
      translation.postalCodePlaceholder : DEFAULT_TRANSLATION.postalCodePlaceholder,

    sendButton: (translation.sendButton !== undefined) ?
      translation.sendButton : DEFAULT_TRANSLATION.sendButton,

    instructions: (translation.instructions !== undefined) ?
      translation.instructions : DEFAULT_TRANSLATION.instructions,

    title: (translation.title !== undefined) ?
      translation.title : DEFAULT_TRANSLATION.title,

    welcome: (translation.welcome !== undefined) ?
      translation.welcome : DEFAULT_TRANSLATION.welcome
  };
};

const renderSendButton = (isLoading, onPress, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={ [Buttons.buttonPrimary, {marginTop: Style.PADDING}] }
      textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
      color={Color.white}
      loading={isLoading}
      onPress={ onPress }
    />
  );
};

export default PostalCodeForm;
