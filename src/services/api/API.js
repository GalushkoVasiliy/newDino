import React from 'react';
import { Platform } from 'react-native';
import axios from 'axios';
import Config from 'react-native-config';


// Modules
import { configMethodPay } from 'modules/myAccount/paymentData/atributePaymentData/AtributePaymentData';
import { Shipping } from 'modules/checkout/CheckoutType';
import DeviceInfo from 'react-native-device-info';
import NetworkInfo from '@react-native-community/netinfo';

// Resources
import { getLocale, strings } from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import Tags from './Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import ModalAlertsReducer from '../../modules/modalAlerts/ModalAlertsReducer';

let isShowingAlert = false;

/** VERBS **/
const DEL = 'DELETE';
const GET = 'GET';
const POST = 'POST';
const PUT = 'PUT';

/** *** **/
/** DEL **/
/** *** **/
export const delCustomerAddress =
  (props, addressId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/addresses/${addressId}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.DEL_CUSTOMER_ADDRESS,
        DEL,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const delCustomerCard =
  (props, cardId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/cards/${cardId}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.DEL_CUSTOMER_CARD,
        DEL,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const delCustomerGiftCard =
  (props, cardNumber, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/giftcards/${cardNumber}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.DEL_CUSTOMER_GIFT_CARD,
        DEL,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const delCustomerAccount =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.DEL_CUSTOMER_ACCOUNT,
        DEL,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const delFastPassBook =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/fastpass/book?apiVersion=${Config.API_VERSION}`;

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.DEL_FAST_PASS,
        DEL,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const delGiftCar =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/giftcard/remove?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    return dispatch(
      launchAsyncTask(
        Tags.DEL_GIFT_CARD,
        DEL,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const delWishList =
  (props, wishListId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/${wishListId}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.DEL_WISHLIST,
        DEL,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

/** *** **/
/** GET **/
/** *** **/
export const getApiVersion =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/c9494/app/V1/config/version?apiVersion=${Config.API_VERSION}&env=360`;
    console.log(url, '------==========----------===========--------', store)
    let config = {
      headers: {
        Authorization: 'Bearer 2t45iyl5atuzrvru74x6o3vop47fd05n', //TODO: REMOVE THIS
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_API_VERSION,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getAlerts =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/alerts?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_ALERTS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getBlackFridayIslands =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/blackfriday/islands?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_BLACK_FRIDAY_ISLANDS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getBlackFridayShop =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/blackfriday/shops?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_BLACK_FRIDAY_SHOP,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCart =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CART,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCartConditions =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/V1/hiperdino-productlimit/checkconditions?apiVersion=${Config.API_VERSION}`;

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CART_CONDITIONS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };
export const getCartModifications =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode, oldStoreCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/cart/modifications?old_store_code=${oldStoreCode}&apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CART_MODIFICATIONS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCartShipping =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/shipping?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CART_SHIPPING,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCategories =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/catalog/categories?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_CATEGORIES,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCategoriesId =
  (props, id, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/catalog/categories/${id}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_CATEGORIES_ID,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerAddresses =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/addresses?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_ADDRESSES,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCms =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { cmsSelect } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cms/page/${cmsSelect}?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_CMS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCoupons =
  (
    used,
    checkout,
    applied = { hasParam: false, value: false },
    callbackError,
    callbackSuccess,
  ) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const usedBoolean = used ? true : false;
    const validParam = usedBoolean ? '&valid=true' : '';
    const appliedParam = applied?.hasParam ? `&applied=${applied?.value}` : '';
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/homai/coupons?active=true${validParam}&used=${usedBoolean}&checkout=${checkout}${appliedParam}&apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    //vigentes -> ['active' => "true", 'valid' => "true", 'used' => "false"]
    //consumidos -> ['active' => "true", 'valid' => "true", 'used' => "true"]

    return dispatch(
      launchAsyncTask(
        Tags.GET_COUPONS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCmsBlock =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { cmsBlockSelect } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cms/block/${cmsBlockSelect}?apiVersion=${Config.API_VERSION}`;
    let config = {};

    // return dispatch(
    //   launchAsyncTask(
    //     Tags.GET_CMS_BLOCK,
    //     GET,
    //     url,
    //     config,
    //     null,
    //     callbackError,
    //     callbackSuccess,
    //   ),
    // );

    return true;
  };

export const getCustomerCards =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/cards?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_CARDS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerModalAlerts =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/modal-alerts?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_MODAL_ALERTS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerGiftCards =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/giftcards`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_GIFT_CARDS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerGiftCardMovements =
  (cardNumber, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/giftcardmovements/${cardNumber}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_GIFT_CARD_MOVEMENTS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerExtraInfo =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/extrainfo?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_EXTRA_INFO,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerInfo =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/info?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_INFO,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerOrder =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const incrementId =
      props.order && props.order.increment_id
        ? props.order.increment_id
        : props.incrementId;

    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/orders/${incrementId}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_ORDER,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerOrders =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/orders?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_ORDERS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerSecurity =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/security?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_SECURITY,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getSecurityInfo =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/security/info?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_SECURITY_INFO,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getCustomerOrdersList =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/ordersList?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_CUSTOMER_ORDERS_LIST,
        GET,
        url,
        null,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDatePurchases =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/date_purchases?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    const configToSend = accessToken ? config : {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_DATE_PURCHARSES,
        GET,
        url,
        configToSend,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDeliveryZone =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { postalCode } = props;
    const lang = getLocale(0, 2);
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/config/deliveryzone?postcode=${postalCode}&lang=${lang}&apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_DELIVERY_ZONE,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDigitalTicketById =
  (entityId, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { idDigitalTicket } = getState().DigitalTicketReducer;
    const idTicket = entityId ? entityId : idDigitalTicket;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/digitalticketdetail/${idTicket}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DIGITAL_TICKET_BY_ID,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDigitalTicketPaperById =
  (entityId, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/digitalticketpaper/${entityId}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DIGITAL_TICKET_PAPER_BY_ID,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDigitalTickets =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/digitaltickets`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DIGITAL_TICKETS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDinoBPCards =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/bpcard?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DINO_BP_CARDS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDinoBPMovements =
  (cardId, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/bpcardmovements/${cardId}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DINO_BP_MOVEMENTS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDinoTurn =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { x360StoreCode } = getState().UserExtraInfoReducer;
    let store = getStoreCode(storeCode);
    //let code   = store.substring(1);  // Remove first character ('c')
    let url = `/rest/${store}/app/V1/dinoturns?shop_code=${x360StoreCode}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DINO_TURN,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDoNotForget =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/dontforget?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DO_NOT_FORGET,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getFastPassAffluence =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { storeCode, shop, otherShop, loadOtherShop } = props;

    let idShop = loadOtherShop && otherShop ? otherShop.id : shop.id;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/fastpass/affluence/${idShop}?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_FAST_PASS_AFFLUENCE,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getFastPassBook =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode, accessToken } = getState().UserReducer;

    if (!accessToken && !accessToken.length > 0) {
      return;
    }

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/fastpass/book?apiVersion=${Config.API_VERSION}`;

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_FAST_PASS_BOOK,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getFastPassTimeslots =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode, shop } = props;
    const idShop = shop.id;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/fastpass/timeslots/${idShop}?apiVersion=${Config.API_VERSION}`;
    let config = {};
    /*
  let config = {
    headers: {
      'Authorization': 'Bearer '+ accessToken,
      'Content-Type': 'application/json'
    }
  };
*/
    return dispatch(
      launchAsyncTask(
        Tags.GET_FAST_PASS_TIMESLOTS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getGlobalConfig =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    let storeCode = props && props.storeCode ? props.storeCode : null;

    if (storeCode == null) {
      storeCode = getState().UserReducer.storeCode;
    }

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/config/info?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_GLOBAL_CONFIG,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getHomes =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/home?apiVersion=${Config.API_VERSION}`;

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    /*if(accessToken){
    url    = `/rest/${store}/app/V1/homelogged?apiVersion=${Config.API_VERSION}`;

    config = {
      headers: {
        'Authorization': 'Bearer '+ accessToken,
        'Content-Type': 'application/json'
      }
    };
  }*/

    return dispatch(
      launchAsyncTask(
        Tags.GET_HOMES,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getNews =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/blog/posts?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_NEWS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getNewsDetails =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { idSelectNews } = props;
    let store = getStoreCode(storeCode);
            let url = `/rest/${store}/app/V1/blog/post/${idSelectNews}?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_NEWS_DETAILS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getOrderInfo =
  (orderId, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/order/info/${orderId}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_ORDER_INFO,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getPickupPoints =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/points?apiVersion=${Config.API_VERSION}`;
    let config = {};
    const configToSend = accessToken ? config : {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_PICKUP_POINTS,
        GET,
        url,
        configToSend,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getProduct =
  (props, id, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/catalog/product/${id}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    const configToSend = accessToken ? config : {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_PRODUCT,
        GET,
        url,
        configToSend,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getPromotion =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/promotions?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    const configToSend = accessToken ? config : {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_PROMOTION,
        GET,
        url,
        configToSend,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getPublitasBrochure =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/publitas/brochures`;

    console.log('=== getPublitasBrochure API DEBUG ===');
    console.log('storeCode from UserReducer:', storeCode);
    console.log('store after getStoreCode:', store);
    console.log('final URL:', url);
    console.log('UserReducer state:', getState().UserReducer);

    return dispatch(
      launchAsyncTask(
        Tags.GET_PUBLITAS_BROCHURES,
        GET,
        url,
        {},
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getPurchases =
  (startOfMonth, endOfMonth, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    if (startOfMonth === undefined || endOfMonth === undefined) {
      return;
    }

    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/purchases?apiVersion=${Config.API_VERSION}&start_date=${startOfMonth}&end_date=${endOfMonth}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    const configToSend = accessToken ? config : {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_PURCHARSES,
        GET,
        url,
        configToSend,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getRatingPurchase =
  (props, entityId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/digitalticketrating/${entityId}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_RATING_PURCHASE,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getRatingResult =
  (props, ticketId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/digitalticketratingresults/${ticketId}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_RATING_RESULT,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getRecipes =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/recipes?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_RECIPES,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getRecipesDetails =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { idSelectRecipes } = props;
    let store = getStoreCode(storeCode);
            let url = `/rest/${store}/app/V1/recipe/${idSelectRecipes}?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_RECIPES_DETAILS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getScan =
  (props, ean, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/catalog/ean/${ean}?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_SCAN,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getScheduleReservation =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/timeslots?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_SCHEDULE_RESERVATION,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getScheduleMyReservation =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/timeslots/book?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_SCHEDULE_MY_RESERVATION,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getSearch =
  (props, search, moreResult, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { storeCode } = props;
    let store = getStoreCode(storeCode);
    let urlSearch = `/rest/${store}/app/V1/catalog/search?q=${search}`;
    let urlShowMore = '&m=1';
    let config = {};

    console.log('urlSearch1', urlSearch);

    let url = moreResult ? urlSearch + urlShowMore : urlSearch;

    return dispatch(
      launchAsyncTask(
        Tags.GET_SEARCH,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getShop =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/shops?apiVersion=${Config.API_VERSION}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_SHOP,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getShippingRating =
  (id, isTicket, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { storeCode, accessToken } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/shippingrating/${id}/${
      isTicket ? 1 : 2
    }?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_SHIPPING_RATING,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getShippingRatingResult =
  (id, isTicket, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { storeCode, accessToken } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/shippingratingresults/${id}/${
      isTicket ? 1 : 2
    }?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_SHIPPING_RATING_RESULT,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getSopladeraCheck =
  (postalCode, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/sopladera/check/${postalCode}`;
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_SOPLADERA_CHECK,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getUrl =
  (props, callbackError, callbackSuccess) => async dispatch => {
    let url = '/rest/c9494/app/V1/cms/block/dinitos-block';
    console.log('config', Config.BASE_URL)
    let config = {};

    console.log('huy111 getUrl')

    return dispatch(
      launchAsyncTask(
        Tags.GET_URL,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getUrlCardSave =
  (props, type, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode, account } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/savecardframe?context=account`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_URL_CARD_SAVE,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWishLists =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WISHLISTS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWishListsHD =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/hiperdino?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WISHLISTS_HD,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWifiUrl =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wifi/url?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WIFI_URL,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWifiUrlConfirmation =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    console.log('getWifiUrlConfirmation');

    let url = '';
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.GET_WIFI_URL_CONFIRMATION,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getTaquillas =
  (id, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/taquillas?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_TAQUILLA,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getTrackingDelivery =
  (id, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { isOrder } = getState().TrackingDeliveryReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/shippingtracking/${id}?apiVersion=${
      Config.API_VERSION
    }&online_order=${isOrder ? 1 : 0}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_TRACKING_DELIVERY,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getShippingTracking =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/shippingtracking/delivering?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DIGITAL_TICKET_DELIVERING,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletCardRestricts =
  (cardNumber, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { cardId } = getState().WalletReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/cardrestricts/${cardId}/${cardNumber}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_CARD_RESTRICTS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletCards =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/cards?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_CARDS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletCardsWithRestrictions =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/checkout/restricted?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_CARDS_WITH_RESTRICTIONS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletCardTransactions =
  (cardNumber, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { cardId } = getState().WalletReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/cardhistory/${cardId}/${cardNumber}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_CARD_TRANSACTIONS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletCardTypes =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/cardtypes?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_CARD_TYPES,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletCheckoutInfo =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/checkout/info?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_CHECKOUT_INFO,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletOneTypeUserCards =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { cardId } = getState().WalletReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/cards?type=${cardId}&apiVersion=${Config.API_VERSION}`;
    // let url    = `/rest/${store}/app/V1/wallet/cards?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_ONE_TYPE_USER_CARDS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getWalletUserCardTypes =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/customer/cardtypes?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_WALLET_USER_CARD_TYPES,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getAllParticipations =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);
    const url = `/rest/${store}/app/V1/anniversary2020/customer/participations?apiVersion=${Config.API_VERSION}`;
    const config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_ALL_PARTICIPATIONS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getParticipationsByScratchValue =
  (isScratched = false, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);
    const url = `/rest/${store}/app/V1/anniversary2020/customer/participations?scratch=${isScratched}&apiVersion=${Config.API_VERSION}`;
    const config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        isScratched
          ? Tags.GET_SCRATCHED_PARTICIPATIONS
          : Tags.GET_UNSCRATCHED_PARTICIPATIONS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getTotalDinitos =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);

    const url = `/rest/${store}/app/V1/dinitos/customer/totaldinitos`;

    const config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_TOTAL_DINITOS,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getHistoryDinitosTable =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);

    const url = `/rest/${store}/app/V1/dinitos/customer/history`;

    const config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_HISTORY_DINITOS_TABLE,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };
export const getDinitosAboutToExpire =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);

    const url = `/rest/${store}/app/V1/dinitos/customer/packages/nextoexpire`;

    const config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DINITOS_ABOUT_EXPIRE,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const getDinitosReward =
  (isFromCart = false, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);

    const url = `/rest/${store}/app/V1/dinitos/rewards${
      isFromCart ? '?step=0' : ''
    }`;

    const config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_DINITOS_REWARD,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };
export const getTotalDinitosInCheckout =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);

    const url = `/rest/${store}/app/V1/dinitos/customer/totaldinitosplusquote`;

    const config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.GET_TOTAL_DINITOS_IN_CHECKOUT,
        GET,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

/** **** **/
/** POST **/
/** **** **/

export const postAnniversaryRasca =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, anniversaryRascaCode, storeCode } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/anniversary2020/rasca?rasca_code=${anniversaryRascaCode}&apiVersion=${Config.API_VERSION}`;
    let params = {};
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_ANNIVERSARY_RASCA,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postActivateCoupon =
  (coupon, couponActivateStatus, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/homai/coupons/active?apiVersion=${Config.API_VERSION}`;
    let params = {
      activeCouponRequest: {
        coupon_code: coupon,
        active: couponActivateStatus,
      },
    };

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_ACTIVE_COUPON,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postAssignCoupon =
  (coupon, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/homai/coupons/add?apiVersion=${Config.API_VERSION}`;
    let params = {
      addCouponRequest: {
        coupon_code: coupon,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_ASSIGN_COUPON,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartCoupon =
  (props, coupon, removeCoupon, callbackError, callbackSuccess) =>
  async dispatch => {
    const { accessToken, storeCode } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/coupon?apiVersion=${Config.API_VERSION}`;
    let params = {
      couponRequest: {
        coupon_code: coupon,
        remove: removeCoupon,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_COUPON,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartCouponHD =
  (props, coupon, removeCoupon, callbackError, callbackSuccess) =>
  async dispatch => {
    const { accessToken, storeCode } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/hispamercoupon?apiVersion=${Config.API_VERSION}`;
    let params = {
      couponRequest: {
        coupon_code: coupon,
        remove: removeCoupon,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_COUPON_HISPAMER,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartOrder =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      cardCVV,
      cardDefault,
      cardExpireDate,
      cardHolder,
      cardNumber,
      cardSelected,
    } = props;
    const cardId = cardSelected !== '0' ? cardSelected : '';
    const expMonth = cardExpireDate.substring(0, 2);
    const expYear = cardExpireDate.substring(3, cardExpireDate.length);
    const number = cardNumber.replace(/ /g, '');
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/order?apiVersion=${Config.API_VERSION}`;
    let params = {
      paymentMethodRequest: {
        payment_card: {
          card_id: cardId,
          token: '',
          last4: '',
          name: cardHolder,
          type: '',
          number: number,
          exp_month: expMonth,
          exp_year: expYear,
          cvc: cardCVV,
        },
        save_card: cardDefault, // false: User selected an address created || true: User selected the checkBox to show the form
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_ORDER,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCardShipping =
  (balance, card_number, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/giftcard/use?apiVersion=${Config.API_VERSION}`;
    let params = {
      cardInfo: {
        balance: balance,
        card_number: card_number,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_GIFT,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartPayment =
  (props, checkAuth, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      cardCVV,
      cardDefault,
      cardExpireDate,
      cardHolder,
      cardNumber,
      cardSelected,
      password,
      rewardsCurrentSelection,
    } = props;
    const cardId = cardSelected !== '0' ? cardSelected : '';
    const expMonth = cardExpireDate.substring(0, 2);
    const expYear = cardExpireDate.substring(3, cardExpireDate.length);
    const number = cardNumber.replace(/ /g, '');
    const rewardsIdSelected = rewardsCurrentSelection?.length
      ? rewardsCurrentSelection?.map(reward => reward?.id)
      : [];

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/payment?apiVersion=${Config.API_VERSION}`;
    let params = {
      paymentMethodRequest: {
        payment_card: {
          card_id: cardId,
          token: '',
          last4: '',
          name: cardHolder,
          type: '',
          number: number,
          exp_month: expMonth,
          exp_year: expYear,
          cvc: cardCVV,
        },
        save_card: cardDefault, // false: User selected an address created || true: User selected the checkBox to show the form
        auth: password, // Password of the user account when TouchID is not supported
        auth_req: checkAuth, // True: check 'auth' field | False: not check 'auth' field
        reward_ids: rewardsIdSelected, // Rewards selected by the user
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_PAYMENT,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartProducts =
  (props, products, reCalculateCart, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/products?apiVersion=${Config.API_VERSION}`;
    let params = {
      productItemRequestList: {
        items: products,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    if (reCalculateCart) {
      url += '&fw=list';
    }

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_PRODUCTS,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartProductsRemove =
  (props, products, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/products/remove?apiVersion=${Config.API_VERSION}`;

    let params = {
      itemsIds: products,
    };

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_PRODUCTS_REMOVE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartProductsRemoveAll =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/products/removeAll?apiVersion=${Config.API_VERSION}`;

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_PRODUCTS_REMOVE_ALL,
        POST,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCartShipping =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      address,
      addressSelected,
      city,
      comments,
      name,
      namePickupOrder,
      phone,
      pickupPointsSelect,
      postalCode,
      province,
      safeAddress,
      scheduleHours,
      shippingMethod,
      shop,
      surname,
      door,
      floor,
      number,
      dataTaquillaSelect,
    } = props;

    // If 'delivery' => address_id of the selected address or '0' if user select checkbox for NewAddress |
    // If 'pickup'   => shop_id of the selected shop
    let selectedId = '';

    if (Shipping.PICKUP === shippingMethod) {
      selectedId = shop;
    } else if (Shipping.DELIVERY === shippingMethod) {
      selectedId = addressSelected;
    } else if (Shipping.PICKUPPOINTS === shippingMethod) {
      selectedId = pickupPointsSelect;
    } else if (Shipping.TAQUILLAS === shippingMethod) {
      selectedId = dataTaquillaSelect;
    }

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/shipping?apiVersion=${Config.API_VERSION}`;
    let params = {
      shippingMethodRequest: {
        method: shippingMethod, // Shipping method selected => delivery | pickup
        selected_id: selectedId,
        new_address: {
          address_id: '',
          firstname: name,
          lastname: surname,
          street: address,
          city: city,
          postcode: postalCode,
          region: province,
          region_label: '',
          telephone: phone,
          door: door,
          floor: floor,
          number: number,
          country_id: 'es',
          is_default_billing: false,
          is_default_shipping: false,
        },
        timeslot_booking: {
          timeslot_id: scheduleHours?.id || '',
          book_date: scheduleHours?.date || '',
        },
        pickup_name: namePickupOrder, // Person name that pickup the order
        comments: comments,
        save_new_address: safeAddress,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CART_SHIPPING,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerAddress =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      address,
      city,
      isDefaultBilling,
      isDefaultShipping,
      name,
      phone,
      postalCode,
      provinceLabel,
      provinceValue,
      surname,
      door,
      number,
      floor,
    } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/addresses?apiVersion=${Config.API_VERSION}`;
    let params = {
      address: {
        address_id: '',
        firstname: name,
        lastname: surname,
        street: address,
        city: city,
        postcode: postalCode,
        region_label: provinceLabel,
        region: provinceValue,
        telephone: phone,
        country_id: 'ES',
        is_default_billing: isDefaultBilling,
        is_default_shipping: isDefaultShipping,
        number: number,
        floor: floor,
        door: door,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_ADDRESS,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerCancelOrder =
  (props, orderId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/cancelorder/${orderId}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_CANCEL_ORDER,
        POST,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerCodeResend =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { codeId } = props;

    const { storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/code/resend/${codeId}?apiVersion=${Config.API_VERSION}`;

    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_CODE_RESEND,
        POST,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerCard =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      cardExpireDate,
      cardHolder,
      cardNumber,
      cardCVV,
      paymentServiceProvider,
      idUser,
      tokenUser,
    } = props;
    const expMonth = cardExpireDate.substring(0, 2);
    const expYear = cardExpireDate.substring(3, cardExpireDate.length);
    const number = cardNumber.replace(/ /g, '');

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/cards?apiVersion=${Config.API_VERSION}`;
    let params = '';

    if (paymentServiceProvider === configMethodPay.paytpv) {
      params = {
        card: {
          paytpv_id_user: idUser,
          token: tokenUser,
        },
      };
    } else {
      params = {
        card: {
          card_id: '',
          token: '',
          last4: '',
          name: cardHolder,
          type: '',
          number: number,
          exp_month: expMonth,
          exp_year: expYear,
          cvc: cardCVV,
        },
      };
    }
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_CARDS,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerContact =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const {
      accessToken,
      email,
      message,
      name,
      option,
      option2,
      phone,
      surname,
      checkBoxTerms,
    } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/contact?apiVersion=${Config.API_VERSION}`;

    let acceptPolitics = 0;
    if (accessToken && accessToken.length > 0) {
      acceptPolitics = 2;
    } else if (checkBoxTerms) {
      acceptPolitics = 1;
    }

    let params = {
      contactRequest: {
        firstname: name,
        lastname: surname,
        email: email,
        telephone: phone,
        incidence: option,
        reason: option2,
        message: message,
        accept_politics: acceptPolitics,
      },
    };
    let config = {};

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_CONTACT,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerDeliverZone =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      postalCode,
      storeCodeId,
      storeDescription,
      defaultPickupShop,
      defaultTaquillaShop,
    } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/deliveryzone?apiVersion=${Config.API_VERSION}`;
    let params = {
      deliveryZone: {
        id: storeCodeId,
        description: storeDescription,
        store_code: storeCode,
        pickup_shop_id: defaultPickupShop,
        taquilla_shop_id: defaultTaquillaShop,
        postcode: postalCode,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_DELIVERY_ZONE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerGiftCardAdd =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { cardNumber } = props;
    const number = cardNumber.replace(/ /g, '');
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/addgiftcard`;
    let params = {
      giftCardRequest: {
        card_number: parseInt(number),
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_GIFT_CARD_ADD,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerModalAlerts =
  (id, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { checkBoxTerms } = getState().ModalAlertsReducer;
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/modal-alert/${id}/execute?apiVersion=${Config.API_VERSION}`;
    let params = {
      modalAlertExecutionRequest: {
        block: checkBoxTerms,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_MODAL_ALERTS,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerReOrder =
  (props, incrementId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/reorder/${incrementId}?fw=list&apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_REORDER,
        POST,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerReOrderTicket =
  (entityId, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/reorderticket/${entityId}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_CUSTOMER_REORDER_TICKET,
        POST,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postDigitalTicketAdd =
  (ticketId, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/addticket`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    let params = {
      digitalTicketRequest: {
        ticket_id: ticketId,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_DIGITAL_TICKET_ADD,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postDinoTurn =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { x360StoreCode } = getState().UserExtraInfoReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/dinoturn?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    let params = {
      dinoturn: {
        shop_code: x360StoreCode,
        section_id: props && props.section_id ? props.section_id : null,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_DINO_TURN,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postFastPassBook =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const { accessToken, storeCode, scheduleHours, schedulePeople } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/fastpass/book?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    let params = {
      timeslotBookRequest: {
        timeslot_id: scheduleHours.id,
        people: schedulePeople,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_FAST_PASS_BOOK,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postDinoBPBurn =
  (props, burnValue, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let burn = burnValue ? 1 : 0;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/dinobp/burn/${burn}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    let params = {};

    return dispatch(
      launchAsyncTask(
        Tags.POST_DINO_BP_BURN,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postDinoBPCardRemove =
  (props, cardId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/removebpcard?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    let params = {
      bpCard: {
        bp_card_id: cardId,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_DINO_BP_CARD_REMOVE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postDinoBPLogin =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { cardNumber, username, password } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/dinobp/login?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    let params = {
      bpLoginRequest: {
        card: cardNumber,
        username: username,
        password: password,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_DINO_BP_LOGIN,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postDinoBPLoginRemove =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/dinobp/remove?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    let params = {};

    return dispatch(
      launchAsyncTask(
        Tags.POST_DINO_BP_LOGIN_REMOVE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postLoginCustomerCheck =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    console.log('=== postLoginCustomerCheck START ===');
    console.log('Props received:', props);
    console.log('Username:', props.username);
    console.log('Phone:', props.phone);
    console.log('StoreCode:', props.storeCode);
    console.log('PhoneCode:', props.phoneCode);
    
    // Проверяем URL для авторизации
    console.log('=== URL DEBUG for Authorization in API ===');
    console.log('Config.BASE_URL:', Config.BASE_URL);
    console.log('Config.APP_END_POINT:', Config.APP_END_POINT);
    console.log('Config.APP_ACCESS_TOKEN_ANONIMOUS:', Config.APP_ACCESS_TOKEN_ANONIMOUS);
    
    // Получаем текущее состояние store для проверки baseUrl
    const state = getState();
    console.log('Current store state AppReducer:', state?.AppReducer);
    console.log('Current baseUrl from store:', state?.AppReducer?.url);
    console.log('Current imagesBaseHost from store:', state?.AppReducer?.imagesBaseHost);
    console.log('Current iconsBaseHost from store:', state?.AppReducer?.iconsBaseHost);
    
    const { username, phone, storeCode, phoneCode } = props;
    let store = getStoreCode(storeCode);
    console.log('Store code resolved:', store);
    
    let url = `/rest/${store}/app/V1/customer/check?apiVersion=${Config.API_VERSION}`;
    console.log('Final URL:', url);
    console.log('Config.API_VERSION:', Config.API_VERSION);

    let config = {};
    let params = {
      checkCustomerRequest: {
        phone_country: phoneCode,
        email: username,
        phone: phone,
      },
    };
    
    console.log('Request config:', config);
    console.log('Request params:', params);
    console.log('CallbackError:', callbackError);
    console.log('CallbackSuccess:', callbackSuccess);

    console.log('=== Calling launchAsyncTask ===');
    console.log('=== About to return dispatch ===');
    
    const result = dispatch(
      launchAsyncTask(
        Tags.POST_LOGIN_CUSTOMER_CHECK,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
    
    console.log('=== dispatch result:', result);
    return result;
  };

export const postLogin =
  (props, callbackError, callbackSuccess) => async dispatch => {
    const {
      username,
      phone,
      password,
      postalCode,
      matched,
      defaultPickupShop,
      storeCode,
      phoneCode,
    } = props;
    let store = getStoreCode(storeCode);
    let url = matched
      ? `/rest/${store}/app/V1/customer/login?postcode=${postalCode}&shop=${defaultPickupShop}&apiVersion=${Config.API_VERSION}`
      : `/rest/${store}/app/V1/customer/login?shop=${defaultPickupShop}&apiVersion=${Config.API_VERSION}`;

    let config = {};

    const model = getInfoMobile();

    let params = {
      customerLoginRequest: {
        username: username,
        phone_country: phoneCode,
        phone: phone,
        password: password,
        deviceInfo: {
          os: Platform.OS,
          model: model,
          phone: await DeviceInfo.getUniqueId(),
        },
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_LOGIN,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postLoginResendEmail =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { phone, username } = getState().LoginReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/login/resendemail`;

    let config = {};

    let params = {
      customerEmailRequest: {
        email: username,
        phone: phone,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_LOGIN,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postLoginEmail =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { username, phone, phoneCode } = getState().LoginReducer;

    const { codeId, pincode } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/login/email?apiVersion=${Config.API_VERSION}`;

    let config = {};

    const model = getInfoMobile();

    let params = {
      customerLoginCodeRequest: {
        code: pincode,
        code_id: codeId,
        phone_country: phoneCode,
        username: username,
        phone: phone,
        deviceInfo: {
          os: Platform.OS,
          model: model,
          phone: await DeviceInfo.getUniqueId(),
        },
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_LOGIN_SMS,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postLoginSms =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { username, phone, phoneCode } = getState().LoginReducer;

    const { codeId, pincode } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/login/sms?apiVersion=${Config.API_VERSION}`;

    let config = {};

    const model = getInfoMobile();

    let params = {
      customerLoginCodeRequest: {
        code: pincode,
        code_id: codeId,
        phone_country: phoneCode,
        username: username,
        phone: phone,
        deviceInfo: {
          os: Platform.OS,
          model: model,
          phone: await DeviceInfo.getUniqueId(),
        },
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_LOGIN_SMS,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postLoginToken =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;

    const { hash, user } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/login/token?apiVersion=${Config.API_VERSION}`;

    let config = {};

    const model = getInfoMobile();

    let params = {
      customerLoginTokenRequest: {
        hash: hash,
        user: user,
        deviceInfo: {
          os: Platform.OS,
          model: model,
          phone: await DeviceInfo.getUniqueId(),
        },
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_LOGIN_TOKEN,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postCustomerPushNotification =
  (phoneId, tokenPush, accessToken, callbackError, callbackSuccess) =>
  async dispatch => {
    let url = '/rest/app/V1/customer/pushnotification';
    let params = {
      pushNotificationRequest: {
        phone_id: phoneId,
        token: tokenPush,
        device: Platform.OS === 'ios' ? 'ios' : 'android',
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    /*if (accessToken){

    url = '/rest/app/V1/customer/pushnotification_logged';

    config = {
      headers: {
        'Authorization': 'Bearer ' + accessToken,
        'Content-Type': 'application/json'
      }
    }
  }*/

    return dispatch(
      launchAsyncTask(
        Tags.POST_PUSH_NOTIFICATION,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postRatingPurchase =
  (props, entityId, questionResults, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { checkBoxRate, comments, dataRating } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/digitalticketrating/${entityId}`;
    let params = {
      questionResultList: {
        questionResults: questionResults,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_RATING_PURCHASE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postRegister =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { sopladeraPostcode, blackFridayStore } = getState().AppReducer;
    const {
      address,
      birthDate,
      city,
      checkBoxAnalysis,
      checkBoxNews,
      checkBoxTerms,
      email,
      name,
      password,
      phone,
      province,
      surname,
      phoneCode,
    } = getState().RegisterReducer;
    const { postalCode, shopCodeId, storeCode } = getState().UserReducer;
    const { sopladeraRealPostcode, defaultPickupShop } =
      getState().UserExtraInfoReducer;

    const { pincode, codeId } = props;

    const model = getInfoMobile();

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/register`;
    let config = {};
    let params = {
      customerRegisterRequest: {
        code_id: codeId,
        code: pincode ? pincode : '',
        firstname: (name || '').trim(),
        lastname: (surname || '').trim(),
        email: (email || '').trim(),
        phone: (phone || '').trim(),
        dob: (birthDate || '').trim(),
        password: (password || '').trim(),
        confirm_password: (password || '').trim(),
        street: (address || '').trim(),
        city: (city || '').trim(),
        postcode:
          sopladeraPostcode === postalCode || blackFridayStore
            ? (sopladeraRealPostcode || '').trim()
            : (postalCode || '').trim(),
        region: province,
        subscribe: checkBoxNews,
        accept_analysis: checkBoxAnalysis,
        accept_politics: checkBoxTerms,
        default_pickup_shop: shopCodeId,
        delivery_zone_id: defaultPickupShop,
        phone_country: phoneCode,
        deviceInfo: {
          os: Platform.OS,
          model: model,
          phone: await DeviceInfo.getUniqueId(),
        },
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_REGISTER,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postRememberPassword =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { phone, username, phoneCode } = getState().LoginReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/recoverpassword?apiVersion=${Config.API_VERSION}`;
    let config = {};

    const model = getInfoMobile();
    let params = {
      customerLoginCodeRequest: {
        email: username ? encodeURIComponent(username) : null,
        phone: phone ? encodeURIComponent(phone) : null,
        phone_country: phoneCode,
        deviceInfo: {
          os: Platform.OS,
          model: model,
          phone: await DeviceInfo.getUniqueId(),
        },
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_REMEMBER_PASSWORD,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postScheduleReservationCancel =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { scheduleReservation } = props;
    const { id } = scheduleReservation;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/timeslots/release?booking_id=${id}&apiVersion=${Config.API_VERSION}`;
    let params = {};
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_SCHEDULE_RESERVATION_CANCEL,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postScheduleReservationStart =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { scheduleSelect } = props;
    const { id, date } = scheduleSelect;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/timeslots/book?apiVersion=${Config.API_VERSION}`;
    let params = {
      timeslotBookRequest: {
        timeslot_id: id,
        book_date: date,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_SCHEDULE_RESERVATION_START,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postShippingRating =
  (id, isTicket, questionResults, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { storeCode, accessToken } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/shippingrating/${id}/${
      isTicket ? 1 : 2
    }?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    let params = {
      questionResultList: {
        questionResults: questionResults,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_SHIPPING_RATING,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postInvoice =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      address,
      city,
      dni,
      email,
      isNew,
      name,
      online,
      phone,
      postalCode,
      purchaseId,
    } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/invoice`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };
    let params = {
      invoiceForm: {
        order_id: purchaseId,
        online: online, // 0: From Digital Ticket | 1: From Order
        nif: dni,
        name: name,
        email: email,
        street: address,
        is_new: isNew,
        postcode: postalCode,
        city: city,
        phone: phone,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_INVOICE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postSponsorship =
  (props, accessToken, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { storeCode } = getState().UserReducer;
    const { email, name, message } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/sponsorship?apiVersion=${Config.API_VERSION}`;
    let params = {
      sponsorshipRequest: {
        name: name,
        email: email,
        message: message,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_SPONSORSHIP,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWalletApplyCardAmount =
  (cardsToApplyData, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/checkout/apply?apiVersion=${Config.API_VERSION}`;
    let params = {
      checkoutApplyCardRequest: {
        items: cardsToApplyData,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WALLET_APPLY_CARD_AMOUNT,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWalletRemoveCardAmount =
  (cardsToRemoveData, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/checkout/remove?apiVersion=${Config.API_VERSION}`;
    let params = {
      checkoutApplyCardRequest: {
        items: cardsToRemoveData,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WALLET_REMOVE_CARD_AMOUNT,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWalletAssignCard =
  (callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { cardId, cardNumber, cardType, password } = getState().WalletReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/card/assign?apiVersion=${Config.API_VERSION}`;
    let params = {
      card: {
        card_type: {
          code: cardType,
          id: cardId,
        },
        number: cardNumber,
        pin_code: password,
        accept_wallet_crm: true,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WALLET_CARD_ASSIGN,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWalletRemove =
  (props, cardNumber, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { cardId, cardType } = getState().WalletReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wallet/card/remove?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    let params = {
      card: {
        card_type: {
          code: cardType,
          id: cardId,
          name: null,
          active: null,
          image: null,
          description: null,
        },
        number: cardNumber,
        status_label: null,
        balance_amount: null,
        has_restrict: null,
        history: null,
        pin_code: 'probando',
        accept_wallet_crm: true,
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WALLET_REMOVE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListCreate =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { listName } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists?apiVersion=${Config.API_VERSION}`;
    let params = {
      wishlist: {
        name: listName,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_CREATE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListHDItemsCart =
  (props, items, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { listSelected } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/hiperdino/items/cart?wishlist_id=${listSelected}&apiVersion=${Config.API_VERSION}`;
    let params = {
      itemsRequest: items,
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_HD_ITEMS_CART,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListHDRetrieve =
  (props, items, targetList, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { listSelected } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/hiperdino/retrieve?hiperdino_id=${listSelected}&wishlist_id=${targetList}&fw=list&apiVersion=${Config.API_VERSION}`;
    let params = {
      itemsRequest: items,
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_HD_RETRIEVE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListItems =
  (props, items, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/items?apiVersion=${Config.API_VERSION}`;
    let params = {
      itemsRequest: {
        items: items,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_ITEMS,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListItemsCart =
  (props, items, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { listSelected } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/items/cart?wishlist_id=${listSelected}&fw=list&apiVersion=${Config.API_VERSION}`;
    let params = {
      itemsRequest: items,
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_ITEMS_CART,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListItemsRemove =
  (props, items, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/items/remove?apiVersion=${Config.API_VERSION}`;
    let params = {
      itemsRequest: items,
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_ITEMS_REMOVE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListShare =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { emailToShare, listSelected } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/share?apiVersion=${Config.API_VERSION}`;
    let params = {
      wishlistShareRequest: {
        wishlist_id: listSelected,
        email: emailToShare,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_SHARE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListSubscribe =
  (props, wishlistId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { optionDaySelected, optionSubscribeSelect } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/subscribe?apiVersion=${Config.API_VERSION}`;
    let params = {
      wishlistSubscribeRequest: {
        wishlist_id: wishlistId,
        freq: optionDaySelected,
        next: optionSubscribeSelect,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_SUBSCRIBE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postWishListUnsubscribe =
  (props, wishlistId, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/wishlists/unsubscribe?apiVersion=${Config.API_VERSION}`;
    let params = {
      wishlistSubscribeRequest: {
        wishlist_id: wishlistId,
        freq: '',
        next: '',
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_WISHLIST_UNSUBSCRIBE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postRegisterCodeForRaffle =
  (code, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/anniversary2020/registerParticipation?apiVersion=${Config.API_VERSION}`;
    let params = {
      rasca_code: code,
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_ASSOCIATE_TO_RAFFLE,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postRgpdUserForm =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);
    const url = `/rest/${store}/app/V1/anniversary2020/customer/rgpd?apiVersion=${Config.API_VERSION}`;

    const { dni, phone, island } = props;
    const params = {
      taxvat: dni,
      phone,
      island: island?.value,
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_RGPD_REGISTER,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const postScratchParticipation =
  (participation_id, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const store = getStoreCode(storeCode);
    const url = `/rest/${store}/app/V1/anniversary2020/scratch?apiVersion=${Config.API_VERSION}`;

    const params = {
      rasca_code: participation_id,
    };

    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.POST_SCRATCH_PARTICIPATION,
        POST,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };
/** *** **/
/** PUT **/
/** *** **/
export const putAlertsRead =
  (id, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/alert/read/${id}?apiVersion=${Config.API_VERSION}`;
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.PUT_ALERTS_READ,
        PUT,
        url,
        config,
        null,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const putCartProducts =
  (props, products, reCalculateCart, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/cart/products?apiVersion=${Config.API_VERSION}`;
    let params = {
      productItemRequestList: {
        items: products,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    if (reCalculateCart) {
      url += '&fw=list';
    }

    return dispatch(
      launchAsyncTask(
        Tags.PUT_CART_PRODUCTS,
        PUT,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const putCustomerAddress =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const {
      address,
      addressId,
      city,
      isDefaultBilling,
      isDefaultShipping,
      name,
      phone,
      postalCode,
      provinceLabel,
      provinceValue,
      surname,
      door,
      number,
      floor,
    } = props;
    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/addresses?apiVersion=${Config.API_VERSION}`;
    let params = {
      address: {
        address_id: addressId,
        firstname: name,
        lastname: surname,
        street: address,
        city: city,
        postcode: postalCode,
        region_label: provinceLabel,
        region: provinceValue,
        telephone: phone,
        country_id: 'ES',
        is_default_billing: isDefaultBilling,
        is_default_shipping: isDefaultShipping,
        number: number,
        floor: floor,
        door: door,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.PUT_CUSTOMER_ADDRESS,
        PUT,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const putCustomerInfo =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { email, phone, name, password, surname, phoneCode } =
      getState().AccessDataReducer;
    const { pincode, codeId, checkoutPassword } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/info?apiVersion=${Config.API_VERSION}`;
    let params = {
      customerInfo: {
        firstname: name,
        lastname: surname,
        email: email,
        phone: phone,
        code: pincode || '',
        code_id: codeId || '',
        phone_country: phoneCode,
        current_password: password || checkoutPassword,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.PUT_CUSTOMER_INFO,
        PUT,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const putCustomerNewPassword =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { password, passwordNew, passwordNewRepeat } =
      getState().AccessDataReducer;
    const { pincode, codeId } = props;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/password?apiVersion=${Config.API_VERSION}`;
    let params = {
      customerPassword: {
        code: pincode,
        code_id: codeId,
        current_password: password || '',
        new_password: passwordNew,
        confirm_new_password: passwordNewRepeat,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.PUT_CUSTOMER_PASSWORD,
        PUT,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const putCustomerExtraInfo =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    const {
      criteriaValue,
      defaultPickupShop,
      newsletters,
      notifications,
      offers,
      sopladeraRealPostcode,
      buyingForPostcode,
      dni,
      phone,
      idIslandSelect,
      acceptAnniversary2020,
      acceptAnalysis,
      acceptLocation,
      sendDinoTurnPush,
      onlyDigitalTicket,
      x360StoreCode,
      acceptPolitics,
      acceptWifi,
    } = props;

    let receiveNewsletters = '';
    let receiveNotifications = '';
    let receiveOffers = '';

    if (newsletters !== undefined && newsletters !== null) {
      receiveNewsletters = newsletters && newsletters === true ? '1' : '0';
    }

    if (notifications !== undefined && notifications !== null) {
      receiveNotifications =
        notifications && notifications === true ? '1' : '0';
    }

    if (offers !== undefined && offers !== null) {
      receiveOffers = offers && offers === true ? '1' : '0';
    }

    const changeOnlyDigitalTicket =
      onlyDigitalTicket && onlyDigitalTicket === true ? '1' : '0';
    const changeSendDinoTurnPush =
      sendDinoTurnPush && sendDinoTurnPush === true ? '1' : '0';

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/extrainfo?apiVersion=${Config.API_VERSION}`;
    let params = {
      customerInfo: {
        accept_analysis:
          typeof acceptAnalysis === 'boolean' ? acceptAnalysis : null,
        accept_location:
          typeof acceptLocation === 'boolean' ? acceptLocation : null,
        only_digital_ticket:
          typeof onlyDigitalTicket === 'boolean'
            ? changeOnlyDigitalTicket
            : null,
        send_dinoturn_push:
          typeof sendDinoTurnPush === 'boolean' ? changeSendDinoTurnPush : null,
        x360_store_code: x360StoreCode ? x360StoreCode : null,
        default_pickup_shop: defaultPickupShop ? defaultPickupShop : null,
        product_replace: criteriaValue ? criteriaValue : null,
        accept_politics:
          typeof acceptPolitics === 'boolean' ? acceptPolitics : null,
        accept_wifi: typeof acceptWifi === 'boolean' ? acceptWifi : null,
        receive_newsletter: receiveNewsletters ? receiveNewsletters : null,
        receive_notifications: receiveNotifications
          ? receiveNotifications
          : null,
        receive_offers: receiveOffers ? receiveOffers : null,
        sopladera_real_postcode: sopladeraRealPostcode
          ? sopladeraRealPostcode
          : null,
        buying_for_postcode: buyingForPostcode ? buyingForPostcode : null,
        customer_island: idIslandSelect ? idIslandSelect : null,
        customer_telephone: phone ? phone : null,
        dni: dni ? dni : null,
        accept_anniversary2020:
          acceptAnniversary2020 !== null ? acceptAnniversary2020 : null,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.PUT_CUSTOMER_EXTRA_INFO,
        PUT,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const putCustomerSecurity =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { fingerPrintActive, rememberActiveSession, twoStepVerification } =
      getState().SecurityReducer;
    const { password } = getState().CheckoutReducer;
    const { passwordRememberLogin } = getState().LoginRememberReducer;

    let store = getStoreCode(storeCode);
    let url = `/rest/${store}/app/V1/customer/security?apiVersion=${Config.API_VERSION}`;
    let params = {
      customerSecurity: {
        code: props?.pincode || null,
        code_id: props?.codeId || null,
        finger_print_active: fingerPrintActive,
        two_step_verification: twoStepVerification,
        remember_active_session: rememberActiveSession,
        password: passwordRememberLogin || password,
      },
    };
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.PUT_CUSTOMER_SECURITY,
        PUT,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

export const putRenewScheduleReservation =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;
    const { scheduleReservation } = props;
    const { id } = scheduleReservation;
    let store = getStoreCode(storeCode);
            let url = `/rest/${store}/app/V1/timeslots/renew?booking_id=${id}&apiVersion=${Config.API_VERSION}`;
    let params = {};
    let config = {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json',
      },
    };

    return dispatch(
      launchAsyncTask(
        Tags.PUT_RENEW_SCHEDULE_RESERVATION,
        PUT,
        url,
        config,
        params,
        callbackError,
        callbackSuccess,
      ),
    );
  };

/** *************** **/
/** PRIVATE METHODS **/
/** *************** **/
export const getStoreCode = userStoreCode => {
  const defaultStoreCode = Config.DEFAULT_STORE_CODE;
  console.log('=== getStoreCode DEBUG ===');
  console.log('userStoreCode:', userStoreCode);
  console.log('Config.DEFAULT_STORE_CODE:', Config.DEFAULT_STORE_CODE);
  console.log('defaultStoreCode:', defaultStoreCode);
  const result = userStoreCode ? userStoreCode : defaultStoreCode;
  console.log('getStoreCode result:', result);
  return result;
};

export const getInfoMobile = getValues => {
  const brand = DeviceInfo.getBrand();
  const model = DeviceInfo.getModel();
  const systemVersion = DeviceInfo.getSystemVersion();

  if (getValues) return { brand, model, systemVersion };

  return `${brand} || ${model} || ${systemVersion}`;
};

export const launchAsyncTask =
  (tag, verb, url, config, params, callbackError, callbackSuccess) =>
  async (dispatch, getState) => {
    console.log('=== launchAsyncTask START ===');
    console.log('Tag:', tag);
    console.log('Verb:', verb);
    console.log('URL:', url);
    console.log('Config:', config);
    console.log('Params:', params);
    console.log('CallbackError:', callbackError);
    console.log('CallbackSuccess:', callbackSuccess);

    // console.log('=== ENV VARIABLES CHECK ===');
    // console.log('Config object:', Config);
    // console.log('All Config keys:', Object.keys(Config));
    const baseUrl = getState().AppReducer.url;
    let response = null;
    let httpClient = axios.create();
    
    console.log('=== launchAsyncTask httpClient created ===');
    console.log('baseUrl from store:', baseUrl);
    console.log('Config.BASE_URL:', Config.BASE_URL);
    console.log('Config.APP_ACCESS_TOKEN_ANONIMOUS:', Config.APP_ACCESS_TOKEN_ANONIMOUS);

    // console.log('=== launchAsyncTask DEBUG ===');
    // console.log('tag:', tag);
    // console.log('verb:', verb);
    // console.log('url:', url);
    // console.log('baseUrl from store:', baseUrl);
    // console.log('Config.BASE_URL:', Config.BASE_URL);
    // console.log('Config.APP_ACCESS_TOKEN_ANONIMOUS:', Config.APP_ACCESS_TOKEN_ANONIMOUS);

    if (
      tag === Tags.GET_URL ||
      tag === Tags.GET_API_VERSION ||
      tag === Tags.GET_GLOBAL_CONFIG ||
      tag === Tags.GET_CUSTOMER_EXTRA_INFO
    ) {
      httpClient.defaults.timeout = 10000;
    } else {
      // Устанавливаем таймаут для всех остальных запросов
      httpClient.defaults.timeout = 30000;
    }

    if (
      !config?.headers?.Authorization ||
      config?.headers?.Authorization === 'Bearer '
    ) {
      config.headers = {
        ...config?.headers,
        Authorization: 'Bearer ' + Config.APP_ACCESS_TOKEN_ANONIMOUS,
        'Content-Type': 'application/json',
      };
    }

    // Дополнительное логирование для отладки
    console.log('=== baseURL DEBUG ===');
    console.log('tag:', tag);
    console.log('baseUrl from store:', baseUrl);
    console.log('Config.BASE_URL:', Config.BASE_URL);
    console.log('baseUrl type:', typeof baseUrl);
    console.log('baseUrl length:', baseUrl ? baseUrl.length : 'undefined');

    if (tag === Tags.GET_URL || tag === Tags.GET_API_VERSION || tag === Tags.GET_GLOBAL_CONFIG) {
      httpClient.defaults.baseURL = Config.BASE_URL;
      console.log('Setting baseURL for', tag, 'to:', Config.BASE_URL);
    } else if (tag === Tags.GET_WIFI_URL_CONFIRMATION) {
      const { url } = getState().WifiReducer;
      httpClient.defaults.baseURL = url;
      console.log('httpClient.defaults.baseURL', httpClient.defaults.baseURL);
    } else {
      // Fallback на Config.BASE_URL если baseUrl из store пустой
      const finalBaseUrl = baseUrl || Config.BASE_URL;
      httpClient.defaults.baseURL = finalBaseUrl;
      console.log('Setting baseURL to store value:', baseUrl);
      console.log('Using fallback baseURL:', finalBaseUrl);
    }
    
    console.log('=== launchAsyncTask baseURL set ===');
    console.log('Final baseURL:', httpClient.defaults.baseURL);
    console.log('Final URL will be:', httpClient.defaults.baseURL + url);

   

    // console.log(verb, '========== huy verb', httpClient, url, config, params)

    if (verb === DEL) {
      try {
        const result = await httpClient.delete(url, config);
        response = result;
      } catch (error) {
        // Обрабатываем таймаут
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
          console.log('=== Request timeout detected ===');
          response = { 
            status: 408, 
            data: { 
              code: -1, 
              message: 'Request timeout' 
            } 
          };
        } else {
          response = error.response;
        }
      }
    }

    if (verb === GET) {
      console.log('=== GET request DEBUG ===');
      console.log('Making GET request to:', httpClient.defaults.baseURL + url);
      console.log('With config:', config);
      console.log('Tag:', tag);
      console.log('URL:', url);
      console.log('About to execute httpClient.get...');
      
      try {
        console.log('Executing httpClient.get for tag:', tag);
        const result = await httpClient.get(url, config);
        console.log('GET request successful for tag:', tag, 'response:', result);
        response = result;
      } catch (error) {
        console.log('GET request failed for tag:', tag, 'to', url, 'error:', error);
        console.log('Error response:', error.response);
        console.log('Error message:', error.message);
        
        // Обрабатываем таймаут
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
          console.log('=== Request timeout detected ===');
          response = { 
            status: 408, 
            data: { 
              code: -1, 
              message: 'Request timeout' 
            } 
          };
        } else {
          response = error.response;
        }
      }
    }

    if (verb === POST) {
      console.log('=== POST request DEBUG ===');
      console.log('Making POST request to:', httpClient.defaults.baseURL + url);
      console.log('With config:', config);
      console.log('With params:', params);
      console.log('Tag:', tag);
      console.log('URL:', url);
      console.log('About to execute httpClient.post...');
      
      try {
        console.log('Executing httpClient.post for tag:', tag);
        const result = await httpClient.post(url, params, config);
        console.log('POST request successful for tag:', tag, 'response:', result);
        response = result;
      } catch (error) {
        console.log('POST request failed for tag:', tag, 'to', url, 'error:', error);
        console.log('Error response:', error.response);
        console.log('Error message:', error.message);
        console.log('Error status:', error.response?.status);
        console.log('Error data:', error.response?.data);
        
        // Обрабатываем таймаут
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
          console.log('=== Request timeout detected ===');
          response = { 
            status: 408, 
            data: { 
              code: -1, 
              message: 'Request timeout' 
            } 
          };
        } else {
          response = error.response;
        }
      }
    }

    if (verb === PUT) {
      try {
        const result = await httpClient.put(url, params, config);
        response = result;
      } catch (error) {
        // Обрабатываем таймаут
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
          console.log('=== Request timeout detected ===');
          response = { 
            status: 408, 
            data: { 
              code: -1, 
              message: 'Request timeout' 
            } 
          };
        } else {
          response = error.response;
        }
      }
    }

    console.log('=== launchAsyncTask end DEBUG ===');
    console.log('Tag:', tag);
    console.log('Response:', response);
    console.log('Response status:', response?.status);
    console.log('Response data:', response?.data);
    console.log('About to dispatch onResponse...');

    console.log('=== Dispatching onResponse ===');
    dispatch(onResponse(tag, response, callbackError, callbackSuccess));
    console.log('=== onResponse dispatched ===');
    
    console.log('=== launchAsyncTask COMPLETED ===');
    console.log('Tag:', tag, 'completed successfully');
  };

export const onResponse =
  (tag, response, callbackError, callbackSuccess) => async dispatch => {
    console.log('=== onResponse DEBUG START ===');
    console.log('TAG: ', tag, ' | Response: ', response);
    console.log('callbackError:', callbackError);
    console.log('callbackSuccess:', callbackSuccess);

    // Проверяем, что callback'и существуют
    if (!callbackError || !callbackSuccess) {
      console.log('=== Callbacks are undefined, cannot proceed ===');
      return;
    }
    
    console.log('=== Callbacks are valid, proceeding ===');

    if (response === undefined || response === null) {
      console.log('=== Response is null/undefined ===');
      if (
        tag === Tags.POST_LOGIN_CUSTOMER_CHECK ||
        tag === Tags.GET_URL ||
        tag === Tags.GET_API_VERSION ||
        tag === Tags.GET_GLOBAL_CONFIG ||
        tag === Tags.GET_CUSTOMER_EXTRA_INFO
      ) {
        console.log('=== Calling callbackError for null response ===');
        console.log('=== About to call callbackError for null response ===');
        callbackError(tag, { status: '408', data: { code: -1, message: 'No response received' } });
        console.log('=== callbackError for null response called ===');
      }

      return;
    }

    console.log('=== Response received, status:', response.status);
    console.log('=== Response data:', response.data);

    // Проверяем, есть ли status in response
    if (response.status === undefined || response.status === null) {
      console.log('=== Response status is undefined/null, treating as error ===');
      console.log('=== About to call callbackError for invalid response format ===');
      callbackError(tag, { status: '408', data: { code: -1, message: 'Invalid response format' } });
      console.log('=== callbackError for invalid response format called ===');
      return;
    }

    switch (response.status) {
      case 200:
        console.log('=== Status 200 - calling callbackSuccess ===');
        console.log('=== About to call callbackSuccess ===');
        callbackSuccess(tag, response.data);
        console.log('=== callbackSuccess called ===');
        break;

      case 400:
        console.log('=== Status 400 - calling callbackError ===');
        console.log('=== About to call callbackError ===');
        callbackError(tag, response.data);
        console.log('=== callbackError called ===');
        break;

      case 408:
        console.log('=== Status 408 - Request timeout, calling callbackError ===');
        console.log('=== About to call callbackError ===');
        callbackError(tag, response.data);
        console.log('=== callbackError called ===');
        break;

      case 401:
        console.log('=== Status 401 - Invalid credentials, logging out ===');
        // callbackError(tag, response);

        if (isShowingAlert) {
          console.log('=== Alert already showing, returning ===');
          return;
        }

        // If this error occur starting the app (AppContainer) don't show the alert
        // TODO: Replace with useRoute hook or navigation state
        const currentScene = null; // Temporary fix - needs proper navigation state
        if (!currentScene) {
          console.log('=== No current scene, returning ===');
          return;
        }

        console.log('=== About to show session expire alert ===');
        isShowingAlert = true;
        DialogManager.singleAlertOneButton(
          strings('login.sessionExpireTitle'),
          strings('login.sessionExpireMessage'),
          () => {
            console.log('=== Session expire alert callback executed ===');
            isShowingAlert = false;
            Routing.route(Routing.user, { logout: true });
            // Routing.route(Routing.authScene, { type: 'reset', logout: true });
          },
        );
        console.log('=== Session expire alert shown ===');
        break;

      case 402:
        console.log('=== Status 402 - checking for invalidUsername ===');
        if (
          response.data &&
          response.data.error &&
          response.data.error === 'invalidUsername'
        ) {
          console.log('=== Invalid username detected, calling callbackSuccess ===');
          callbackSuccess(tag, response); // We don't give any clues about the invalid username
        }
        break;

      case 403:
        console.log('=== Status 403 - checking for passwordAlreadyRequested ===');
        if (
          response.data &&
          response.data.error &&
          response.data.error === 'passwordAlreadyRequested'
        ) {
          console.log('=== Password already requested, showing alert ===');
          DialogManager.singleAlert(
            strings('rememberPassword.passwordAlreadyRequested'),
          );
        }
        if (
          response.data &&
          response.data.response &&
          response.data.response.length > 0
        ) {
          console.log('=== Calling callbackError for 403 ===');
          // DialogManager.singleAlert(response.data.response);
          callbackError(tag, response);
        }
        break;

      case 404:
        console.log('=== Status 404 - calling callbackError ===');
        callbackError(tag, response);
        break;

      default:
        console.log('=== Default case - showing server500 alert ===');
        DialogManager.singleAlert(strings('error.server500'));
        break;
    }
    
    console.log('=== onResponse DEBUG END ===');
  };
