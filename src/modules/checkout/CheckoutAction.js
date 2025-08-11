import Types from './Type';

// Actions
import {
  clearDataCart,
  getCartCouponCode,
  getCartTotal,
  setCartInfo,
} from 'modules/cart/CartActions';
import {
  apiGetCustomerOrdersList,
  getOrderPostCode,
  setOrdersState,
} from 'modules/myAccount/orders/OrdersActions';
import {
  apiGetMyScheduleReservation,
  setScheduleSelect,
  setScheduleState,
  timeCancel,
} from 'modules/scheduleReservation/ScheduleReservationAction';
import { apiCartModifications } from 'services/cartModifications/CartModificationsActions';
import { setUserDataProps } from 'services/user/UserAction';
import { setUserExtraInfoState } from 'services/userExtraInfo/UserExtraInfoActions';
import { apiGetWalletCheckoutInfo } from 'modules/myAccount//wallet/WalletActions';

// Managers
import FormValidationManager from 'utils/managers/FormValidationManager';
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { strings } from 'resources/locales/i18n';
import { Shipping, Step } from 'modules/checkout/CheckoutType';
import { configMethodPay } from 'modules/myAccount/paymentData/atributePaymentData/AtributePaymentData';
import Routing from 'Routing';

// Services
import Tags from 'services/api/Tags';
import {
  delGiftCar,
  getCartShipping,
  getDoNotForget,
  getPickupPoints,
  postCartCoupon,
  postCartCouponHD,
  postCartOrder,
  postCartPayment,
  postCartShipping,
  postCardShipping,
  getTaquillas,
  getDinitosReward,
  getTotalDinitosInCheckout,
} from 'services/api/API';
import { apiGetCart } from '../cart/CartActions';

import Config from 'react-native-config';
import { apiPostDeliveryZone } from '../postalCode/PostalCodeActions';
import { setHomeDataState } from '../home/HomeActions';
import { getTotalDinitosRewardsSelectedQty } from './utils';

export const apiDeleteGiftCard = () => async dispatch => {
  dispatch({ type: Types.DEL_GIFT_CARD_START });

  await dispatch(
    delGiftCar(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiDeleteGiftCard - Error: ', response);
        }
        dispatch({ type: Types.DEL_GIFT_CARD_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiDeleteGiftCard - Success: ', response);
        }
        dispatch({ type: Types.DEL_GIFT_CARD_SUCCESS });
        dispatch(apiGetCart());
        dispatch(responseSuccess(tag, response, null));
      },
    ),
  );
};

export const apiPostCardShipping =
  (balance, card_number, callBackSuccess) => async dispatch => {
    await dispatch(
      postCardShipping(
        balance,
        card_number,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCardShipping - Error: ', response);
          }
          dispatch({ type: Types.POST_CART_GIFT_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCardShipping - Success: ', response);
          }
          dispatch({ type: Types.POST_CART_GIFT_SUCCESS });
          dispatch(responseSuccess(tag, response, callBackSuccess));
        },
      ),
    );
  };

export const apiGetCartShipping =
  (props, callBackSuccess) => async dispatch => {
    dispatch(setLoadingState('isLoading', true));
    await dispatch(
      getCartShipping(
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetCartShipping - Error: ', response);
          }
          dispatch({ type: Types.GET_CART_SHIPPING_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetCartShipping - Success: ', response);
          }
          dispatch(responseSuccess(tag, response, callBackSuccess));
        },
      ),
    );
    dispatch(setLoadingState('isLoading', false));
  };

export const apiPostCartCoupon =
  (props, coupon, removeCoupon) => async dispatch => {
    dispatch(setLoadingState('isLoadingCoupon', true));
    await dispatch(
      postCartCoupon(
        props,
        coupon,
        removeCoupon,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartCoupon - Error: ', response);
          }
          dispatch({ type: Types.POST_CART_COUPON_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartCoupon - Success: ', response);
          }
          dispatch(responseSuccess(tag, response));
        },
      ),
    );
    dispatch(setLoadingState('isLoadingCoupon', false));
  };

export const apiPostCartCouponHispamer =
  (props, coupon, removeCoupon) => async dispatch => {
    dispatch(setLoadingState('isLoadingCouponHD', true));
    await dispatch(
      postCartCouponHD(
        props,
        coupon,
        removeCoupon,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartCoupon - Error: ', response);
          }
          dispatch({ type: Types.POST_CART_COUPON_HISPAMER_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartCoupon - Success: ', response);
          }
          dispatch(responseSuccess(tag, response));
        },
      ),
    );
    dispatch(setLoadingState('isLoadingCouponHD', false));
  };

export const apiGetDoNotForget = props => async dispatch => {
  dispatch(setLoadingState('isLoadingDoNotForget', true));
  await dispatch(
    getDoNotForget(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetDoNotForget - Error: ', response);
        }
        //dispatch({ type: Types.GET_CART_SHIPPING_FAILED });
        //dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetDoNotForget - Success: ', response);
        }
        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingDoNotForget', false));
};

export const apiGetTaquilla = props => async dispatch => {
  dispatch(setLoadingState('isLoadingTaquillas', true));
  await dispatch(
    getTaquillas(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetTaquilla - Error: ', response);
        }
        //dispatch({ type: Types.GET_CART_SHIPPING_FAILED });
        //dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetTaquilla - Success: ', response);
        }
        dispatch(
          setCheckoutState({ prop: 'dataTaquilla', value: response.taquillas }),
        );
      },
    ),
  );
  dispatch(setLoadingState('isLoadingTaquillas', false));
};

export const apiGetPickupPoint = props => async dispatch => {
  dispatch(setLoadingState('isLoadingPickupPoints', true));
  await dispatch(
    getPickupPoints(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('pickupPoints - Error: ', response);
        }
        //dispatch({ type: Types.GET_CART_SHIPPING_FAILED });
        //dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('pickupPoints - Success: ', response);
        }
        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingPickupPoints', false));
};

export const apiGetDinitosReward =
  (isFromCart = false) =>
  async dispatch => {
    dispatch(setLoadingState('isLoadingRewards', true));
    await dispatch(
      getDinitosReward(
        isFromCart,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetDinitosReward - Error: ', response);
          }
          dispatch({ type: Types.GET_REWARDS_FAILED, payload: response });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetDinitosReward - Success: ', response);
          }
          dispatch({
            type: Types.GET_REWARDS_SUCCESS,
            payload: response,
          });
        },
      ),
    );
    dispatch(setLoadingState('isLoadingRewards', false));
  };

export const apiGetTotalDinitosInCheckout =
  () => async (dispatch, getState) => {
    const { cart } = getState().CartReducer;
    dispatch(setLoadingState('isLoadingTotalDinitosInCheckout', true));
    await dispatch(
      getTotalDinitosInCheckout(
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetTotalDinitosInCheckout - Error: ', response);
          }
          dispatch({
            type: Types.GET_TOTAL_DINITOS_IN_CHECKOUT_FAILED,
            payload: response,
          });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetTotalDinitosInCheckout - Success: ', response);
          }

          dispatch({
            type: Types.GET_TOTAL_DINITOS_IN_CHECKOUT_SUCCESS,
            payload: response,
          });

          const selectedDinitosQty = cart?.dinitos_rewards_quote?.length
            ? getTotalDinitosRewardsSelectedQty(cart?.dinitos_rewards_quote)
            : 0;

          dispatch({
            type: Types.SET_CHECKOUT_STATE,
            payload: {
              prop: 'totalDinitosUpdated',
              value: Number(response.dinitos) - selectedDinitosQty,
            },
          });
        },
      ),
    );
    dispatch(setLoadingState('isLoadingTotalDinitosInCheckout', false));
  };

export const apiPostCartOrder = props => async dispatch => {
  const { cart, redsysInAppLimit, paymentServiceProvider } = props;

  const cartTotal = getCartTotal(cart);
  const cartTotalFloat = parseFloat(
    cartTotal.substring(0, cartTotal.length - 2).replace('.', ''),
  );
  const redsysInAppLimitFloat = parseFloat(redsysInAppLimit);

  if (
    redsysInAppLimitFloat !== 0 &&
    cartTotalFloat < redsysInAppLimitFloat &&
    paymentServiceProvider === configMethodPay.redsys
  ) {
    // --- 1. Validate fields
    const error = await FormValidationManager.formCheckoutStepTwo(props);
    if (error !== '') {
      if (typeof error !== 'object') {
        return DialogManager.singleAlert(error);
      }
      return dispatch(setCheckoutState({ prop: 'error', value: error }));
    } else {
      dispatch(setCheckoutState({ prop: 'error', value: null }));
    }
  }

  dispatch(setLoadingState('isLoading', true));
  await dispatch(
    postCartOrder(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCartOrder - Error: ', response);
        }
        dispatch({ type: Types.POST_CART_ORDER_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCartOrder - Success: ', response);
        }
        dispatch({
          type: Types.POST_CART_ORDER_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoading', false));
};

export const apiPostCartPayment = (props, checkAuth) => async dispatch => {
  const { cart, redsysInAppLimit, paymentServiceProvider } = props;

  const cartTotal = getCartTotal(cart);
  const cartTotalFloat = parseFloat(
    cartTotal.substring(0, cartTotal.length - 2).replace('.', ''),
  );
  const redsysInAppLimitFloat = parseFloat(redsysInAppLimit);

  if (
    redsysInAppLimitFloat !== 0 &&
    cartTotalFloat < redsysInAppLimitFloat &&
    paymentServiceProvider === configMethodPay.redsys
  ) {
    // --- 1. Validate fields
    const error = await FormValidationManager.formCheckoutStepTwo(props);
    if (error !== '') {
      if (typeof error !== 'object') {
        return DialogManager.singleAlert(error);
      }
      return dispatch(setCheckoutState({ prop: 'error', value: error }));
    } else {
      dispatch(setCheckoutState({ prop: 'error', value: null }));
    }
  }

  if (
    cartTotalFloat < redsysInAppLimitFloat &&
    paymentServiceProvider === configMethodPay.paytpv
  ) {
    const error = await FormValidationManager.formCheckoutStepTwoPaytpv(props);

    if (error !== '') {
      return DialogManager.singleAlert(error);
    }
  }

  // -- 2. Request
  dispatch(setLoadingState('isLoading', true));
  await dispatch(
    postCartPayment(
      props,
      checkAuth,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCartPayment - Error: ', response);
        }
        dispatch({ type: Types.POST_CART_PAYMENT_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCartPayment - Success: ', response);
        }
        dispatch({ type: Types.POST_CART_PAYMENT_SUCCESS });
        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoading', false));
};

export const apiPostCartShipping =
  (props, isSelectingStore = false) =>
  async dispatch => {
    // --- 1. Validate fields
    if (!isSelectingStore) {
      const error = await FormValidationManager.formCheckoutStepOne(props);

      if (error !== '') {
        if (typeof error !== 'object') {
          dispatch(setCheckoutState({ prop: 'error', value: null }));
          return DialogManager.singleAlert(error);
        }
        return dispatch(setCheckoutState({ prop: 'error', value: error }));
      } else {
        dispatch(setCheckoutState({ prop: 'error', value: null }));
      }
    }

    // -- 2. Request
    dispatch(setLoadingState('isLoading', true));
    await dispatch(
      postCartShipping(
        props,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartShipping - Error: ', response);
          }
          dispatch({ type: Types.POST_CART_SHIPPING_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartShipping - Success: ', response);
          }
          dispatch({ type: Types.POST_CART_SHIPPING_SUCCESS });
          dispatch(responseSuccess(tag, response));
        },
      ),
    );
    dispatch(setLoadingState('isLoading', false));
  };

export const checkoutChangeStep = (props, checkAuth) => async dispatch => {
  const { checkoutStep } = props;

  if (checkoutStep === Step.THREE) {
    dispatch(apiPostCartOrder(props));
    return;
  }

  if (checkoutStep === Step.TWO) {
    dispatch(apiPostCartPayment(props, checkAuth));
    return;
  }

  dispatch(apiPostCartShipping(props));
};

export const clearDataCardsCheckout = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_CARDS_CHECKOUT });
};

export const clearDataCheckout = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_CHECKOUT });
};

export const getArrayAddress = (
  array,
  sopladeraPostcode,
  postalCode,
  sopladeraRealPostcode,
) => {
  if (sopladeraPostcode === postalCode) {
    return array.filter(item => {
      if (getOrderPostCode(item) === sopladeraRealPostcode) {
        return item;
      }
    });
  }

  return array;
};

export const getArrayPickerShops = (array, idIsland) => {
  const newArray = [{ value: 0, label: strings('checkout.error.selectShop') }];
  array.map(item => {
    if (idIsland === item.island_id) {
      newArray.push({
        value: item.id,
        label: item.name,
      });
    }
  });

  return newArray;
};

export const getArrayPickerShopsIsland = (array, idIsland) => {
  const newArray = [];
  array.map(item => {
    if (idIsland === item.island_id) {
      newArray.push(item);
    }
  });

  return newArray;
};

export const getArrayIslandByShop = (shop, allIsland) => {
  const indexId = [];
  const newArray = [allIsland[0]];
  shop.map(item => {
    if (!indexId.includes(item.island_id)) {
      indexId.push(item.island_id);
    }
  });

  indexId.map(itemArray => {
    allIsland.map(itemIsland => {
      if (itemArray === itemIsland.value) {
        newArray.push(itemIsland);
      }
    });
  });

  return newArray;
};

export const getArrayPickerPointsShops = array => {
  const newArray = [{ value: 0, label: strings('placeholder.pickupPoints') }];
  array.map(item => {
    newArray.push({
      value: item.id,
      label: item.name,
    });
  });

  return newArray;
};

export const getArrayPickerTaquillas = array => {
  const newArray = [{ value: 0, label: strings('placeholder.selectTaquilla') }];
  array.map(item => {
    newArray.push({
      value: item.id,
      label: item.name,
    });
  });

  return newArray;
};

export const responseError = (tag, response) => async (dispatch, getState) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) {
    return;
  }

  switch (tag) {
    case Tags.GET_CART_SHIPPING:
    case Tags.GET_DINITOS_REWARD:
    case Tags.GET_TOTAL_DINITOS_IN_CHECKOUT:
    case Tags.POST_CART_COUPON:
    case Tags.POST_CART_COUPON_HISPAMER:
    case Tags.POST_CART_PAYMENT:
    case Tags.POST_CART_SHIPPING:
    case Tags.POST_CART_ORDER:
      let msg = strings('error.server400');
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess =
  (tag, response, callBackSuccess) => async (dispatch, getState) => {
    const { checkoutStep, scheduleHours, shippingMethod, postalCode } =
      getState().CheckoutReducer;
    const { timeslotRateExceptionConfig } = getState().AppReducer;
    const { code, cart_info, message } = response;
    let props = getState().UserReducer;

    switch (tag) {
      case Tags.POST_CART_GIFT:
        dispatch(apiGetCart());
        if (callBackSuccess) {
          dispatch(callBackSuccess);
        }
        break;

      case Tags.GET_CART_SHIPPING:
        if (
          code !== null &&
          code !== undefined &&
          code === '-4' &&
          message.length > 0
        ) {
          DialogManager.singleAlertOneButton(
            strings('title.warning'),
            `${message}\n${strings('checkout.changeOfShop')}`,
            () => {
              Routing.pop();
            },
          );
          return;
        }
        dispatch({
          type: Types.GET_CART_SHIPPING_SUCCESS,
          payload: response,
          isGeneralPriceVisible:
            timeslotRateExceptionConfig?.show_shipping_method_price,
        });
        dispatch(setCartInfo(cart_info));
        if (callBackSuccess) {
          dispatch(callBackSuccess);
        }
        break;

      case Tags.GET_DO_NOT_FORGET:
        dispatch(
          setCheckoutState({
            prop: 'dataDoNotForget',
            value: response.products,
          }),
        );
        break;

      case Tags.GET_PICKUP_POINTS:
        dispatch(
          setCheckoutState({
            prop: 'pickupPointsShops',
            value: response.pickup_points,
          }),
        );
        break;

      case Tags.POST_CART_COUPON:
        const couponCode = getCartCouponCode(response);
        dispatch(setCartInfo(response));
        dispatch({
          type: Types.POST_CART_COUPON_SUCCESS,
          payload: couponCode,
        });
        break;

      case Tags.POST_CART_COUPON_HISPAMER:
        const couponCodeHD = getCartCouponCode(response);
        dispatch(setCartInfo(response));
        dispatch({
          type: Types.POST_CART_COUPON_HISPAMER_SUCCESS,
          payload: couponCodeHD,
        });
        break;

      case Tags.POST_CART_ORDER:
        if (response.payment_redirect) {
          dispatch(setCheckoutStep(2));
          dispatch(
            setCheckoutState({
              prop: 'paymentRedirect',
              value: response.payment_redirect,
            }),
          );
          dispatch(
            setCheckoutState({
              prop: 'paymentRedirectUrl',
              value: response.payment_redirect_url,
            }),
          );
        } else {
          dispatch(setCheckoutStep(checkoutStep + 1));
          await dispatch(
            setOrdersState({
              prop: 'incrementId',
              value: response.order_increment_id,
            }),
          );
          await dispatch(apiGetCustomerOrdersList(props));
          //await dispatch(apiGetCustomerOrder(props));
          dispatch(
            setOrdersState({
              prop: 'incrementId',
              value: response.order_increment_id,
            }),
          );
          dispatch(clearDataCart());
          dispatch(timeCancel());
        }
        break;

      case Tags.POST_CART_PAYMENT:
        dispatch(setCheckoutStep(checkoutStep + 1));
        dispatch(setCartInfo(response));
        dispatch(setCheckoutState({ prop: 'password', value: '' }));
        break;

      case Tags.POST_CART_SHIPPING:
        if (
          code !== null &&
          code !== undefined &&
          code === '-4' &&
          message.length > 0
        ) {
          const { cpChangeWarningTitle, navigationConfig } =
            getState().AppReducer;

          const textCancel =
            navigationConfig && navigationConfig.button_text_cancel
              ? navigationConfig.button_text_cancel
              : strings('deliveryZone.alert.cancel');
          const textOk =
            navigationConfig && navigationConfig.button_text_accept
              ? navigationConfig.button_text_accept
              : strings('deliveryZone.alert.accept');

          DialogManager.singleAlertTwoButtons(
            cpChangeWarningTitle,
            response.message,
            textCancel,
            textOk,
            () => {
              const { defaultPickupShop } = getState().UserExtraInfoReducer;
              dispatch(
                setCheckoutState({ prop: 'shop', value: defaultPickupShop }),
              );
            },
            async () => {
              const dataShop = getState().ShopReducer.data;
              const dataAddresses = getState().AddressesReducer.data;
              const {
                shop,
                addressSelected,
                dataTaquilla,
                dataTaquillaSelect,
              } = getState().CheckoutReducer;

              let newStoreCode = Config.DEFAULT_STORE_CODE;
              let newPostalCode = '';
              let shopSelect = '';

              dispatch(setLoadingState('isLoading', true));
              dispatch(
                setHomeDataState({ prop: 'loadApiHomes', value: false }),
              );
              dispatch(setHomeDataState({ prop: 'loadApiCart', value: false }));

              if (
                shippingMethod === Shipping.PICKUP ||
                shippingMethod === Shipping.TAQUILLAS
              ) {
                if (shippingMethod === Shipping.PICKUP) {
                  dataShop.find(element => {
                    if (element.id === shop) {
                      newStoreCode = element.store_code;
                      newPostalCode = element.name;
                      shopSelect = element;
                      return element;
                    }
                  });

                  dispatch(setUserDataProps({ prop: 'postalCode', value: '' }));
                  dispatch(
                    setUserExtraInfoState({
                      prop: 'defaultTaquillaShop',
                      value: '',
                    }),
                  );
                  dispatch(
                    setUserExtraInfoState({
                      prop: 'defaultPickupShop',
                      value: shopSelect.id,
                    }),
                  );
                }

                if (shippingMethod === Shipping.TAQUILLAS) {
                  dataTaquilla.find(element => {
                    if (element.id === dataTaquillaSelect) {
                      newStoreCode = element.store_code;
                      newPostalCode = element.name;
                      shopSelect = element;
                      return element;
                    }
                  });

                  dispatch(setUserDataProps({ prop: 'postalCode', value: '' }));
                  dispatch(
                    setUserExtraInfoState({
                      prop: 'defaultPickupShop',
                      value: '',
                    }),
                  );
                  dispatch(
                    setUserExtraInfoState({
                      prop: 'defaultTaquillaShop',
                      value: shopSelect.id,
                    }),
                  );
                }

                //dispatch(setUserDataProps({ prop: 'oldStoreCode', value: storeCode }));
                //dispatch(setUserDataProps({ prop: 'storeCode', value: '' }));

                await dispatch(apiPostDeliveryZone(() => {}));

                dispatch(
                  setUserDataProps({
                    prop: 'postalCode',
                    value: newPostalCode,
                  }),
                );
              } else {
                dataAddresses.find(element => {
                  if (element.address_id === addressSelected) {
                    newPostalCode = element.postcode;
                    return element;
                  }
                });

                if (!newPostalCode && addressSelected === '0') {
                  newPostalCode = postalCode;
                }

                //dispatch(setUserDataProps({ prop: 'oldStoreCode', value: storeCode }));
                //dispatch(setUserDataProps({ prop: 'storeCode', value: '' }));
                dispatch(
                  setUserDataProps({
                    prop: 'postalCode',
                    value: newPostalCode,
                  }),
                );
                dispatch(
                  setUserExtraInfoState({
                    prop: 'defaultPickupShop',
                    value: '',
                  }),
                );

                await dispatch(
                  apiPostDeliveryZone(newStoreCodeAPI => {
                    newStoreCode = newStoreCodeAPI;
                  }),
                );

                dataShop.find(element => {
                  if (element.store_code === newStoreCode) {
                    shopSelect = element;
                    return element;
                  }
                });

                dispatch(
                  setUserExtraInfoState({
                    prop: 'defaultPickupShop',
                    value: shopSelect.id,
                  }),
                );
              }

              //get stock
              dispatch(apiCartModifications(true));

              // update applied discounts of wallet cards
              dispatch(apiGetWalletCheckoutInfo());

              // dispatch(setCheckoutStep(checkoutStep + 1));
              dispatch(setCartInfo(response));
              //dispatch(setScheduleSelect(scheduleHours));
              dispatch(apiGetMyScheduleReservation(getState().UserReducer));
              dispatch(apiGetCartShipping(getState().UserReducer));
              dispatch(
                setScheduleState({
                  prop: 'shippingMethod',
                  value: shippingMethod,
                }),
              );
            },
          );
        } else {
          dispatch(setCheckoutStep(checkoutStep + 1));
          dispatch(setCartInfo(response));
          dispatch(apiGetMyScheduleReservation(props));
          dispatch(setScheduleSelect(scheduleHours));
          dispatch(
            setScheduleState({ prop: 'shippingMethod', value: shippingMethod }),
          );
          break;
        }
    }
  };

export const seeOrder = (orders, orderIncrementId) => async dispatch => {
  //const order = getOrderByIncrementId(orders, orderIncrementId);

  dispatch(
    setOrdersState({
      prop: 'order',
      value: { increment_id: orderIncrementId },
    }),
  );
  //dispatch(setOrdersState({ prop: 'orderId', value: getOrderId(order) }));
  dispatch(setOrdersState({ prop: 'incrementId', value: orderIncrementId }));

  Routing.route(Routing.drawer, { type: 'reset' });
  Routing.route(Routing.ordersDetail);
};

export const setCheckoutState = ({ prop, value }) => ({
  type: Types.SET_CHECKOUT_STATE,
  payload: { prop, value },
});

export const setCheckoutStep = step => async dispatch => {
  dispatch({
    type: Types.SET_CHECKOUT_STEP,
    payload: step,
  });
};

export const setLoadingState = (prop, value) => async dispatch => {
  dispatch({
    type: Types.SET_CHECKOUT_STATE,
    payload: { prop, value },
  });
};

export const setShippingTextPriceByGc =
  ({ generalPrice, specialPrice }) =>
  async (dispatch, getState) => {
    const hasShippingGeneralPrice =
      getState().AppReducer.timeslotRateExceptionConfig
        ?.show_shipping_method_price;
    if (hasShippingGeneralPrice) {
      dispatch(
        setCheckoutState({
          prop: 'currentShippingMethodPrice',
          value: generalPrice || '',
        }),
      );
      return;
    }
    dispatch(
      setCheckoutState({
        prop: 'currentShippingMethodPrice',
        value: specialPrice || generalPrice || '',
      }),
    );
    return;
  };
