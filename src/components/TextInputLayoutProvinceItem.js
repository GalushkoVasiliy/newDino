import React, { Component } from 'react';
import {
  Platform,
  Text,
  View
} from 'react-native';
// import Icon from 'react-native-vector-icons/SimpleLineIcons';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

// Resources
import {Forms, Style} from '../resources/styles';
import {Picker} from '@react-native-picker/picker';
import Color from '../resources/values/Color';


const TextInputLayoutProvinceItem = (props) => {
  const { placeholder, value, field, data, pickerSize, error, onValueChange } = props;
  const colorItem = (!value) ? Color.gray : Color.primary;
  const spaces    = ' ';

  return (
    <View style={Forms.width12}>
      {renderInputLayoutError(error, field)}
      <View style={
        [
          Forms.pickerContainer,
          {
            borderColor: error && error.key === field ? Color.redError : Color.grayInputBorder,
            borderBottomColor: error && error.key === field ? Color.redError : Color.grayInputBorder
          }
        ]
      }>
        <Picker
          style={ [Forms.picker, Platform.OS === 'android' && { color: colorItem }] }
          itemStyle={ Forms.inputPicker }
          mode={ 'dropdown' }
          selectedValue={ value }
          onValueChange={ (itemValue, itemIndex) => onValueChange(field, itemValue) }
        >
          <Picker.Item label={ spaces + placeholder } value="" />
          {
            data.map((item, index) => (
              <Picker.Item key={index} label={spaces + item.region_label} value={item.region_id} />
            ))
          }
        </Picker>
        <SimpleLineIcons
          name={'arrow-down'}
          color={Color.second}
          style={
            [
              Forms.pickerIconSelector,
              {
                right: Style.PADDING,
                height: pickerSize/3,
                width: pickerSize/3,
                top: pickerSize/3,
                lineHeight: pickerSize/3,
                fontSize: pickerSize/4,
              }
            ]
          }
        />
        {/*<Image*/}
        {/*source={ iconPicker }*/}
        {/*style={ Forms.pickerImageSelector }*/}
        {/*resizeMode={ 'center' }*/}
        {/*/>*/}
      </View>
    </View>
  );
};

const renderInputLayoutError = (error, key) => {
  if (error && error.key === key) {
    return (
      <View style={Forms.inputLayoutError}>
        <Text style={Forms.inputLayoutTextError}>{error.value}</Text>
      </View>
    )
  }

  // No error
  return <View/>
};

export { TextInputLayoutProvinceItem };
