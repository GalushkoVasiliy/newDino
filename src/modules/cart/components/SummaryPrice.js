import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Style, Texts } from '../../../resources/styles/index';
import { strings } from '../../../resources/locales/i18n';
import Color from '../../../resources/values/Color';
import Routing from '../../../Routing';

const SummaryPrice = props => {
  const {
    anniversary,
    blackFridayStore,
    discount,
    discountDesc,
    subtotal,
    total,
  } = props;

  return (
    <View style={styles.container}>
      {/* SubTotal */}
      <View style={styles.containerPrice}>
        <Text
          style={[
            Texts.productPrice,
            Texts.textColorPrimaryText,
            styles.label,
            styles.textLabel,
          ]}>
          {strings('label.subtotal')}
        </Text>
        <Text
          style={[
            Texts.priceRed,
            styles.textPrice,
            { color: blackFridayStore ? Color.black : Color.price },
          ]}>
          {subtotal}
        </Text>
      </View>

      {/* Discount */}
      {discount && discount.length > 0 && discountDesc ? (
        <View style={styles.containerPrice}>
          <View style={styles.containerGrandTotal}>
            <Text
              style={[
                Texts.productDescription,
                styles.labelShipping,
                {
                  color: Color.primary,
                  textDecorationLine: 'underline',
                  textDecorationColor: Color.primary,
                },
              ]}
              onPress={() => Routing.route(Routing.lightBoxPromotionCart)}>
              {strings('label.seeDiscounts')}
            </Text>
            <Text
              style={[
                Texts.productPrice,
                Texts.textColorPrimaryText,
                styles.label,
              ]}>
              {strings('label.discounts')}
            </Text>
          </View>
          <Text
            style={[
              Texts.priceRed,
              styles.textPrice,
              { color: blackFridayStore ? Color.black : Color.price },
            ]}>
            {discount}
          </Text>
        </View>
      ) : (
        <View />
      )}

      {/* Shipping */}
      {/*<View style={styles.containerPrice}>*/}
      {/*<Text style={ [Texts.productPrice, Texts.textColorPrimaryText, styles.label]}>{strings('label.shipping')}</Text>*/}
      {/*<Text style={ [Texts.priceRed, styles.textPrice] }>{shipping}</Text>*/}
      {/*</View>*/}

      {/* GrandTotal */}
      <View style={styles.containerPrice}>
        <View style={styles.containerGrandTotal}>
          <Text style={[Texts.productDescription, styles.labelShipping]}>
            {strings('cart.shippingCostNotIncluded')}
          </Text>
          <Text
            style={[
              Texts.productPrice,
              Texts.textColorPrimaryText,
              styles.labelTotal,
            ]}>
            {strings('label.total')}
          </Text>
        </View>
        <Text
          style={[
            Texts.priceRed,
            styles.textTotalPrice,
            { color: blackFridayStore ? Color.black : Color.price },
          ]}>
          {total}
        </Text>
      </View>

      {/* Anniversary */}
      {anniversary ? (
        <View style={styles.containerPrice}>
          <Text
            style={[
              Texts.productPrice,
              Texts.textColorPrimaryText,
              styles.label,
              styles.textLabel,
            ]}>
            {anniversary.label}
          </Text>
          <Text style={[Texts.priceRed, styles.textPrice]}>
            {anniversary.value}
          </Text>
        </View>
      ) : (
        <View />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    // padding: Style.PADDING_LESS6,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerGrandTotal: {
    flex: 0.65,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerPrice: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  containerShipping: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  label: {
    fontWeight: 'normal',
    textAlign: 'right',
  },
  labelShipping: {
    flex: 1,
    textAlign: 'left',
    marginRight: Style.PADDING_LESS4,
  },
  labelTotal: {
    fontSize: Style.FONT_SIZE_TITLE,
    textAlign: 'right',
  },
  text: {
    fontSize: Style.FONT_SIZE,
  },
  textLabel: {
    flex: 0.65,
  },
  textPrice: {
    flex: 0.35,
    fontSize: Style.FONT_SIZE,
    fontWeight: 'normal',
    textAlign: 'right',
  },
  textTotalPrice: {
    flex: 0.35,
    textAlign: 'right',
  },
});

export default SummaryPrice;
