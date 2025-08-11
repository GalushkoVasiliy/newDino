import * as Types from './Types';

// Actions
import { setCartInfo } from 'modules/cart/CartActions';

// Managers
import {
  getBalanceInfoBP,
  getBalanceInfoBPAmountText,
  getBalanceInfoBPExpirationText,
  getBalanceInfoBPTotalAmount,
  getBalanceInfoHD,
  getBalanceInfoHDAmountText,
  getBalanceInfoHDExpirationText,
  getBalanceInfoHDTotalAmount,
  getCardId,
  getCardNumber,
  getCardQR,
  getMovementDate,
  getMovementId,
  getMovementName,
  getMovementAmount,
  getMovementAccumulated,
  getMovementBurned,
  getPlanBpActive,
  getPlanBpResetUrl,
  getPlanBpHomeUrl,
  getPlanBpLoginUrl,
  getPlanBpHomeText,
} from './managers/DinoBPManager';

// Resources
import { strings } from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import {
  getDinoBPCards,
  getDinoBPMovements,
  postDinoBPBurn,
  postDinoBPCardRemove,
  postDinoBPLogin,
  postDinoBPLoginRemove,
} from 'services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import FormValidationManager from 'utils/managers/FormValidationManager';
import { setWalletState } from '../wallet/WalletActions';

export const apiGetDinoBPCards = () => async dispatch => {
  dispatch(setLoadingState('isLoadingDinoBP', true));
  await dispatch(
    getDinoBPCards(
      (tag, response) => {
        if (__DEV__) console.log('apiGetDinoBPCards - Error: ', response);
        dispatch({ type: Types.DINO_BP_CARDS_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetDinoBPCards - Success: ', response);
        dispatch({
          type: Types.DINO_BP_CARDS_SUCCESS,
          payload: response,
        });
        dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingDinoBP', false));
};

export const apiGetDinoBPMovements = cardId => async dispatch => {
  dispatch(setLoadingState('isLoadingDinoBP', true));
  await dispatch(
    getDinoBPMovements(
      cardId,
      (tag, response) => {
        if (__DEV__) console.log('apiGetDinoBPMovements - Error: ', response);
        dispatch({ type: Types.DINO_BP_MOVEMENTS_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetDinoBPMovements - Success: ', response);
        dispatch({
          type: Types.DINO_BP_MOVEMENTS_SUCCESS,
          payload: response,
        });
        dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingDinoBP', false));
};

export const apiPostDinoBPBurn = (props, burn) => async dispatch => {
  dispatch(setLoadingState('isLoadingDinoBPCheckBox', true));
  await dispatch(
    postDinoBPBurn(
      props,
      burn,
      (tag, response) => {
        if (__DEV__) console.log('apiPostDinoBPBurn - Error: ', response);
        dispatch({ type: Types.DINO_BP_BURN_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostDinoBPBurn - Success: ', response);
        dispatch({ type: Types.DINO_BP_BURN_SUCCESS });
        dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingDinoBPCheckBox', false));
};

export const apiPostDinoBPCardRemove = (props, cardId) => async dispatch => {
  dispatch(setLoadingState('isLoadingDinoBP', true));
  await dispatch(
    postDinoBPCardRemove(
      props,
      cardId,
      (tag, response) => {
        if (__DEV__) console.log('apiPostDinoBPCardRemove - Error: ', response);
        dispatch({ type: Types.DINO_BP_CARD_REMOVE_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostDinoBPCardRemove - Success: ', response);
        dispatch({ type: Types.DINO_BP_CARD_REMOVE_SUCCESS });
        dispatch(apiResponseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingDinoBP', false));
};

export const apiPostDinoBPLoginRemove = props => async dispatch => {
  dispatch(setLoadingState('isLoadingDinoBP', true));
  await dispatch(
    postDinoBPLoginRemove(
      props,
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostDinoBPLoginRemove - Error: ', response);
        dispatch({ type: Types.DINO_BP_LOGIN_REMOVE_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostDinoBPLoginRemove - Success: ', response);
        dispatch({ type: Types.DINO_BP_LOGIN_REMOVE_SUCCESS });
        dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingDinoBP', false));
};

export const apiPostDinoBPLogin = props => async dispatch => {
  // --- 1. Validate form
  const error = await FormValidationManager.formLoginDinoBP(props);
  if (error !== null) {
    return dispatch({
      type: Types.DINO_BP_LOGIN_FAILED,
      payload: error,
    });
  } else {
    dispatch(setDinoBPState({ prop: 'error', value: null }));
  }

  // -- 2. Request
  dispatch(setLoadingState('isLoadingDinoBP', true));
  await dispatch(
    postDinoBPLogin(
      props,
      (tag, response) => {
        if (__DEV__) console.log('apiPostDinoBPLogin - Error: ', response);
        dispatch({ type: Types.DINO_BP_LOGIN_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostDinoBPLogin - Success: ', response);
        dispatch({ type: Types.DINO_BP_LOGIN_SUCCESS });
        dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState('isLoadingDinoBP', false));
};

export const apiResponseError = (tag, response) => async dispatch => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) return;

  switch (tag) {
    case Tags.GET_DINO_BP_CARDS:
    case Tags.GET_DINO_BP_MOVEMENTS:
    case Tags.POST_DINO_BP_CARD:
    case Tags.POST_DINO_BP_CARD_REMOVE:
    case Tags.POST_DINO_BP_BURN:
    case Tags.POST_DINO_BP_LOGIN_REMOVE:
    case Tags.POST_DINO_BP_LOGIN:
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

export const apiResponseSuccess = (tag, response, props) => async dispatch => {
  switch (tag) {
    case Tags.POST_DINO_BP_BURN:
      await dispatch(setCartInfo(response));
      break;

    case Tags.POST_DINO_BP_LOGIN_REMOVE:
      await dispatch(setCartInfo(response));
      Routing.pop();
      break;

    case Tags.POST_DINO_BP_CARD_REMOVE:
      dispatch(apiGetDinoBPCards());
      break;

    case Tags.POST_DINO_BP_LOGIN:
      dispatch(setCartInfo(response));
      dispatch(apiGetDinoBPCards());
      Routing.pop();
      break;
  }
};

export const clearDataDinoBP = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_DINO_BP });
};

export const getDinoBPBalanceInfoBP = data => {
  return getBalanceInfoBP(data);
};

export const getDinoBPBalanceInfoBPAmountText = data => {
  return getBalanceInfoBPAmountText(data);
};

export const getDinoBPBalanceInfoBPExpirationText = data => {
  return getBalanceInfoBPExpirationText(data);
};

export const getDinoBPBalanceInfoBPTotalAmount = data => {
  return getBalanceInfoBPTotalAmount(data);
};

export const getDinoBPBalanceInfoHD = data => {
  return getBalanceInfoHD(data);
};

export const getDinoBPBalanceInfoHDAmountText = data => {
  return getBalanceInfoHDAmountText(data);
};

export const getDinoBPBalanceInfoHDExpirationText = data => {
  return getBalanceInfoHDExpirationText(data);
};

export const getDinoBPBalanceInfoHDTotalAmount = data => {
  return getBalanceInfoHDTotalAmount(data);
};

export const getDinoBPCardId = data => {
  return getCardId(data);
};

export const getDinoBPCardQR = data => {
  return getCardQR(data);
};

export const getDinoBPFirstCard = dataCards => {
  return dataCards && dataCards.length > 0 ? dataCards[0] : null;
};

export const getDinoBPLastFourCardNumber = data => {
  const number = getCardNumber(data);
  return number && number.length > 0
    ? `*${number.substr(number.length - 4)}`
    : 'xxxx';
};

export const getDinoBPMovementAmount = data => {
  return getMovementAmount(data);
};

export const getDinoBPMovementAmountBP = data => {
  return getMovementAccumulated(data);
};

export const getDinoBPMovementAmountHD = data => {
  return getMovementBurned(data);
};

export const getDinoBPMovementDate = data => {
  return getMovementDate(data);
};

export const getDinoBPMovementId = data => {
  return getMovementId(data);
};

export const getDinoBPMovementName = data => {
  return getMovementName(data);
};

export const getDinoBPPlanBpActive = data => {
  return getPlanBpActive(data);
};

export const getDinoBpLoginUrl = data => {
  return getPlanBpLoginUrl(data);
};

export const getDinoBpResetUrl = data => {
  return getPlanBpResetUrl(data);
};

export const getDinoBpHomeUrl = data => {
  return getPlanBpHomeUrl(data);
};

export const getDinoBpHomeText = data => {
  return getPlanBpHomeText(data);
};

export const getImageCodeQR = (imagesBaseHost, imagesPaths, qrPaths, qrId) => {
  return `${imagesBaseHost}${imagesPaths}/${qrPaths}/${qrId}`;
};

export const setDinoBPState = ({ prop, value }) => ({
  type: Types.SET_DATA_DINO_BP_STATE,
  payload: { prop, value },
});

export const setLoadingState = (prop, value) => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_DINO_BP,
    payload: { prop, value },
  });
};
