import React from 'react';
import { View } from 'react-native';
import {
  AvailableHoursPerDayText,
  DaysAvailableList,
  HoursAvailableList,
  PreviousScheduleInfo,
} from './components';
import { connect } from 'react-redux';
import { styles } from './ScheduleCalendarContainer.style';
import Routing from '../../../../Routing';
import { getShippingGeneralPriceByCurrentState } from './utils';

const ScheduleCalendarContainer = props => {
  const {
    timeslotRateExceptionConfig,
    deliveryAmounts,
    pickupAmounts,
    pickupPointsAmounts,
    taquillasAmounts,
    checkoutShippingMethod,
  } = props;
  const showShippingPrice =
    Routing.currentScene() === Routing.checkout &&
    !timeslotRateExceptionConfig?.show_shipping_method_price;

  const shippingGeneralPrice =
    Routing.currentScene() === Routing.checkout
      ? getShippingGeneralPriceByCurrentState({
          deliveryAmounts,
          pickupAmounts,
          pickupPointsAmounts,
          taquillasAmounts,
          checkoutShippingMethod,
        })
      : { cost: null, price: null };

  return (
    <View style={styles.container}>
      <PreviousScheduleInfo {...props} />
      <DaysAvailableList {...props} />
      <AvailableHoursPerDayText {...props} />
      <HoursAvailableList
        showShippingPrice={showShippingPrice}
        shippingGeneralPrice={shippingGeneralPrice}
        {...props}
      />
      <View style={{ height: 20 }} />
    </View>
  );
};

const mapStateToProps = ({
  AppReducer,
  ScheduleReservationReducer,
  CheckoutReducer,
}) => {
  const { blackFridayStore, timeslotRateExceptionConfig } = AppReducer;
  const { scheduleReservation, scheduleSelect, shippingMethod } =
    ScheduleReservationReducer;
  const {
    delivery: {
      price: deliveryPrice,
      cost: deliveryCost,
      dinitos_free: deliveryDinitosFree,
    },
    pickup: {
      price: pickupPrice,
      cost: pickupCost,
      dinitos_free: pickupDinitosFree,
    },
    pickupPoints: {
      price: pickupPointsPrice,
      cost: pickupPointsCost,
      dinitos_free: pickupPointsDinitosFree,
    },
    taquillas: {
      price: taquillasPrice,
      cost: taquillasCost,
      dinitos_free: taquillasDinitosFree,
    },
    shippingMethod: checkoutShippingMethod,
  } = CheckoutReducer;
  return {
    blackFridayStore,
    scheduleReservation,
    scheduleSelect,
    shippingMethod,
    timeslotRateExceptionConfig,
    deliveryAmounts: {
      price: deliveryPrice,
      cost: deliveryCost,
      isDinitosFree: deliveryDinitosFree,
    },
    pickupAmounts: {
      price: pickupPrice,
      cost: pickupCost,
      isDinitosFree: pickupDinitosFree,
    },
    pickupPointsAmounts: {
      price: pickupPointsPrice,
      cost: pickupPointsCost,
      isDinitosFree: pickupPointsDinitosFree,
    },
    taquillasAmounts: {
      price: taquillasPrice,
      cost: taquillasCost,
      isDinitosFree: taquillasDinitosFree,
    },
    checkoutShippingMethod,
  };
};

export default connect(mapStateToProps, null)(ScheduleCalendarContainer);
