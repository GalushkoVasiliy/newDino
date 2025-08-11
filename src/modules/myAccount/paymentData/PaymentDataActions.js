import Types from 'modules/myAccount/paymentData/Types';
import {NativeModules} from 'react-native';
const PaytpvManager = NativeModules.PaytpvManager;

// Actions
import {clearDataCardsCheckout, setCheckoutState} from 'modules/checkout/CheckoutAction';

// Managers
import DialogManager from 'utils/managers/DialogManager';
import FormValidationManager from 'utils/managers/FormValidationManager';

// Resources
import {strings} from 'resources/locales/i18n';
import {configMethodPay, configPaytpv} from 'modules/myAccount/paymentData/atributePaymentData/AtributePaymentData';

// Services

import Tags from 'services/api/Tags';
import SaveCardType from 'services/saveCard/SaveCardType';
import {delCustomerCard, getUrlCardSave, getCustomerCards, postCustomerCard} from 'services/api/API';



export const apiDelCustomerCard = (props, cardId) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(delCustomerCard(
    props, cardId,
    (tag, response) => {
      if (__DEV__) console.log('apiDelCustomerCard - Error: ', response);
      dispatch({ type: Types.DEL_CUSTOMER_CARD_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiDelCustomerCard - Success: ', response);
      dispatch({ type: Types.DEL_CUSTOMER_CARD_SUCCESS });
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiGetCustomerCards = (props) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getCustomerCards(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerCards - Error: ', response);
      dispatch({ type: Types.GET_CUSTOMER_CARDS_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerCards - Success: ', response);
      dispatch({
        type: Types.GET_CUSTOMER_CARDS_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiGetUrlCardSave = (props, type) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getUrlCardSave(
    props,
    type,
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerCards - Error: ', response);
      dispatch({ type: Types.GET_URL_CARD_SAVE_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerCards - Success: ', response);
      dispatch({
        type: Types.GET_URL_CARD_SAVE_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiPostCustomerCards = (props) => async(dispatch) => {
  const { paymentServiceProvider } = props;


  // --- 1. Validate form
  const error = await FormValidationManager.formNewCard(props);
  if (error !== null) {
    return dispatch(setCustomerCardsState({ prop: 'error', value: error }));
  }
  dispatch(setCustomerCardsState({ prop:'error', value: null }));

  if (paymentServiceProvider === configMethodPay.paytpv){
    const { cardNumber, cardExpireDate, cardCVV } = props;

    const expMonth = cardExpireDate.substring(0, 2);
    const expYear  = cardExpireDate.substring(3, cardExpireDate.length);


    const card = {
      initWithPan: cardNumber.trim().split(' ').join(''),
      expiryDate: expMonth + '' + expYear,
      cvv: cardCVV,
    };

    let user = await PaytpvManager.addCard(
      configPaytpv,
      card,
    );

    if (user.errorCodeKey){
      DialogManager.singleAlert(user.errorDescription);
      return
    }

    props = ({ ...props, 'idUser': user.idUser, 'tokenUser': user.tokenUser })
  }


  // --- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(postCustomerCard(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostCustomerCards - Error: ', response);
      dispatch({ type: Types.POST_CUSTOMER_CARDS_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostCustomerCards - Success: ', response);
      dispatch({ type: Types.POST_CUSTOMER_CARDS_SUCCESS });
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const clearDataPayment = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_PAYMENT});
};

export const responseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.DEL_CUSTOMER_CARD:
    case Tags.POST_CUSTOMER_CARDS:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess = (tag, response) => async(dispatch, getState) => {
  const { code, message } = response;
  const props = getState().UserReducer;

  switch (tag) {
    case Tags.DEL_CUSTOMER_CARD:
    case Tags.POST_CUSTOMER_CARDS:
      if (code !== null && code !== undefined && code === '0' && message.length > 0) {
        DialogManager.singleAlert(message);
      }
      dispatch(apiGetCustomerCards(props));

      if (tag === Tags.POST_CUSTOMER_CARDS) {
        dispatch(clearDataCardsCheckout());
        dispatch(clearNewDataCards());
      }
      break;
  }
};

export const clearNewDataCards = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_NEW_DATA_PAYMENT })
};

export const clearCustomerCardsState = () => ({
  type: Types.CLEAR_DATA_PAYMENT,
});

export const setCustomerCardsState = ({ prop, value }) => ({
  type: Types.SET_CUSTOMER_CARDS_STATE,
  payload: { prop, value }
});

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_PAYMENT_DATA,
    payload: value
  })
};

