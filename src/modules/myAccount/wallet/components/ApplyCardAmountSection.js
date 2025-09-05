import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-elements';

// Resources
import { Buttons, Style, Texts } from '../../../../resources/styles';
import Color from '../../../../resources/values/Color';
import { strings } from '../../../../resources/locales/i18n';

const ApplyCardAmountSection = ({
  appliedCardsWithRestrictions,
  onPressButton,
  textButtonStyle,
  totalDiscount,
}) => {
  return (
    <View style={styles.container}>
      {/* {renderCardDiscount(totalDiscount)} //* Nowadays it is a detailed list with discounts in Checkout */}
      {/* <Text style={[Texts.textNormal, Texts.textColorGray, styles.containerAvailableBalance]}>{strings('wallet.availableBalance')}</Text> //? Pending to confirm if it is useful */}
      {renderCardRestrictions(appliedCardsWithRestrictions)}
      <Button
        title={strings('button.goToMyCards')}
        containerViewStyle={[
          Buttons.containerButtonAllWidth,
          styles.containerButton,
        ]}
        buttonStyle={[Buttons.buttonWhitePrimaryBorder, { marginTop: 0 }]}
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

const renderCardDiscount = totalDiscount => {
  return (
    <>
      {totalDiscount ? (
        <View style={styles.containerCardDiscount}>
          <Text
            style={[Texts.textNormal, Texts.textColorSecond, styles.textRow]}>
            {strings('checkout.labelCardDiscount')}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorSecond,
              Texts.alignRight,
              styles.textRowValue,
            ]}>
            {'-' + totalDiscount}
          </Text>
        </View>
      ) : (
        <View />
      )}
    </>
  );
};

const renderCardRestrictions = appliedCardsWithRestrictions => {
  return (
    <>
      {appliedCardsWithRestrictions &&
      appliedCardsWithRestrictions.length > 0 ? (
        <>
          <View style={styles.containerCardRestrictions}>
            <Text
              style={[
                Texts.textNormal,
                Texts.textColorGray,
                styles.restrictionsTitle,
              ]}>
              {strings('checkout.labelCardRestrictionsTitle')}
            </Text>
            <Text style={[Texts.textSmall, Texts.textColorGray]}>
              {strings('checkout.labelCardRestrictionsDescription')}
            </Text>
          </View>
        </>
      ) : (
        <View />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
  },
  containerAvailableBalance: {},
  containerButton: {
    // paddingBottom: Style.PADDING3,
    // marginTop: Style.PADDING
  },
  containerCardDiscount: {
    flexDirection: 'row',
    marginBottom: Style.PADDING_LESS5,
  },
  containerCardRestrictions: {
    marginBottom: Style.PADDING,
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

export { ApplyCardAmountSection };
