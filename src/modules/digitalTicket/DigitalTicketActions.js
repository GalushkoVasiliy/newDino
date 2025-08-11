import * as Types from './Types';
import TypesTrackingDelivery from  '../../modules/trackingDelivery/Types'
import moment from 'moment';

// Actions
import {setCartInfo} from 'modules/cart/CartActions';

// Managers
import {
  getTicketCreatedAt,
  getTicketEntityId,
  getTicketGrandTotal,
  getTicketId,
  getTicketInvoiceNumber,
  getTicketItems,
  getTicketPaymentMethod,
  getTicketShopIsRated,
  getTicketShopName,
  getTicketStatusLabel
} from 'modules/digitalTicket/managers/DigitalTicketManager';

// Resources
import {strings} from 'resources/locales/i18n';

// Services
import {
  getDigitalTicketById,
  getDigitalTickets,
  postDigitalTicketAdd,
  postCustomerReOrderTicket
} from 'services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import {getEntityId} from '../myAccount/giftCard/managers/GiftCardManager';
import {getDatePurchases, getPurchases} from '../../services/api/API';
import {getTicketPaymentMethods} from './managers/DigitalTicketManager';
import Routing from '../../Routing';
import {getDeliveryCanShowMap} from '../myAccount/orders/OrdersActions';
import {apiGetShippingTracking, apiGetTrackingDelivery} from '../trackingDelivery/TrackingDeliveryActions';
import {analytics360} from "../../services/analytics/AnalyticsActions";
import TagsAnalytics from "../../services/analytics/TagsAnalytics";
import { hideLoader, showLoader } from '../globalLoader/redux';

export const apiGetDigitalTickets = () => async(dispatch) => {

  dispatch(setDigitalTicketState('isLoading', true));

  await dispatch(getDigitalTickets(
    (tag, response) => {
      if (__DEV__) console.log('apiGetDigitalTickets - Error: ', response);
      dispatch({ type: Types.GET_DIGITAL_TICKETS_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetDigitalTickets - Success: ', response);
      dispatch({
        type: Types.GET_DIGITAL_TICKETS_SUCCESS,
        payload: response
      });
    })
  );

  dispatch(setDigitalTicketState('isLoading', false));
};

export const apiGetDatePurchases = () => async(dispatch) => {

  dispatch(setDigitalTicketState('isLoading', true));

  await dispatch(getDatePurchases(
    (tag, response) => {
      if (__DEV__) console.log('apiGetPurchases - Error: ', response);
      dispatch({ type: Types.GET_DIGITAL_TICKETS_DATE_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetPurchases - Success: ', response);
      dispatch({
        type: Types.GET_DIGITAL_TICKETS_DATE_SUCCESS,
        payload: response
      });
    })
  );

  dispatch(setDigitalTicketState('isLoading', false));
};


export const apiGetPurchases = (startOfMonth, endOfMonth, showTab= true) => async(dispatch) => {

  //dispatch(setDigitalTicketState('isLoading', true));

  await dispatch(getPurchases(
    startOfMonth, endOfMonth,
    (tag, response) => {
      if (__DEV__) console.log('apiGetPurchases - Error: ', response);
      dispatch({ type: Types.GET_DIGITAL_TICKETS_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetPurchases - Success: ', response);

      const year   = moment(startOfMonth, "YYYY-MM-DD").format('YYYY');
      const months = moment(startOfMonth, "YYYY-MM-DD").format('MM');

      if (response.digital_tickets.length !== 0){
        dispatch({
          type: Types.GET_DIGITAL_TICKETS_SUCCESS,
          payload: {response, months, year, showTab }
        });
      }

    })
  );

  //dispatch(setDigitalTicketState('isLoading', false));
};

export const apiGetDigitalTicketById = (entityId) => async(dispatch) => {

  dispatch(setDigitalTicketState('isLoading', true));

  await dispatch(getDigitalTicketById(
    entityId,
    (tag, response) => {
      if (__DEV__) console.log('apiGetDigitalTicketById - Error: ', response);
      dispatch({ type: Types.GET_DIGITAL_TICKET_BY_ID_FAILED });
      dispatch(apiResponseError(tag, response));
      dispatch(setDigitalTicketState('isLoading', false));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetDigitalTicketById - Success: ', response);
      dispatch({
        type: Types.GET_DIGITAL_TICKET_BY_ID_SUCCESS,
        payload: response
      });

      dispatch(apiResponseSuccess(tag, response));

      let data = {
        id: getEntityId(response),
        shipping_address: response.shipping_address
      };

      dispatch({
        type: TypesTrackingDelivery.SET_ITEM_SELECT,
        payload: data
      });
    })
  );
};

export const apiPostDigitalTicketAdd = (ticketId) => async(dispatch) => {

  dispatch(setDigitalTicketState('isLoading', true));

  await dispatch(postDigitalTicketAdd(
    ticketId,
    (tag, response) => {
      if (__DEV__) console.log('apiPostDigitalTicketAdd - Error: ', response);
      dispatch({ type: Types.POST_DIGITAL_TICKET_ADD_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostDigitalTicketAdd - Success: ', response);
      dispatch({ type: Types.POST_DIGITAL_TICKET_ADD_SUCCESS });
      dispatch(apiResponseSuccess(tag, response));
      dispatch(analytics360({tag: TagsAnalytics.AnalyticsEventDigitalTicket, rating: ticketId}));
    })
  );

  dispatch(setDigitalTicketState('isLoading', false));
};

export const apiPostDigitalTicketReOrder = (entityId) => async(dispatch) => {

  dispatch(showLoader())
  dispatch(setDigitalTicketState('isLoadingReOrder', true));
  await dispatch(postCustomerReOrderTicket(
    entityId,
    (tag, response) => {
      if (__DEV__) console.log('apiPostDigitalTicketReOrder - Error: ', response);
      dispatch({ type: Types.POST_DIGITAL_TICKET_RE_ORDER_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostDigitalTicketReOrder - Success: ', response);
      dispatch({ type: Types.POST_DIGITAL_TICKET_RE_ORDER_SUCCESS });
      dispatch(apiResponseSuccess(tag, response));
    })
  );

  dispatch(setDigitalTicketState('isLoadingReOrder', false));
  dispatch(hideLoader())
};

export const apiResponseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  let msg = strings('error.server400');
  switch (tag) {
    case Tags.GET_DIGITAL_TICKETS:
    case Tags.GET_DIGITAL_TICKET_BY_ID:
    case Tags.POST_DIGITAL_TICKET_ADD:

      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
    case Tags.POST_CUSTOMER_REORDER_TICKET:
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlertTwoButtons(
        '',
        msg,
        strings("button.accept"),
        strings("button.goToCart"),
        () => {},
        () => {Routing.route(Routing.cart)},
      );
      break;
  }
};

export const apiResponseSuccess = (tag, response) => async(dispatch) => {
  const { code, message } = response;

  switch (tag) {
    case Tags.POST_CUSTOMER_REORDER_TICKET:
      let msg = strings('orders.reorderSuccess');
      if (code !== null && code !== undefined && code === '0' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlertTwoButtons(
        '',
        msg,
        strings("button.accept"),
        strings("button.goToCart"),
        () => {},
        () => {Routing.route(Routing.cart)},
      );
      dispatch(setCartInfo(response));
      break;

    case Tags.POST_DIGITAL_TICKET_ADD:
      if (code !== null && code !== undefined && code === '0' && message.length > 0) {
        DialogManager.singleAlert(message);
      }
      dispatch(apiGetShippingTracking());
      break;

    case Tags.GET_DIGITAL_TICKET_BY_ID:
      const canShowMap = getDeliveryCanShowMap(response)
      const entityId = getItemEntityId(response);

      if (canShowMap){
        await dispatch(apiGetTrackingDelivery(entityId));
      }
      dispatch(setDigitalTicketState('isLoading', false));
      break;

  }
};

export const setDataDigitalTicketsYears = (months, year, loading) => async(dispatch, getState) => {
  dispatch({
    type: Types.SET_DATA_DIGITAL_TICKET_YEARS,
    payload: {months, year, loading}
  });
}

export const getItemCreatedAt = (data) => {
  return getTicketCreatedAt(data);
};

export const getItemEntityId = (data) => {
  return getTicketEntityId(data);
};

export const getItemGrandTotal = (data) => {
  return getTicketGrandTotal(data);
};

export const getItemInvoiceNumber = (data) => {
  return getTicketInvoiceNumber(data);
};

export const getItemPaymentMethod = (data) => {
  return getTicketPaymentMethod(data);
};

export const getItemPaymentMethods = (data) => {
  return getTicketPaymentMethods(data);
};

export const getItemProducts = (data) => {
  return getTicketItems(data);
};

export const getItemShopName = (data) => {
  return getTicketShopName(data);
};

export const getItemShopIsRated = (data) => {
  return getTicketShopIsRated(data);
};

export const getItemStatusLabel = (data) => {
  return getTicketStatusLabel(data);
};

export const getItemTicketId = (data) => {
  return getTicketId(data);
};

export const setDigitalTicketState = (prop, value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_DIGITAL_TICKET,
    payload: {prop, value}
  })
};

export const setShowInfo = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_SHOW_INFO,
    payload: value
  })
};

export const setShopSelected = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_SELECT_SHOP,
    payload: value
  })
};

export const clearDataDigitalTicket = (value) => async(dispatch) => {
  dispatch({
    type: Types.CLEAR_DATA_DIGITAL_TICKET,
    payload: value
  })
};
