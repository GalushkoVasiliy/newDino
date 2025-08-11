import Types from './Type';
import { Shipping } from 'modules/checkout/CheckoutType';

const INITIAL_STATE = {
  addressSelected: '',
  address: '',
  cardDefault: false,
  cardHolder: '',
  cardNumber: '',
  cardSelected: '',
  cardExpireDate: '',
  cardCVV: '',
  checkoutStep: 1,
  city: '',
  code: '',
  comments: '',
  coupon: '',
  couponHD: '',
  currentShippingMethodPrice: '',
  dataDoNotForget: '',
  dataTaquilla: '',
  delivery: '',
  message: '',
  name: '',
  namePickupOrder: '',
  idIslandSelect: '',
  orderId: '',
  orderIncrementId: '',
  password: '',
  paymentRedirect: '',
  paymentRedirectUrl: '',
  paymentWhitTPV: false,
  phone: '',
  pickup: '',
  pickupPoints: '',
  taquillas: '',
  pickupPointsData: '',
  pickupPointsShops: '',
  pickupPointsSelect: 0,
  dataTaquillaSelect: 0,
  postalCode: '',
  province: '',
  door: '',
  floor: '',
  number: '',
  rewards: [],
  rewardsCurrentSelection: [],
  safeAddress: false,
  safeCard: false,
  surname: '',
  shop: 0,
  shippingMethod: '',
  scheduleDays: '',
  scheduleHours: '',
  totalDinitosInCheckout: 0,
  totalDinitosUpdated: 0,
  error: null,
  errorOnRewards: null,
  errorOnTotalDinitosInCheckout: null,
  checkboxAddress: false,
  checkBoxHomeDelivery: false,
  checkBoxTaquillas: false,
  checkBoxStorePickup: false,
  checkBoxStorePickupPoints: false,
  isLoading: false,
  isLoadingCoupon: false,
  isLoadingCouponHD: false,
  isLoadingDoNotForget: false,
  isLoadingGiftCard: false,
  isLoadingPoints: false,
  isLoadingRewards: false,
  isLoadingTotalDinitosInCheckout: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_DATA_CARDS_CHECKOUT:
      return {
        ...state,
        cardCVV: '',
        cardDefault: false,
        cardExpireDate: '',
        cardHolder: '',
        cardNumber: '',
        cardSelected: '',
        safeAddress: false,
        safeCard: false,
      };

    case Types.CLEAR_DATA_CHECKOUT:
      return {
        ...INITIAL_STATE,
        rewards: state.rewards,
        totalDinitosUpdated: state.totalDinitosUpdated,
      };

    /** GET SHIPPING CART **/
    case Types.GET_CART_SHIPPING_SUCCESS:
      let shippingMethod = '';
      let checkBoxHomeDelivery = false;
      let checkBoxStorePickup = false;
      let checkBoxStorePickupPoints = false;
      let checkBoxTaquillas = false;
      let currentPrice = '';

      if (
        state.checkBoxHomeDelivery ||
        state.checkBoxStorePickup ||
        state.checkBoxStorePickupPoints ||
        state.checkBoxTaquillas
      ) {
        if (
          action.payload.delivery &&
          action.payload.delivery.active &&
          state.checkBoxHomeDelivery
        ) {
          shippingMethod = Shipping.DELIVERY;
          checkBoxHomeDelivery = true;
          currentPrice = action.payload.delivery.price;
        } else if (
          action.payload.pickup &&
          action.payload.pickup.active &&
          state.checkBoxStorePickup
        ) {
          shippingMethod = Shipping.PICKUP;
          checkBoxStorePickup = true;
          currentPrice = action.payload.pickup.price;
        } else if (
          action.payload.pickup_point &&
          action.payload.pickup_point.active &&
          state.checkBoxStorePickupPoints
        ) {
          shippingMethod = Shipping.PICKUPPOINTS;
          checkBoxStorePickupPoints = true;
          currentPrice = action.payload.pickup_point.price;
        } else if (
          action.payload.taquillas &&
          action.payload.taquillas.active &&
          state.checkBoxTaquillas
        ) {
          shippingMethod = Shipping.TAQUILLAS;
          checkBoxTaquillas = true;
          currentPrice = action.payload.taquillas.price;
        }
      }

      if (
        !checkBoxHomeDelivery &&
        !checkBoxStorePickup &&
        !checkBoxStorePickupPoints &&
        !checkBoxTaquillas
      ) {
        if (action.payload.delivery && action.payload.delivery.active) {
          shippingMethod = Shipping.DELIVERY;
          checkBoxHomeDelivery = true;
          currentPrice = action.payload.delivery.price;
        } else if (action.payload.pickup && action.payload.pickup.active) {
          shippingMethod = Shipping.PICKUP;
          checkBoxStorePickup = true;
          currentPrice = action.payload.pickup.price;
        } else if (
          action.payload.pickup_point &&
          action.payload.pickup_point.active
        ) {
          shippingMethod = Shipping.PICKUPPOINTS;
          checkBoxStorePickupPoints = true;
          currentPrice = action.payload.pickup_point.price;
        } else if (
          action.payload.taquillas &&
          action.payload.taquillas.active
        ) {
          shippingMethod = Shipping.TAQUILLAS;
          checkBoxTaquillas = true;
          currentPrice = action.payload.taquillas.price;
        }
      }

      return {
        ...state,
        code: action.payload.code,
        delivery: action.payload.delivery,
        message: action.payload.message,
        pickup: action.payload.pickup,
        pickupPoints: action.payload.pickup_point,
        taquillas: action.payload.taquillas,
        shippingMethod: shippingMethod,
        checkBoxHomeDelivery: checkBoxHomeDelivery,
        checkBoxStorePickup: checkBoxStorePickup,
        checkBoxStorePickupPoints: checkBoxStorePickupPoints,
        checkBoxTaquillas: checkBoxTaquillas,
        currentShippingMethodPrice: action?.isGeneralPriceVisible
          ? currentPrice
          : '',
      };

    /* PAYMENT STEP REWARDS */
    case Types.GET_TOTAL_DINITOS_IN_CHECKOUT_SUCCESS:
      return {
        ...state,
        totalDinitosInCheckout: Number(action.payload.dinitos),
      };
    case Types.GET_TOTAL_DINITOS_IN_CHECKOUT_FAILED:
      return { ...state, errorOnTotalDinitosInCheckout: action.payload };

    case Types.GET_REWARDS_SUCCESS:
      return { ...state, rewards: action.payload.items };
    case Types.GET_REWARDS_FAILED:
      return { ...state, errorOnRewards: action.payload };

    /** POST CART COUPON **/
    case Types.POST_CART_COUPON_SUCCESS:
      return { ...state, coupon: action.payload };

    /** POST CART COUPON HISPAMER **/
    case Types.POST_CART_COUPON_HISPAMER_SUCCESS:
      return { ...state, couponHD: action.payload };

    /** POST CART ORDER **/
    case Types.POST_CART_ORDER_SUCCESS:
      return {
        ...state,
        orderId: action.payload.order_id,
        orderIncrementId: action.payload.order_increment_id,
      };

    /** UPDATE STATE **/
    case Types.SET_CHECKOUT_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_CHECKOUT_STEP:
      return { ...state, checkoutStep: action.payload };

    case Types.SET_LOADING_CART_SHIPPING:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.DEL_GIFT_CARD_START:
      return { ...state, isLoadingGiftCard: true };

    case Types.DEL_GIFT_CARD_FAILED:
      return { ...state, isLoadingGiftCard: false };

    case Types.DEL_GIFT_CARD_SUCCESS:
      return { ...state, isLoadingGiftCard: false };

    default:
      return state;
  }
};
