import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  View
} from 'react-native';
import {FormInput} from 'react-native-elements';
// Resources
import { strings } from '../../../resources/locales/i18n';
import {Forms, Texts} from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';

const CommentsForm = (props) => {
  const {
    blackFridayStore,
    onValueChange,
    commentsValue,
  } = props;
  return (
      <View style={ [Forms.containerForm, Forms.widthFull] } >
        {/* Add Observation */}
        {/* <FormInput
          placeholder={ strings('placeholder.addDeliveryObservation') }
          ref={ (input) => this.comments = input }
          containerStyle={ [Forms.input, Forms.inputArea] }
          inputStyle={ [Forms.inputText, Forms.inputTextArea, blackFridayStore ? Texts.textColorBlack : Texts.textColorSecond] }
          multiline={true}
          placeholderTextColor={ Color.gray }
          underlineColorAndroid={ 'transparent' }
          returnKeyType={ 'done' }
          defaultValue={ commentsValue }
          onChangeText={ (text) => onValueChange('comments', text) }
          onSubmitEditing={ () => Keyboard.dismiss()}
        /> */}
      </View>
  );
};

export default CommentsForm;
