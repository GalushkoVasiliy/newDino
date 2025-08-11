import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { CheckBoxItem, DinoText } from 'components';
import Color from 'resources/values/Color';
import { getAsset } from 'resources/assets/assets';
import { shippingWayStyles } from 'modules/checkout/styles';

const styles = shippingWayStyles;

export const CheckoutShippingItem = ({
  checkedState,
  isActive,
  shippingOptionText,
  shippingOptionPrice,
  isHomeDelivery,
  showPrice,
  onPressCheckbox = () => {},
}) => {
  const assets = getAsset();
  return (
    <TouchableOpacity
      style={[
        styles.containerButton,
        {
          backgroundColor: checkedState ? Color.grayButton : Color.white,
        },
      ]}
      disabled={!isActive}
      onPress={onPressCheckbox}>
      <View style={styles.containerImage}>
        <Image
          style={[
            styles.image,
            {
              tintColor: checkedState ? Color.white : Color.grayButton,
            },
          ]}
          source={isHomeDelivery ? assets?.truck : assets?.store}
          resizeMode={'contain'}
        />
      </View>
      <DinoText
        styles={styles.textCheckBox}
        color={checkedState ? Color.white : Color.gray}>
        {`${shippingOptionText} ${showPrice ? shippingOptionPrice : ''}`}
      </DinoText>
      <View style={styles.containerCheckBox}>
        <CheckBoxItem
          containerStyle={styles.checkboxMargin}
          disabled={!isActive}
          value={checkedState}
          onPress={onPressCheckbox}
          checkedIcon={'circle'}
          uncheckedIcon={'circle-o'}
        />
      </View>
    </TouchableOpacity>
  );
};
