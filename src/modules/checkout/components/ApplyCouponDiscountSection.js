import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@rneui/themed';
// Resources
import { Buttons, Style, Texts } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import { strings } from '../../../resources/locales/i18n.js';
import { CouponsAppliedSummary } from './CouponsAppliedSummary.js';

const ApplyCouponDiscountSection = ({
  onPressButton,
  textButtonStyle,
  appliedCoupons,
}) => {
  return (
    <View style={styles.container}>
      <CouponsAppliedSummary
        appliedCoupons={appliedCoupons}
        onPressButton={onPressButton}
      />
      <Button
        loadingStyle={{
          width: '100%',
          textAlign: 'center',
        }}
        title={strings('coupon.addCoupon')}
        containerViewStyle={[
          Buttons.containerButtonAllWidth,
          styles.containerButton,
        ]}
        buttonStyle={[Buttons.buttonWhitePrimaryBorder]}
        titleStyle={[
          Buttons.buttonText,
          Texts.textColorPrimary,
          textButtonStyle,
        ]}
        color={Color.white}
        onPress={onPressButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
  },
  containerButton: {
    //paddingBottom: Style.PADDING,
    //marginTop: Style.PADDING
  },
  containerCardDiscount: {
    flexDirection: 'row',
    marginBottom: Style.PADDING_LESS5,
  },
  containerCardRestrictions: {
    marginVertical: Style.PADDING,
  },
  restrictionsTitle: {
    marginBottom: Style.PADDING_LESS2,
  },
  textRow: {
    flex: 0.7,
    fontWeight: '800',
  },
  textRowValue: {
    flex: 0.3,
    fontWeight: '800',
  },
});

export { ApplyCouponDiscountSection };
