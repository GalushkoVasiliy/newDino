import { Shipping } from '../../../../checkout/CheckoutType';

export const getShippingGeneralPriceByCurrentState = ({
  checkoutShippingMethod,
  deliveryAmounts,
  pickupAmounts,
  pickupPointsAmounts,
  taquillasAmounts,
}) => {
  switch (checkoutShippingMethod) {
    case Shipping.DELIVERY:
      return deliveryAmounts;
    case Shipping.PICKUP:
      return pickupAmounts;
    case Shipping.PICKUPPOINTS:
      return pickupPointsAmounts;
    case Shipping.TAQUILLAS:
      return taquillasAmounts;
    default:
      return { cost: null, price: null };
  }
};

export const getSpecialPriceOrGeneralPrice = ({
  generalPrice = { cost: null, price: null },
  specialPrice = null,
}) => {
  if (!generalPrice?.cost && !generalPrice?.price && !specialPrice) {
    return '0,00 €';
  }
  if (!generalPrice?.cost && !generalPrice.price) {
    return specialPrice;
  }
  return specialPrice || generalPrice?.cost;
};
