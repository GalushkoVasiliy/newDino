import React from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';

// Action
import { setCheckoutState } from 'modules/checkout/CheckoutAction';

// Components
import { DinoSpacer } from 'components';
import { Separator, CheckoutShippingItem } from 'modules/checkout/components';
import Title from 'modules/checkout/components/Title';
import { Texts } from 'resources/styles';

// Resources
import { strings } from 'resources/locales/i18n';
import { shippingWayStyles } from 'modules/checkout/styles';
import { shippingOptionsArray } from 'modules/checkout/utils';
import { Shipping } from 'modules/checkout/CheckoutType';
import { useCheckoutShippingWayMethods } from 'modules/checkout/hooks';

const styles = shippingWayStyles;
const CheckoutShippingWayContainer = props => {
  const {
    blackFridayStore,
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    delivery,
    pickup,
    pickupPoints,
    taquillas,
    timeslotRateExceptionConfig,
  } = props;

  const { _handleCheckboxChange } = useCheckoutShippingWayMethods(props);

  const shippingOptions = shippingOptionsArray({
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    delivery,
    pickup,
    pickupPoints,
    taquillas,
  });

  return (
    <View style={styles.containerGrouped}>
      <Title
        title={strings('checkout.titleChooseShipping')}
        textTitleStyle={
          blackFridayStore ? Texts.textColorBlack : Texts.textColorSecond
        }
        textSubtitleStyle={
          blackFridayStore ? Texts.textColorBlack : Texts.textColorPrimary
        }
      />

      <DinoSpacer />
      {shippingOptions.length &&
        shippingOptions.map((option, index) => {
          return (
            option.isActive && (
              <>
                {index !== 0 && <Separator />}
                <CheckoutShippingItem
                  onPressCheckbox={() => _handleCheckboxChange(index)}
                  showPrice={
                    timeslotRateExceptionConfig?.show_shipping_method_price
                  }
                  isHomeDelivery={option.type === Shipping.DELIVERY}
                  {...option}
                />
              </>
            )
          );
        })}
      {/* Bottom Line soft */}
      <View style={styles.containerLine}>
        <View style={styles.lineFull} />
      </View>
    </View>
  );
};

const mapStateToProps = ({ AppReducer, CheckoutReducer }) => {
  const { blackFridayStore, timeslotRateExceptionConfig } = AppReducer;
  const {
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    delivery,
    pickup,
    pickupPoints,
    taquillas,
  } = CheckoutReducer;
  return {
    blackFridayStore,
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    delivery,
    pickup,
    pickupPoints,
    taquillas,
    timeslotRateExceptionConfig,
  };
};

const mapStateToPropsAction = {
  setCheckoutState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutShippingWayContainer);
