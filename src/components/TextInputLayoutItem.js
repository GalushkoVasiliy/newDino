import React, { Component } from 'react';
import {
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View
} from 'react-native';

// Components
import { TextInputLayout } from './TextInputLayout';

// Resources
import {Forms, Style} from '../resources/styles';
import Color from '../resources/values/Color';


const TextInputLayoutItem = (props) => {
  const {
    reference, containerStyle, style, borderColor, placeholder, value, field,
    autoCapitalize, returnKey, keyboardType, editable, maxLength,
    secureTextEntry, selectTextOnFocus, error, onValueChange, onPressCurrent, onSubmitting,
    textColor, uxcam
  } = props;
  const propUXCAM = uxcam ? {'uxcam-occlude': true} : {}

  const border = borderColor ? borderColor : Color.grayInputBorder;
  const textColorInput = textColor ? textColor : Color.second;

  let hasError = false;
  let elementError = '';

  if (error) {
    error.map((item) => {
      if (item.key === field) {
        hasError = true;
        return elementError = item;
      }
    });
  }

  return (
    <TouchableWithoutFeedback
      onPress={onPressCurrent}
    >
      <View style={ [Forms.widthFull, containerStyle] }>
        {renderInputLayoutError(hasError, elementError)}
        <TextInputLayout
          style={
            [
              Forms.input,
              style,
              {
                borderColor: hasError ? Color.redError : border,
                borderBottomColor: hasError ? Color.redError : border
              }
            ]
          }
          labelText={placeholder}
          labelFontSize={Style.FONT_SIZE_SMALLER}
          focusColor={Color.gray}
          hintColor={Color.gray}
          // errorColor={Color.redError}
          // checkValid={ t => console.log("error: ", error && error.key === key) }
        >

          <TextInput
            ref={ reference }
            refInner={ field }
            style={ [Forms.inputLayoutText, {color: textColorInput}] }
            underlineColorAndroid={ 'transparent' }
            autoCorrect={ false }
            autoCapitalize={ autoCapitalize }
            returnKeyType={ returnKey }
            keyboardType={ keyboardType ? keyboardType : 'default' }
            secureTextEntry={ secureTextEntry }
            selectTextOnFocus={ selectTextOnFocus }
            maxLength={ maxLength }
            defaultValue={ value }
            editable={ editable !== undefined ? editable : true }
            blurOnSubmit={ false }
            onChangeText={ (text) => onValueChange(field, text) }
            onSubmitEditing={ onSubmitting }
            {...propUXCAM}
          />
        </TextInputLayout>
      </View>
    </TouchableWithoutFeedback>
  );
};

const renderInputLayoutError = (error, elementError) => {
  if (error){
    return (
      <View style={Forms.inputLayoutError}>
        <Text style={Forms.inputLayoutTextError}>{elementError.value}</Text>
      </View>
    );
  };

  // No error
  return <View/>
};

export { TextInputLayoutItem };
