import { Shipping } from 'modules/checkout/CheckoutType';

export const useCheckoutShippingWayMethods = props => {
  const _handleValueChange = (prop, value) => {
    props?.setCheckoutState({ prop, value });
  };

  const _setShippingMethod = shippingMethod => {
    _handleValueChange('shippingMethod', shippingMethod);
  };
  const _setCheckBoxHomeDelivery = value => {
    _handleValueChange('checkBoxHomeDelivery', value);
  };

  const _setCheckBoxStorePickup = value => {
    _handleValueChange('checkBoxStorePickup', value);
  };

  const _setCheckBoxStorePickupPoints = value => {
    _handleValueChange('checkBoxStorePickupPoints', value);
  };

  const _setCheckBoxTaquillas = value => {
    _handleValueChange('checkBoxTaquillas', value);
  };

  const _setcurrentShippingMethodPriceByGc = (value = '') => {
    const { timeslotRateExceptionConfig } = props;
    const hasShippingGeneralPrice =
      timeslotRateExceptionConfig?.show_shipping_method_price;

    _handleValueChange(
      'currentShippingMethodPrice',
      hasShippingGeneralPrice ? value : '',
    );
  };
  const _handleCheckboxChange = value => {
    const {
      checkBoxHomeDelivery,
      checkBoxStorePickup,
      checkBoxStorePickupPoints,
      checkBoxTaquillas,
      delivery,
      pickup,
      pickupPoints,
      taquillas,
    } = props;

    _handleValueChange('scheduleHours', '');
    _handleValueChange('scheduleDays', '');

    const shippingPropsToChange = {
      0: {
        isDelivery: true,
        isPickup: false,
        isPickupPoints: false,
        isTaquillas: false,
        shippingMethod: Shipping.DELIVERY,
        state: checkBoxHomeDelivery,
        setPriceTextMethod: () =>
          _setcurrentShippingMethodPriceByGc(delivery?.price),
      },
      1: {
        isDelivery: false,
        isPickup: true,
        isPickupPoints: false,
        isTaquillas: false,
        shippingMethod: Shipping.PICKUP,
        state: checkBoxStorePickup,
        setPriceTextMethod: () =>
          _setcurrentShippingMethodPriceByGc(pickup?.price),
      },
      2: {
        isDelivery: false,
        isPickup: false,
        isPickupPoints: true,
        isTaquillas: false,
        shippingMethod: Shipping.PICKUPPOINTS,
        state: checkBoxStorePickupPoints,
        setPriceTextMethod: () =>
          _setcurrentShippingMethodPriceByGc(pickupPoints?.price),
      },
      3: {
        isDelivery: false,
        isPickup: false,
        isPickupPoints: false,
        isTaquillas: true,
        shippingMethod: Shipping.TAQUILLAS,
        state: checkBoxTaquillas,
        setPriceTextMethod: () =>
          _setcurrentShippingMethodPriceByGc(taquillas?.price),
      },
    };

    const {
      isDelivery,
      isPickup,
      isPickupPoints,
      isTaquillas,
      shippingMethod,
      state,
      setPriceTextMethod,
    } = shippingPropsToChange[value] || {};

    if (!state) {
      _setCheckBoxHomeDelivery(isDelivery);
      _setCheckBoxStorePickup(isPickup);
      _setCheckBoxStorePickupPoints(isPickupPoints);
      _setCheckBoxTaquillas(isTaquillas);
      _setShippingMethod(shippingMethod);
      setPriceTextMethod();
    }
  };

  return { _handleValueChange, _handleCheckboxChange };
};
