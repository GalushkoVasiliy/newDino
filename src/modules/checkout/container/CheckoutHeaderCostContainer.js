import React, { Component } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';

// Resources
import { strings } from '../../../resources/locales/i18n';
import { Texts, InputSize } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

class CheckoutHeaderCostContainer extends Component {
  render() {
    return this.renderView();
  }

  renderView() {
    const {
      checkBoxHomeDelivery,
      checkBoxStorePickup,
      checkBoxStorePickupPoints,
      checkBoxTaquillas,
      delivery,
      pickup,
      pickupPoints,
      taquillas,
      sopladeraPostcode,
      postalCode,
      blackFridayStore,
      currentShippingMethodPrice,
    } = this.props;

    const textDelivery = delivery.carrier_title;
    const textPickup = pickup.carrier_title;
    const textPickupPoints = pickupPoints.carrier_title;
    const textTaquillas = taquillas.carrier_title;

    let headerText = '';

    if (checkBoxHomeDelivery) {
      headerText = textDelivery;
    } else if (checkBoxStorePickup) {
      headerText = textPickup;
    } else if (checkBoxStorePickupPoints) {
      headerText = textPickupPoints;
    } else if (checkBoxTaquillas) {
      headerText = textTaquillas;
    }

    let backgroundColor = Color.second;

    if (sopladeraPostcode === postalCode) {
      backgroundColor = Color.primaryOrange;
    }

    if (blackFridayStore) {
      backgroundColor = Color.orangeBlackFriday;
    }

    return (
      <View style={[styles.containerHeader, { backgroundColor }]}>
        <Text style={[Texts.textNormal, Texts.textColorWhite]}>
          {strings('checkout.headerText', {
            text: `${headerText} ${currentShippingMethodPrice}`,
          })}
        </Text>
      </View>
    );
  }
}

const heightHeader = InputSize.INPUT_40;
const styles = StyleSheet.create({
  containerHeader: {
    height: heightHeader,
    backgroundColor: Color.second,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerSteps: {
    height: heightHeader,
    backgroundColor: Color.white,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
});

const mapStateToProps = ({ AppReducer, CheckoutReducer, UserReducer }) => {
  const { blackFridayStore, sopladeraPostcode } = AppReducer;
  const {
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    delivery,
    pickup,
    pickupPoints,
    taquillas,
    currentShippingMethodPrice,
  } = CheckoutReducer;
  const { postalCode } = UserReducer;
  return {
    blackFridayStore,
    sopladeraPostcode,
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    delivery,
    pickup,
    pickupPoints,
    taquillas,
    postalCode,
    currentShippingMethodPrice,
  };
};

export default connect(mapStateToProps, null)(CheckoutHeaderCostContainer);
