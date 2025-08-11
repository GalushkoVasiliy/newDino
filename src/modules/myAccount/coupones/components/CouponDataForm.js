import React from 'react';
import { Image, Keyboard, Text, TouchableOpacity, View } from 'react-native';
// Components
import { TextInputLayoutItem } from 'components';

// Resources
import { Forms, Style, Texts } from 'resources/styles';
import { strings } from 'resources/locales/i18n';
import Color from '../../../../resources/values/Color';

export const CouponDataForm = (props) => {
  const { coupon, error, onValueChange, assets } = props;
  return (
    <View style={[Forms.containerForm, Forms.widthFull, { marginBottom: 0, marginTop: 40 }]} >
      <View style={Forms.widthFull}>
        {/* Coupon number */}
        <TextInputLayoutItem
          reference={(input) => this.couponNumber = input}
          placeholder={strings('coupon.couponNumber')}
          value={coupon}
          field={'couponNumber'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.couponNumber) ? this.couponNumber.focus() : {}}
          onSubmitting={() => Keyboard.dismiss()}
          // maxLength={}
        />
      </View>
    </View >
  )
};

export default CouponDataForm;
