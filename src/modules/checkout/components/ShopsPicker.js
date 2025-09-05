import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  View
} from 'react-native';
// Components
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
import {Forms} from '../../../resources/styles';
import Color from '../../../resources/values/Color';


const ShopsPicker = (props) => {
  const {
    field,
    shopsData,
    shopValue,
    disabled,
    disabledTouchableOpacity,
    onPress,
    onValueChange,
    color
  } = props;

  console.log('=========================== props ShopsPicker', props);


  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <View style={ [Forms.containerForm, Forms.widthFull, { alignItems: 'center' }] }>
        <TouchableOpacity
          style={{ width: '100%', height: '100%' }}
          onPress={onPress}
          disabled={disabledTouchableOpacity}
        >
          <TextInputLayoutPickerItem
            data={shopsData}
            idSelect={shopValue}
            field={field}
            selectedColor={color ? color : Color.second}
            disabled={disabled}
            onChange={onValueChange}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ShopsPicker;
