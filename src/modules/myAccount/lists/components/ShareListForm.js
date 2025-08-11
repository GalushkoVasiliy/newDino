import React from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View
} from 'react-native';
import {Button} from 'react-native-elements';
// Components
import {TextInputLayoutItem} from '../../../../components';

// Resources
import {Buttons, Forms, Style, Texts} from '../../../../resources/styles/index';
import Color from '../../../../resources/values/Color';


const DEFAULT_TRANSLATION = {
  placeholder: 'Email',
  button: 'Share list'
};

const ShareListForm = (props) => {
  const { containerStyle, emailValue, error, isLoading, translation, onSubmit, onValueChange } = props;
  const string = handleTranslation(translation);

  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <ScrollView
        contentContainerStyle={{ width: '100%' }}
        keyboardDismissMode={'interactive'}
        keyboardShouldPersistTaps={'handled'}
      >
        <View style={ [Forms.width12, containerStyle] }>
          {/* Email */}
          <TextInputLayoutItem
            reference={(input) => this.email = input}
            placeholder={string.placeholder}
            value={emailValue}
            field={'emailToShare'}
            autoCapitalize={'none'}
            returnKey={'done'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.email) ? this.email.focus() : {}}
            onSubmitting={() => {
              Keyboard.dismiss();
              onSubmit();
            } }
          />

          {/* Button */}
          { renderButton(string.button, isLoading, onSubmit) }

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const handleTranslation = (translation) => {
  if (typeof translation === 'undefined') return DEFAULT_TRANSLATION;
  return {
    placeholder: (translation.placeholder !== undefined)
      ? translation.placeholder : DEFAULT_TRANSLATION.placeholder,

    button: (translation.button !== undefined)
      ? translation.button : DEFAULT_TRANSLATION.button
  };
};

const renderButton = (title, isLoading, onSubmit) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={ [Buttons.containerButtonAllWidth, {marginTop: Style.PADDING}] }
      buttonStyle={ Buttons.buttonPrimary }
      textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
      color={Color.white}
      loading={isLoading}
      onPress={!isLoading ? onSubmit : null}
    />
  );
};

export default ShareListForm;
