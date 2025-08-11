import { Shipping } from 'modules/checkout/CheckoutType';

const getDataObjectFromShippingOption = ({ type, data, checkedState }) => ({
  type,
  shippingOptionPrice: data?.price || '',
  shippingOptionText: data?.carrier_title || '',
  isActive: Boolean(data?.active),
  checkedState,
});

export const shippingOptionsArray = ({
  delivery = {},
  pickup = {},
  pickupPoints = {},
  taquillas = {},
  checkBoxHomeDelivery,
  checkBoxStorePickup,
  checkBoxStorePickupPoints,
  checkBoxTaquillas,
}) => {
  return [
    getDataObjectFromShippingOption({
      type: Shipping.DELIVERY,
      data: delivery,
      checkedState: checkBoxHomeDelivery,
    }),
    getDataObjectFromShippingOption({
      type: Shipping.PICKUP,
      data: pickup,
      checkedState: checkBoxStorePickup,
    }),
    getDataObjectFromShippingOption({
      type: Shipping.PICKUPPOINTS,
      data: pickupPoints,
      checkedState: checkBoxStorePickupPoints,
    }),
    getDataObjectFromShippingOption({
      type: Shipping.TAQUILLAS,
      data: taquillas,
      checkedState: checkBoxTaquillas,
    }),
  ];
};
