import React from 'react';
import { Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
// Resources
import { Forms, Style } from '../resources/styles';
import Color from '../resources/values/Color';

const TextInputSimple = props => {
  const {
    reference,
    containerStyle,
    style,
    borderColor = Color.black,
    placeholder,
    value,
    field,
    autoCapitalize,
    returnKey,
    keyboardType,
    editable = true,
    maxLength,
    secureTextEntry,
    selectTextOnFocus,
    error,
    onValueChange,
    onPressCurrent,
    onSubmitting,
    textColor = Color.second,
    label,
    textContentType,
    autoComplete,
    autoFocus,
    uxcam,
  } = props;
  const propUXCAM = uxcam ? {'uxcam-occlude': true} : {}

  let hasError = false;
  let elementError = '';

  if (error) {
    error?.map(item => {
      if (item.key === field) {
        hasError = true;
        elementError = item;
      }
    });
  }

  const isEditable = !editable ? Color.grayInputBorder : borderColor;
  const hasErrorColor = hasError ? Color.redError : isEditable;

  return (
    <TouchableWithoutFeedback onPress={onPressCurrent}>
      <View style={[Forms.widthFull, containerStyle]}>
        <Text
          style={{
            marginBottom: Style.PADDING_LESS5,
            color: hasErrorColor,
          }}>
          {label}
        </Text>

        <TextInput
          ref={reference}
          refInner={field}
          style={[
            Forms.inputLayoutTextSimple,
            { borderColor: hasErrorColor },
            style,
            { color: textColor },
          ]}
          placeholderTextColor={!editable && Color.grayInputBorder}
          underlineColorAndroid={'transparent'}
          autoCorrect={false}
          autoCapitalize={autoCapitalize}
          returnKeyType={returnKey}
          keyboardType={keyboardType || 'default'}
          secureTextEntry={secureTextEntry}
          selectTextOnFocus={selectTextOnFocus}
          maxLength={maxLength}
          placeholder={placeholder}
          defaultValue={value}
          editable={editable !== undefined ? editable : true}
          blurOnSubmit={false}
          onChangeText={text => onValueChange(field, text)}
          onSubmitEditing={onSubmitting}
          textContentType={textContentType}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          {...propUXCAM}
        />

        {renderInputLayoutError(hasError, elementError)}
      </View>
    </TouchableWithoutFeedback>
  );
};

const renderInputLayoutError = (error, elementError) => {
  if (error) {
    return (
      <View style={{ marginBottom: Style.PADDING }}>
        <Text style={Forms.inputLayoutTextErrorSimple}>
          {elementError.value}
        </Text>
      </View>
    );
  }

  // No error
  return <View />;
};

export { TextInputSimple };
