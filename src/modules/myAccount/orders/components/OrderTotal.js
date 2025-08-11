import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Resources
import { DinoText } from 'components';
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import CouponsManager from '../../coupones/managers/CouponsManager';
import WalletManager from '../../wallet/managers/WalletManager';

const OrderTotal = props => {
  const {
    appliedCards,
    couponsHomaiList,
    discountAmount,
    discountBP,
    grandTotal,
    shippingAmount,
    subTotal,
    anniversary,
    anniversaryInfo,
    isWalletGrandTotalEnabled,
    walletGrandTotalFormatted,
    dinitosRewardsValue,
    dinitosRewardsName,
  } = props;

  const discountCards =
    appliedCards && appliedCards.length > 0
      ? appliedCards.filter(cardInfo => {
          const card = WalletManager.getCard(cardInfo);
          const isDiscount = WalletManager.getCardTypeIsDiscount(card);

          return isDiscount;
        })
      : '';

  const paymentCards =
    appliedCards && appliedCards.length > 0
      ? appliedCards.filter(cardInfo => {
          const card = WalletManager.getCard(cardInfo);
          const isDiscount = WalletManager.getCardTypeIsDiscount(card);
          const isDinoBP = WalletManager.getCardTypeIsDinoBP(card);

          return !isDiscount && !isDinoBP;
        })
      : '';

  return (
    <View>
      {/* Subtotal */}
      <View style={styles.containerSubtotal}>
        <View style={styles.containerTotalRow}>
          <Text style={[Texts.textColorGray, styles.textRowTitle]}>
            {strings('label.subtotal')}
          </Text>
          <Text
            style={[
              Texts.productPrice,
              Texts.textColorPrice,
              styles.textRowValue,
            ]}>
            {subTotal}
          </Text>
        </View>

        {couponsHomaiList && couponsHomaiList.length > 0 ? (
          couponsHomaiList.map((coupon, index) => {
            const couponHomaiLabel = CouponsManager.getCouponHomaiLabel(coupon);
            const discountHomaiAmount =
              CouponsManager.getCouponHomaiAmount(coupon);
            return (
              <View key={index} style={styles.containerCoupon}>
                <View style={styles.containerCouponRow}>
                  <Text
                    style={[
                      Texts.textNormal,
                      Texts.textColorSecond,
                      styles.textRowTitle,
                    ]}>
                    {couponHomaiLabel}
                  </Text>
                  <Text
                    style={[
                      Texts.productPrice,
                      Texts.textColorSecond,
                      Texts.alignRight,
                      styles.textRowValue,
                    ]}>
                    {discountHomaiAmount}
                  </Text>
                </View>
              </View>
            );
          })
        ) : (
          <View />
        )}

        {discountAmount === '0,00 €' ? (
          <View />
        ) : (
          <View style={styles.containerTotalRow}>
            <Text style={[Texts.textColorGray, styles.textRowTitle]}>
              {strings('label.discount')}
            </Text>
            <Text
              style={[
                Texts.productPrice,
                Texts.textColorPrice,
                styles.textRowValue,
              ]}>
              {discountAmount}
            </Text>
          </View>
        )}

        {discountCards ? (
          discountCards.map((cardInfo, index) => {
            const amountFormatted =
              WalletManager.getCardAmountFormatted(cardInfo);
            const card = WalletManager.getCard(cardInfo);
            const cardDescription = WalletManager.getCardDescription(card);

            return (
              <View key={index} style={styles.containerTotalRow}>
                <Text style={[Texts.textColorGray, styles.textRowTitle]}>
                  {cardDescription}
                </Text>
                <Text
                  style={[
                    Texts.productPrice,
                    Texts.textColorPrice,
                    styles.textRowValue,
                  ]}>
                  {'-' + amountFormatted}
                </Text>
              </View>
            );
          })
        ) : (
          <View />
        )}

        {discountBP === '0,00 €' ? (
          <View />
        ) : (
          <View style={styles.containerTotalRow}>
            <Text style={[Texts.textColorGray, styles.textRowTitle]}>
              {strings('placeholder.discountDinoBP')}
            </Text>
            <Text
              style={[
                Texts.productPrice,
                Texts.textColorPrice,
                styles.textRowValue,
              ]}>
              {discountBP}
            </Text>
          </View>
        )}

        {/* Rewards discounts  */}
        {dinitosRewardsValue ? (
          <View style={styles.containerTotalRow}>
            <DinoText styles={styles.textRowTitle} color={Color.gray}>
              {dinitosRewardsName}
            </DinoText>
            <DinoText
              styles={styles.textRowValue}
              fontWeight="800"
              color={Color.price}>
              -{Number(dinitosRewardsValue).toFixed(2)} €
            </DinoText>
          </View>
        ) : null}

        {/* Shipping cost */}
        <View style={styles.containerTotalRow}>
          <Text style={[Texts.textColorGray, styles.textRowTitle]}>
            {strings('orders.shippingCosts')}
          </Text>
          <Text
            style={[
              Texts.productPrice,
              Texts.textColorPrice,
              styles.textRowValue,
            ]}>
            {shippingAmount}
          </Text>
        </View>
      </View>
      {/* Total */}
      <View style={styles.containerTotal}>
        <View style={styles.containerTotalRow}>
          <Text
            style={[
              Texts.title,
              Texts.textColorPrimaryText,
              styles.textRowTitle,
            ]}>
            {strings('label.total')}
          </Text>
          <Text
            style={[
              Texts.productPrice,
              Texts.textColorPrice,
              styles.textRowValue,
            ]}>
            {grandTotal}
          </Text>
        </View>

        {!anniversary ? (
          <View />
        ) : (
          <View style={styles.containerTotalRow}>
            <Text
              style={[
                Texts.textColorGray,
                styles.textRowTitle,
                { paddingTop: 0 },
              ]}>
              {anniversary.label}
            </Text>
            <Text
              style={[
                Texts.productPrice,
                Texts.textColorPrice,
                styles.textRowValue,
                { padding: 0, paddingRight: Style.PADDING_LESS2 },
              ]}>
              {anniversary.value}
            </Text>
          </View>
        )}
      </View>
      {/* Payment Methods */}
      {isWalletGrandTotalEnabled ? (
        <View style={styles.containerPaymentMethods}>
          <Text
            style={[
              Texts.normal,
              Texts.textColorPrimaryText,
              Texts.alignRight,
              styles.textRowTitle,
              { paddingBottom: Style.PADDING },
            ]}>
            {'Formas de pago'}
          </Text>
          {paymentCards ? (
            paymentCards.map((cardInfo, index) => {
              const amountFormatted =
                WalletManager.getCardAmountFormatted(cardInfo);
              const card = WalletManager.getCard(cardInfo);
              const cardDescription = WalletManager.getCardDescription(card);
              const cardNumber = WalletManager.getCardNumber(card);

              return (
                <View key={index} style={styles.containerTotalRow}>
                  <Text
                    style={[
                      Texts.normal,
                      Texts.textColorPrimaryText,
                      styles.textRowTitle,
                    ]}>
                    {`${cardDescription} ${cardNumber}`}
                  </Text>
                  <Text
                    style={[
                      Texts.productPrice,
                      Texts.textColorPrice,
                      styles.textRowValue,
                    ]}>
                    {amountFormatted}
                  </Text>
                </View>
              );
            })
          ) : (
            <View />
          )}
          <View style={styles.containerTotalRow}>
            <Text
              style={[
                Texts.normal,
                Texts.textColorPrimaryText,
                styles.textRowTitle,
              ]}>
              {'Tarjeta de crédito/débito'}
            </Text>
            <Text
              style={[
                Texts.productPrice,
                Texts.textColorPrice,
                styles.textRowValue,
              ]}>
              {walletGrandTotalFormatted}
            </Text>
          </View>
        </View>
      ) : (
        <View />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  containerCoupon: {
    marginBottom: Style.PADDING,
  },
  containerCouponRow: {
    flexDirection: 'row',
  },
  containerPaymentMethods: {
    paddingBottom: Style.PADDING,
  },
  containerSubtotal: {
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerTotal: {
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerTotalRow: {
    flexDirection: 'row',
  },
  textRowValue: {
    flex: 0.35,
    textAlign: 'right',
    padding: Style.PADDING_LESS2,
  },
  textRowTitle: {
    flex: 0.65,
    fontSize: Style.FONT_SIZE,
    textAlign: 'right',
    padding: Style.PADDING_LESS2,
  },
});

export default OrderTotal;
