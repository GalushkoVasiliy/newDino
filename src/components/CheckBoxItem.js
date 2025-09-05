import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { CheckBox } from '@rneui/themed';


// Resources

import { Forms, SizeType, Texts } from '../resources/styles';
import Color from '../resources/values/Color';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

const CheckBoxItem = props => {
  const {
    containerStyle,
    containerStyleCheckBox,
    textStyle,
    field,
    text,
    textComponent,
    value,
    size,
    checkedIcon,
    checkedColor,
    uncheckedIcon,
    uncheckedColor,
    error,
    disabled,
    onPress,
  } = props;

  let hasError = false;
  let elementError = '';

  if (error) {
    error.map(item => {
      if (item.key === field) {
        hasError = true;
        return (elementError = item);
      }
    });
  }

  console.log('=========================== value', checkedColor, uncheckedColor);

  return (
    <TouchableOpacity style={{ width: '100%' }} onPress={onPress}>
      {renderCheckBoxError(hasError, elementError)}
      <View style={[Forms.checkBoxContainer, containerStyle]}>
        {/* <CheckBox 
          containerStyle={[Forms.checkBox, containerStyleCheckBox]}
          checkedColor={checkedColor}
          uncheckedColor={uncheckedColor}
          // checkedIcon={checkedIcon}
          // uncheckedIcon={uncheckedIcon}
          size={size}
          checked={value}
          disabled={disabled}
          onPress={onPress}
        /> */}
        <CheckBox 
          containerStyle={[Forms.checkBox, containerStyleCheckBox]}
          center
          iconType="font-awesome-5"
          checkedIcon="check-square"
          uncheckedIcon="square"
          checkedColor={Color.primary}
          uncheckedColor={Color.grayInputBorder}
          checked={value}
          onPress={onPress}
        />
        <View
          style={{
            flex: 1,
            borderColor:
              error && error.key === field
                ? Color.redError
                : Color.grayInputBorder,
            borderWidth: error && error.key === field ? 1 : 0,
            borderRadius: SizeType.BORDER_RADIUS,
            padding: error && error.key === field ? 5 : 0,
          }}>
          {textComponent || (
            <Text style={[Forms.checkBoxText, Texts.textSmall, textStyle]}>
              {text}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const renderCheckBoxError = (hasError, elementError) => {
  if (hasError) {
    return (
      <View style={Forms.inputLayoutError}>
        <Text style={Forms.inputLayoutTextError} numberOfLines={2}>
          {elementError.value}
        </Text>
      </View>
    );
  }

  // No error
  return <View />;
};

CheckBoxItem.defaultProps = {
  size: 20,
  checkedColor: Color.primary,
  uncheckedColor: '#BFBFBF',
  checkedIcon: 'square',
  uncheckedIcon: 'square-o',
};

export { CheckBoxItem };
