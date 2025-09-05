import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

// Resources
import { Forms, Style } from '../resources/styles';
import Color from '../resources/values/Color';
import moment from 'moment';
const TextInputLayoutDatePickerItem = props => {
  const [open, setOpen] = useState(false)
  const {
    reference,
    placeholder,
    value,
    field,
    error,
    onValueChange,
    label,
    colorBorderLine,
    maxDateValue = null,
    hasMaxDate = true,
    containerStyles,
    showIcon = false,
  } = props;

  let hasError = false;
  let elementError = '';

  if (error) {
    error?.forEach(item => {
      if (item.key === field) {
        hasError = true;
        elementError = item;
        return;
      }
    });
  }

  const getValidDate = (dateValue) => {
    console.log('=========================== getValidDate', dateValue);
    if (!dateValue || dateValue.length === 0) {
      return new Date();
    }
    
    try {
      const date = new Date(dateValue);
      // Проверяем, что дата валидна
      if (isNaN(date.getTime())) {
        return new Date();
      }
      return date;
    } catch (error) {
      console.log('Invalid date value:', dateValue, error);
      return new Date();
    }
  };

  const [date, setNewDate] = useState(new Date());
  console.log('=========================== getValidDate 2', value);

  const setDate = (event, date) => {
    const {
      type,
      nativeEvent: {timestamp},
    } = event;

    setOpen(false)
    setNewDate(timestamp);
    onValueChange(field,  moment(timestamp).format('DD/MM/YYYY') );
    console.log('=========================== setDate', event, date);
  };

  return (
    <View style={containerStyles || Forms.width12}>
      {label ? (
        <Text
          style={{ marginBottom: -Style.PADDING_LESS5, color: Color.black }}>
          {label}
        </Text>
      ) : (
        <></>
      )}
      {renderInputLayoutError(hasError, elementError)}
      <View
        style={[
          Forms.pickerContainer,
          {
            borderColor: hasError
              ? Color.redError
              : colorBorderLine || Color.grayInputBorder,
            borderBottomColor: hasError
              ? Color.redError
              : colorBorderLine || Color.grayInputBorder,
          },
        ]}>
          <TouchableOpacity style={{borderWidth: 1, width: '100%', height: 60, justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 15}} onPress={
            () => {
              setOpen(true)
            }
          }>
            <Text style={{color: 'black'}}>{date ? moment(date).format('DD/MM/YYYY') : placeholder}</Text>
          </TouchableOpacity>
          <Modal visible={open} onRequestClose={() => setOpen(false)}>
            <DateTimePicker
              mode="date"
              value={new Date(date)}
              onChange={setDate}
              maximumDate={new Date(2025, 8, 5)}
            />
          </Modal>
      </View>
    </View>
  );
};

const renderInputLayoutError = (error, elementError) => {
  if (error) {
    return (
      <View style={Forms.inputLayoutError}>
        <Text style={Forms.inputLayoutTextError}>{elementError.value}</Text>
      </View>
    );
  }

  return <View />;
};

export { TextInputLayoutDatePickerItem };
