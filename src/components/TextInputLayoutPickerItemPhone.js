import React from 'react';
import {
  Platform,
  Text, TouchableOpacity,
  View
} from 'react-native';
// Resources
import {Forms, InputSize, Style, Texts,} from '../resources/styles';
import Color from '../resources/values/Color';
import Routing from "../Routing";
import {getArraySelectorLightBox} from "../modules/scheduleReservation/ScheduleReservationAction";
import {Picker} from '@react-native-picker/picker';

const TextInputLayoutPickerItemPhone = (props) => {
  const { backgroundColor, containerStyle, disabledBackgroundColor, error, data, disabled, field, idSelect, selectedColor, onChange,label, colorBorderLine, containerViewStyle } = props;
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

  let value = ''

  if (data && data.length > 0  && idSelect ){
    data.map((item) => {

      if (item.id === idSelect){
        value = item.name
      }

    })
  }

  return(
    <View style={[{width : '100%'}, containerViewStyle]} pointerEvents={disabled ? 'none' : 'auto'}>
      {label ? <Text style={{marginBottom: -Style.PADDING_LESS5, color: Color.black}}>{label}</Text> : <></>}

      {renderInputLayoutError(hasError, elementError)}
      <View style={
        [
          Forms.pickerContainer,
          containerStyle,
          {
            borderColor: hasError ? Color.redError : colorBorderLine ? colorBorderLine : Color.grayInputBorder,
            borderBottomColor: hasError ? Color.redError : colorBorderLine ? colorBorderLine : Color.grayInputBorder,
          }
        ]
      }>
        <TouchableOpacity
          onPress={
          () => Routing.route(Routing.lightBoxSelector,
            {
              data: getArraySelectorLightBox(data),
              selectedItem: idSelect,
              callBackSuccess: (value) => {
                console.log("callBackSuccess picker", value)
                onChange(field, value)
              }
            })
        }
          style={ [Forms.picker, { borderWidth: 1, justifyContent: 'center', paddingLeft: 10, alignItems: 'stretch' }, inputBackgroundColor] }>
          <Text style={[Texts.textNormal, Texts.textColorSecond]}>{value}</Text>
        </TouchableOpacity>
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

export { TextInputLayoutPickerItemPhone };
