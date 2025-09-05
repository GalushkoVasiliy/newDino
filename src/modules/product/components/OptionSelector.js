import React from 'react';
import { Text, View } from 'react-native';

// Components
import { TextInputLayoutPickerItem } from '../../../components/TextInputLayoutPickerItem';

// Resources
import { Forms } from '../../../resources/styles';

const OptionSelector = props => {
  const {
    containerStyle,
    containerPickerStyle,
    disabled,
    field,
    optionData,
    value,
    onOptionSelected,
  } = props;

  return (
    <View style={[Forms.pickerOptionSelectorContainer, containerStyle]}>
      <TextInputLayoutPickerItem
        containerStyle={containerPickerStyle}
        data={optionData}
        idSelect={value}
        field={field}
        disabled={disabled}
        onChange={onOptionSelected}
      />
    </View>
  );
};

export default OptionSelector;
