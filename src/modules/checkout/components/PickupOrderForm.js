import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  View
} from 'react-native';
import {
  FormInput,
} from 'react-native-elements';
// Components
import {TextInputLayoutItem} from '../../../components';

// Resources
import { strings } from '../../../resources/locales/i18n';
import { Forms } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';


const PickupOrderForm = (props) => {
  const {
    blackFridayStore,
    nameValue,
    phoneValue,
    onValueChange,
    error,
  } = props;
  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <View style={ [Forms.containerForm, Forms.widthFull, { alignItems: 'center' }] } >
        {/* Name */}
        <TextInputLayoutItem
          reference={(input) => this.name = input}
          placeholder={ strings('placeholder.name') }
          value={nameValue}
          field={'namePickupOrder'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name) ? this.name.focus() : {}}
          onSubmitting={() => (this.phone) ? this.phone.focus() : {}}
          textColor={blackFridayStore ? Color.black : Color.second}
        />

        <TextInputLayoutItem
          uxcam
          reference={(input) => this.phone = input}
          placeholder={ strings('placeholder.phone') }
          value={phoneValue}
          field={'phone'}
          keyboardType={'numeric'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.phone) ? this.phone.focus() : {}}
          onSubmitting={() => Keyboard.dismiss()}
          textColor={blackFridayStore ? Color.black : Color.second}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default PickupOrderForm;
