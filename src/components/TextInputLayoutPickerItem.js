import React, { useEffect } from 'react';
import {
  Platform,
  Text,
  View
} from 'react-native';
import SelectInput from 'react-native-input-select';

// Resources
import {strings} from '../resources/locales/i18n';
import {Forms, InputSize, Style,} from '../resources/styles';
import Color from '../resources/values/Color';


const TextInputLayoutPickerItem = (props) => {
  const {
    backgroundColor,
    containerStyle,
    disabledBackgroundColor,
    error,
    data,
    disabled,
    field,
    idSelect,
    selectedColor,
    onChange,
    label,
    colorBorderLine,
    containerViewStyle,
    placeholder
  } = props;

  useEffect(() => {
    console.log('idSelect inside: ', idSelect);
    console.log('===============================================', data);
  }, [idSelect, data]);


  const colorActive = selectedColor ? selectedColor : Color.primary;
  const colorItem   = (!idSelect) ? Color.gray : colorActive;
  const inputBackgroundColor = disabledBackgroundColor ? disabledBackgroundColor : '';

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

  return(
    <View style={[{width : '100%'}]} pointerEvents={disabled ? 'none' : 'auto'}>
      {label ? <Text style={{marginBottom: -Style.PADDING_LESS5, color: Color.black}}>{label}</Text> : <></>}

      {renderInputLayoutError(hasError, elementError)}
      <View
        style={
          [
            Forms.pickerContainer,
            containerStyle,
            {
              borderColor: hasError ? Color.redError : colorBorderLine ? colorBorderLine : Color.grayInputBorder,
              borderBottomColor: hasError ? Color.redError : colorBorderLine ? colorBorderLine : Color.grayInputBorder,
              height: 75
            }
          ]
        }>

        <SelectInput
          labelStyle={{}}
          label=" "
          placeholder=""
          options={data}
          selectedValue={idSelect}
          onValueChange={(value) => onChange(field, value)}
          primaryColor={'green'}
          dropdownStyle={{ backgroundColor: backgroundColor ? backgroundColor : Color.primary }}
          dropdownTextStyle={{ color: Color.white, fontSize: Style.FONT_SIZE_TITLE }}
          disabled={disabled}
          selectedItemStyle={{color: Color.white}}
          dropdownIconStyle={{color: Color.white}}
        />
        {/* <SelectInput
          style={ [Forms.picker, { justifyContent: 'center', paddingLeft: Platform.OS === 'ios' ? 10 : 5, alignItems: 'stretch' }, inputBackgroundColor] }
          labelStyle={{height: InputSize.INPUT_LAYOUT_TEXT,
            marginBottom: InputSize.INPUT_LAYOUT_MARGIN,
            marginTop: InputSize.INPUT_LAYOUT_MARGIN,
            fontSize: Style.FONT_SIZE, color: colorItem
          }}
          options={data}
          value={idSelect}
          placeholder=""
          onValueChange={(value) => {
            onChange(field, value);
            console.log('value: -------------------------- ', value);
          }}
          disabled={disabled}
          primaryColor={backgroundColor ? backgroundColor : Color.primary}
          dropdownStyle={{ backgroundColor: backgroundColor ? backgroundColor : Color.primary }}
          dropdownTextStyle={{ color: Color.white, fontSize: Style.FONT_SIZE_TITLE }}
        /> */}
      </View>
    </View>
  )
};


const renderInputLayoutError = (error, elementError) => {
  if (error){
    return (
      <View style={Forms.inputLayoutError}>
        <Text style={Forms.inputLayoutTextError}>{elementError.value}</Text>
      </View>
    );
  }

  // No error
  return <View/>
};

export default React.memo(TextInputLayoutPickerItem);
