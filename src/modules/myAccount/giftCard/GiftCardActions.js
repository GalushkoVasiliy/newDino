import * as Types from './Types';

// Managers
import * as FormValidationManager from './managers/FormValidationManager';
import * as GiftCardManager from './managers/GiftCardManager';

// Resources
import {strings} from 'resources/locales/i18n';

// Services
import {
  delCustomerGiftCard,
  getCustomerGiftCardMovements,
  getCustomerGiftCards,
  postCustomerGiftCardAdd
} from 'services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import Routing from 'Routing';


export const apiDelGiftCard = (props, cardNumber) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(delCustomerGiftCard(
    props, cardNumber,
    (tag, response) => {
      if (__DEV__) console.log('apiDelGiftCard - Error: ', response);
      dispatch({ type: Types.GIFT_CARD_REMOVE_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiDelGiftCard - Success: ', response);
      dispatch({ type: Types.GIFT_CARD_REMOVE_SUCCESS });
      dispatch(apiResponseSuccess(tag, response, props));
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiGetGiftCards = () => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getCustomerGiftCards(
    (tag, response) => {
      if (__DEV__) console.log('apiGetGiftCards - Error: ', response);
      dispatch({ type: Types.GIFT_CARDS_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetGiftCards - Success: ', response);
      dispatch({
        type: Types.GIFT_CARDS_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiGetGiftCardMovements = (cardNumber) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getCustomerGiftCardMovements(
    cardNumber,
    (tag, response) => {
      if (__DEV__) console.log('apiGetGiftCardMovements - Error: ', response);
      dispatch({ type: Types.GIFT_CARD_MOVEMENTS_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetGiftCardMovements - Success: ', response);
      dispatch({
        type: Types.GIFT_CARD_MOVEMENTS_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiPostGiftCardAdd = (props) => async(dispatch) => {

  // --- 1. Validate form
  const error = await FormValidationManager.formGiftCard(props);
  if (error !== null) {
    return dispatch({
      type: Types.GIFT_CARD_ADD_FAILED,
      payload: error
    });
  } else {
    dispatch(setStateGiftCard({ prop: 'error', value: null }))
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(postCustomerGiftCardAdd(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostGiftCardAdd - Error: ', response);
      dispatch({ type: Types.GIFT_CARD_ADD_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostGiftCardAdd - Success: ', response);
      dispatch({ type: Types.GIFT_CARD_ADD_SUCCESS });
      dispatch(apiResponseSuccess(tag, response, props));
    }
  ));

  dispatch(setLoadingState(false));
};

export const apiResponseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.DEL_CUSTOMER_GIFT_CARD:
    case Tags.GET_CUSTOMER_GIFT_CARD_MOVEMENTS:
    case Tags.GET_CUSTOMER_GIFT_CARDS:
    case Tags.POST_CUSTOMER_GIFT_CARD_ADD:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const apiResponseSuccess = (tag, response, props) => async(dispatch) => {

  switch (tag) {
    case Tags.DEL_CUSTOMER_GIFT_CARD:
    case Tags.POST_CUSTOMER_GIFT_CARD_ADD:
      await dispatch(apiGetGiftCards());
      Routing.pop();
      break;
  }
};

export const clearDataGiftCardAdd = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_GIFT_CARD_ADD });
};

export const getItemBalance = (data) => {
  return GiftCardManager.getBalance(data);
};

export const getItemCardMovementAmount = (data) => {
  return GiftCardManager.getCardMovementAmount(data);
};

export const getItemCardMovementOrderId = (data) => {
  return GiftCardManager.getCardMovementOrderId(data);
};

export const getItemCardMovementName = (data) => {
  return GiftCardManager.getCardMovementStoreName(data);
};

export const getItemCardMovementTransactionDate = (data) => {
  return GiftCardManager.getCardMovementTransactionDate(data);
};

export const getItemCardMovementType = (data) => {
  return GiftCardManager.getCardMovementType(data);
};

export const getItemCardNumber = (data) => {
  return GiftCardManager.getCardNumber(data);
};

export const getItemCardNumberFourLastNumbers = (data) => {
  const cardNumber = getItemCardNumber(data);
  return cardNumber && cardNumber.length > 0 ? `*${cardNumber.substr(cardNumber.length - 4)}` : 'xxxx';
};

export const getItemCardQR = (data) => {
  return GiftCardManager.getCardQR(data);
};

export const getItemEntityId = (data) => {
  return GiftCardManager.getEntityId(data);
};

export const setCardNumberSpaces = (value) => {
  if (!value || value.length === 0) {
    return value;
  }

  // Blank space every 4 numbers
  let formattedText = value.split(' ').join('');
  if (formattedText.length > 0) {
    formattedText = formattedText.match(new RegExp('.{1,4}', 'g')).join(' ');
    value         = formattedText;
  }

  return value;
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_GIFT_CARD,
    payload: value
  })
};

export const setStateGiftCard = ({ prop, value }) => ({
  type: Types.SET_STATE_GIFT_CARD,
  payload: { prop, value }
});
