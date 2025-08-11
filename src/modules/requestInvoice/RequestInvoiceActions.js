import * as Types from './Types';

// Actions
import { getItemTicketId } from 'modules/digitalTicket/DigitalTicketActions';
import { getOrderIncrementId } from 'modules/myAccount/orders/OrdersActions';

// Managers
import * as FormValidationManager from './managers/FormValidationManager';

// Resources
import { strings } from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import { postInvoice } from 'services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';

export const apiPostRequestInvoice = props => async dispatch => {
  // --- 1. Validate form
  const error = await FormValidationManager.formRequestInfo(props);
  if (error !== null) {
    return dispatch({
      type: Types.REQUEST_INVOICE_FAILED,
      payload: error,
    });
  } else {
    dispatch(setStateRequestInvoice({ prop: 'error', value: null }));
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(
    postInvoice(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostRequestInvoice - Error: ', response);
        }
        dispatch({ type: Types.REQUEST_INVOICE_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostRequestInvoice - Success: ', response);
        }
        dispatch({
          type: Types.REQUEST_INVOICE_SUCCESS,
          payload: response,
        });
        dispatch(apiResponseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiPostRequestInvoiceDni = props => async dispatch => {
  // --- 1. Validate form
  const error = await FormValidationManager.formRequestInfoDni(props);
  if (error !== null) {
    return dispatch({
      type: Types.REQUEST_INVOICE_FAILED,
      payload: error,
    });
  } else {
    dispatch(setStateRequestInvoice({ prop: 'error', value: null }));
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(
    postInvoice(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostRequestInvoice - Error: ', response);
        }
        dispatch({ type: Types.REQUEST_INVOICE_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostRequestInvoice - Success: ', response);
        }
        dispatch({
          type: Types.REQUEST_INVOICE_DNI_SUCCESS,
          payload: response,
        });
        dispatch(apiResponseSuccess(tag, response, props, true));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiResponseError = (tag, response) => async dispatch => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) {
    return;
  }

  switch (tag) {
    case Tags.POST_INVOICE:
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

export const apiResponseSuccess =
  (tag, response, props, fromFirstStep = false) =>
  async dispatch => {
    switch (tag) {
      case Tags.POST_INVOICE:
        Routing.route(
          response?.invoice_form?.is_new && fromFirstStep
            ? Routing.requestInvoiceForm
            : Routing.requestInvoiceResult,
          {
            ...props,
            ...(response?.message && response?.code === '0'
              ? { message: response?.message }
              : {}),
            purchaseId: props?.purchaseId,
            type: 'replace',
          },
        );
        break;
    }
  };

export const clearDataRequestInvoice = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_REQUEST_INVOICE });
};

export const getOrderId = props => {
  const { online, order, selectShop } = props;

  // From DigitalTicket
  if (online === 0) {
    return getItemTicketId(selectShop);
  }

  // From Orders
  if (online === 1) {
    return getOrderIncrementId(order);
  }
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_REQUEST_INVOICE,
    payload: value,
  });
};

export const setStateRequestInvoice = ({ prop, value }) => ({
  type: Types.SET_STATE_REQUEST_INVOICE,
  payload: { prop, value },
});
