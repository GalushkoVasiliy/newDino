import React from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View
} from 'react-native';
import {
  Button,
} from 'react-native-elements';
// Components
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';

// Resources
import { Buttons, Forms, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import {Style} from '../../../resources/styles';

const DEFAULT_TRANSLATION = {
  placeholder: 'Shop',
  sendButton: 'Start shopping',
  title: 'Choose shop'
};

const ShopsForm = (props) => {

  const {
    field, shops, shopSelected, onSubmit, onValueChange, error, isLoading, translation
  } = props;
  const string = handleTranslation(translation);

  return (
    <KeyboardAvoidingView
      // style={ [Forms.containerForm, Forms.width15] }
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
          <View style={Forms.width12}>
            {/*<Text style={ [Texts.textNormal, Texts.textColorGray] }>{ string.title }</Text>*/}
          </View>

          {/*<TextInputLayoutShopItem*/}
            {/*placeholder={string.placeholder}*/}
            {/*value={shopSelected}*/}
            {/*data={shops}*/}
            {/*field={'shopSelected'}*/}
            {/*error={error}*/}
            {/*onValueChange={onValueChange}*/}
          {/*/>*/}
          <TextInputLayoutPickerItem
            data={shops}
            idSelect={shopSelected}
            field={field}
            error={error}
            onChange={onValueChange}
          />

          {/* Bottom Fields */}
          { renderSendButton(isLoading, onSubmit, string.sendButton) }

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

ShopsForm.defaultProps = {
  // shops:        [],
  // shopSelected: {}
};

const handleTranslation = (translation) => {
  if (typeof translation === 'undefined') return DEFAULT_TRANSLATION;
  return {
    placeholder: (translation.placeholder !== undefined) ?
      translation.placeholder : DEFAULT_TRANSLATION.placeholder,

    sendButton: (translation.sendButton !== undefined) ?
      translation.sendButton : DEFAULT_TRANSLATION.sendButton,

    title: (translation.title !== undefined) ?
      translation.title : DEFAULT_TRANSLATION.title,
  };
};

const renderSendButton = (isLoading, onPress, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={ [Buttons.buttonPrimary, {marginTop: Style.PADDING}] }
      titleStyle={ [Buttons.buttonText, Texts.textColorWhite, {textAlign: 'center', width: '100%'} ] }
      color={Color.white}
      loading={isLoading}
      onPress={ onPress }
    />
  );
};

export default ShopsForm;
