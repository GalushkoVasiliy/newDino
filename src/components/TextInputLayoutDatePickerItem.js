import React from 'react';
import { Text, View } from 'react-native';
import DatePicker from 'react-native-datepicker';

// Resources
import { strings } from '../resources/locales/i18n';
import { DatePickerStyle, Forms, Style } from '../resources/styles';
import Color from '../resources/values/Color';

const TextInputLayoutDatePickerItem = props => {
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
        <DatePicker
          placeholder={placeholder}
          ref={reference}
          style={Forms.datePickerContainer}
          customStyles={DatePickerStyle}
          showIcon={showIcon}
          // hideText={false}
          date={value}
          mode="date"
          format="DD/MM/YYYY"
          // minDate={new Date()}
          {...(hasMaxDate ? { maxDate: maxDateValue || new Date() } : {})}
          confirmBtnText={strings('button.confirm')}
          cancelBtnText={strings('button.cancel')}
          onDateChange={date => onValueChange(field, date)}
        />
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

  // No error
  return <View />;
};

export { TextInputLayoutDatePickerItem };
