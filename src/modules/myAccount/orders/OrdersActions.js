import TypesProducts from '../../product/Types';
import Types from './Types';

// Actions
import { setCartInfo } from 'modules/cart/CartActions';
import { SET_SELECT_SHOP } from 'modules/digitalTicket/Types';
import TypesTracking from '../../../modules/trackingDelivery/Types';

// Managers
import OrdersManager from 'modules/myAccount/orders/managers/OrdersManager';
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { strings } from '../../../resources/locales/i18n';
import { OrderStatus } from './OrdersStatus';

// Services
import {
  getCustomerOrder,
  getCustomerOrders,
  getCustomerOrdersList,
  getOrderInfo,
  postCustomerCancelOrder,
  postCustomerReOrder,
} from 'services/api/API';
import Tags from 'services/api/Tags';
import Routing from '../../../Routing';
import { hideLoader, showLoader } from '../../globalLoader/redux';
import { setQuantityDefault } from '../../product/ProductActions';
import { apiGetTrackingDelivery } from '../../trackingDelivery/TrackingDeliveryActions';

export const apiGetCustomerOrder = props => async dispatch => {
  dispatch(setOrdersState({ prop: 'isLoadingOrder', value: true }));
  await dispatch(
    getCustomerOrder(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerOrder - Error: ', response);
        }
        //dispatch({ type: Types.GET_CUSTOMER_ORDER_FAILED });
        dispatch(setOrdersState({ prop: 'isLoadingOrder', value: false }));
      },
      async (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerOrder - Success: ', response);
        }

        let data = {
          id: response.order_id,
          shipping_address: response.shipping_address,
        };

        dispatch({
          type: TypesTracking.SET_ITEM_SELECT,
          payload: data,
        });

        dispatch({
          type: Types.GET_CUSTOMER_ORDER_SUCCESS,
          payload: response,
        });

        dispatch({
          type: SET_SELECT_SHOP,
          payload: response,
        });

        const canShowMap = getDeliveryCanShowMap(response);
        const entityId = getOrderId(response);

        if (canShowMap) {
          await dispatch(apiGetTrackingDelivery(entityId));
        }
        dispatch(setOrdersState({ prop: 'isLoadingOrder', value: false }));
      },
    ),
  );
};

export const apiGetCustomerOrders = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getCustomerOrders(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerOrders - Error: ', response);
        }
        dispatch({ type: Types.GET_CUSTOMER_ORDERS_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerOrders - Success: ', response);
        }
        dispatch({
          type: Types.GET_CUSTOMER_ORDERS_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};
export const apiGetCustomerOrdersList = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getCustomerOrdersList(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerOrdersList - Error: ', response);
        }
        dispatch({ type: Types.GET_CUSTOMER_ORDERS_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerOrdersList - Success: ', response);
        }
        dispatch({
          type: Types.GET_CUSTOMER_ORDERS_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiPostCustomerCancelOrder =
  (props, orderId) => async dispatch => {
    dispatch(setOrdersState({ prop: 'isLoadingCancel', value: true }));
    await dispatch(
      postCustomerCancelOrder(
        props,
        orderId,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCustomerCancelOrder - Error: ', response);
          }
          dispatch({ type: Types.POST_CUSTOMER_CANCEL_FAILED });
          DialogManager.singleAlert(response.message);
          dispatch(responseError(tag, response));
        },
        async (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCustomerCancelOrder - Success: ', response);
          }
          DialogManager.singleAlert(response.message);
          dispatch({ type: Types.POST_CUSTOMER_CANCEL_SUCCESS });
          dispatch(responseSuccess(tag, response));
          await dispatch(apiGetCustomerOrdersList(props));
          await dispatch(apiGetCustomerOrder(props));
        },
      ),
    );
    dispatch(setOrdersState({ prop: 'isLoadingCancel', value: false }));
  };

export const apiPostCustomerReOrder =
  (props, incrementId) => async dispatch => {
    dispatch(showLoader());
    dispatch(setLoadingState(true));
    await dispatch(
      postCustomerReOrder(
        props,
        incrementId,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCustomerROrder - Error: ', response);
          }
          dispatch({ type: Types.POST_CUSTOMER_REORDER_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCustomerReOrder - Success: ', response);
          }
          dispatch({ type: Types.POST_CUSTOMER_REORDER_SUCCESS });
          dispatch(responseSuccess(tag, response));
        },
      ),
    );
    dispatch(setLoadingState(false));
    dispatch(hideLoader());
  };

export const apiGetOrderInfo = orderId => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getOrderInfo(
      orderId,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetOrderInfo - Error: ', response);
        }
        dispatch({ type: Types.GET_ORDER_INFO_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetOrderInfo - Success: ', response);
        }
        dispatch({
          type: Types.GET_ORDER_INFO_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const setOrdersState = ({ prop, value }) => ({
  type: Types.SET_ORDERS_STATE,
  payload: { prop, value },
});

export const setCustomOptionsItemOrder = data => async dispatch => {
  let customOptions = getCustomOptionsItemOrder(data);
  let items = [];

  customOptions.map(item => {
    items.push({
      label: item.label ? item.label : '',
      id: item.option_id ? item.option_id : '',
      options: [
        {
          option_value: item.option_value,
          option_label: item.value,
          position: '0',
          product_id: '',
        },
      ],
      position: item.position ? item.position : '0',
      value: item.value ? item.value : '',
    });
  });

  dispatch({
    type: TypesProducts.SET_CUSTOM_OPTION_INIT,
    payload: items,
  });
};

export const setDataCustomOptionsValues = data => async dispatch => {
  const customOptions = getCustomOptionsItemOrder(data);
  let dataCustomOptionsValues = [];

  customOptions.map(item => {
    dataCustomOptionsValues.push(item.option_value);
  });

  dispatch({
    type: TypesProducts.SET_PRODUCT_STATE,
    payload: {
      prop: 'dataCustomOptionsValues',
      value: dataCustomOptionsValues.slice(),
    },
  });
};

export const setProductInfoOrderDetails = data => async dispatch => {
  dispatch(setCustomOptionsItemOrder(data));
  dispatch(setDataCustomOptionsValues(data));
  dispatch(setQuantityDefault({ itemData: data }));
  dispatch({
    type: TypesProducts.PRODUCT_SUCCESS,
    payload: data,
  });
};

export const getOrderBillingAddress = data => {
  return OrdersManager.getBillingAddress(data);
};

export const getOrderByIncrementId = (orders, incrementId) => {
  return orders.find(item => {
    return item.increment_id === incrementId;
  });
};

export const getOrderCity = data => {
  return OrdersManager.getCity(data);
};

export const getCustomOptionsItemOrder = data => {
  return OrdersManager.getCustomOptions(data);
};

export const getDeliveryDate = data => {
  return OrdersManager.getDeliveryDate(data);
};

export const getDeliveryCompletedAt = data => {
  return OrdersManager.getDeliveryCompletedAt(data);
};

export const getDeliveryDateEnd = data => {
  return OrdersManager.getDeliveryDateEnd(data);
};

export const getDeliveryCanShowMap = data => {
  return OrdersManager.getDeliveryCanShowMap(data);
};

export const getDetail = data => {
  return OrdersManager.getDetail(data);
};

export const getOrderCouponsHomaiList = orders => {
  return OrdersManager.getCouponsHomaiList(orders);
};

export const getOrderCanReviewShipping = orders => {
  return OrdersManager.getCanReviewShipping(orders);
};

export const getOrderCreatedAt = orders => {
  return OrdersManager.getCreatedAt(orders);
};

export const getOrderDiscountBP = data => {
  return OrdersManager.getDiscountBP(data);
};

export const getOrderDiscountAmount = data => {
  return OrdersManager.getDiscountAmount(data);
};

export const getOrderFirstName = data => {
  return OrdersManager.getFirstName(data);
};

export const getOrderGrandTotal = orders => {
  return OrdersManager.getGrandTotal(orders);
};

export const getOrderHispamerCouponDiscountAmount = orders => {
  return OrdersManager.getCouponDiscountAmount(orders);
};

export const getOrderIncrementId = orders => {
  return OrdersManager.getIncrementId(orders);
};

export const getOrderItems = orders => {
  return OrdersManager.getItems(orders);
};

export const getOrderLastName = data => {
  return OrdersManager.getLastName(data);
};

export const getOrderId = data => {
  return OrdersManager.getOrderId(data);
};

export const getPaymentDescription = data => {
  return OrdersManager.getPaymentDescription(data);
};

export const getPhone = data => {
  return OrdersManager.getPhone(data);
};

export const getOrderPostCode = data => {
  return OrdersManager.getPostCode(data);
};

export const getOrderRegionLabel = data => {
  return OrdersManager.getRegionLabel(data);
};

export const getOrderShippingAddress = orders => {
  return OrdersManager.getShippingAddress(orders);
};

export const getOrderShippingAmount = orders => {
  return OrdersManager.getShippingAmount(orders);
};

export const getShippingDescription = orders => {
  return OrdersManager.getShippingDescription(orders);
};

export const getOrderStatusCode = orders => {
  return OrdersManager.getStatusCode(orders);
};

export const getOrderStatusLabel = orders => {
  return OrdersManager.getStatusLabel(orders);
};

export const getOrderShippingReviewDone = orders => {
  return OrdersManager.getShippingReviewDone(orders);
};

export const getOrderStatus = orderCode => {
  switch (orderCode) {
    case OrderStatus.CANCELED:
      return strings('orders.statusCanceled');

    case OrderStatus.COMPLETE:
      return strings('orders.statusComplete');

    case OrderStatus.PENDING:
    case OrderStatus.REDSYSPRO_PENDING:
      return strings('orders.statusPending');

    case OrderStatus.PROCESSING:
      return strings('orders.statusProcessing');
  }
};

export const getOrderStreet = data => {
  return OrdersManager.getStreet(data);
};

export const getOrderSubtotal = data => {
  return OrdersManager.getSubtotal(data);
};

export const responseError = (tag, response) => async dispatch => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) {
    return;
  }

  switch (tag) {
    case Tags.POST_CUSTOMER_REORDER:
      let msg = strings('error.server400');
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }
      DialogManager.singleAlertTwoButtons(
        '',
        msg,
        strings('button.accept'),
        strings('button.goToCart'),
        () => {},
        () => {
          Routing.route(Routing.cart);
        },
      );
      dispatch(setCartInfo(response));
      break;
  }
};

export const responseSuccess = (tag, response) => async dispatch => {
  const { code, message } = response;

  switch (tag) {
    case Tags.POST_CUSTOMER_REORDER:
      let msg = strings('orders.reorderSuccess');
      if (
        code !== null &&
        code !== undefined &&
        code === '0' &&
        message.length > 0
      ) {
        msg = message;
      }

      DialogManager.singleAlertTwoButtons(
        '',
        msg,
        strings('button.accept'),
        strings('button.goToCart'),
        () => {},
        () => {
          Routing.route(Routing.cart);
        },
      );
      dispatch(setCartInfo(response));
      break;
  }
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_ORDERS,
    payload: value,
  });
};
