import {
  getDinitosAboutToExpire,
  getHistoryDinitosTable,
  getTotalDinitos,
} from '../../../../services/api/API';
import { errorType, loadingType } from '../utils';
import { ActionsType } from './ActionsType';

export const apiGetTotalDinitos = () => async dispatch => {
  dispatch(clearErrorState(errorType.ERROR_DINITOS));
  dispatch(
    setLoadingState({ loadingProp: loadingType.LOADING_DINITOS, value: true }),
  );

  await dispatch(
    getTotalDinitos(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetTotalDinitos - Error: ', response);
        }
        dispatch({
          type: ActionsType.GET_DINITOS_TOTAL_ERROR,
          payload: response,
        });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetTotalDinitos - Success: ', response);
        }
        dispatch({
          type: ActionsType.GET_DINITOS_TOTAL_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(
    setLoadingState({ loadingProp: loadingType.LOADING_DINITOS, value: false }),
  );
};

export const apiGetHistoryDinitosTable = () => async dispatch => {
  dispatch(clearErrorState(errorType.ERROR_HISTORY));
  dispatch(
    setLoadingState({ loadingProp: loadingType.LOADING_HISTORY, value: true }),
  );

  await dispatch(
    getHistoryDinitosTable(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetHistoryDinitosTable - Error: ', response);
        }
        dispatch({
          type: ActionsType.GET_HISTORY_TABLE_DATA_ERROR,
          payload: response,
        });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetHistoryDinitosTable - Success: ', response);
        }
        dispatch({
          type: ActionsType.GET_HISTORY_TABLE_DATA_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(
    setLoadingState({ loadingProp: loadingType.LOADING_HISTORY, value: false }),
  );
};

export const apiGetDinitiosAboutToExpire = () => async dispatch => {
  dispatch(clearErrorState(errorType.ERROR_EXPIRE));
  dispatch(
    setLoadingState({ loadingProp: loadingType.LOADING_EXPIRE, value: true }),
  );

  await dispatch(
    getDinitosAboutToExpire(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetHistoryDinitosTable - Error: ', response);
        }
        dispatch({
          type: ActionsType.GET_DINITOS_ABOUT_TO_EXPIRE_ERROR,
          payload: response,
        });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetHistoryDinitosTable - Success: ', response);
        }
        dispatch({
          type: ActionsType.GET_DINITOS_ABOUT_TO_EXPIRE_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(
    setLoadingState({ loadingProp: loadingType.LOADING_EXPIRE, value: false }),
  );
};

export const setMyDinitosState =
  ({ prop, value }) =>
  async dispatch => {
    dispatch({
      type: ActionsType.SET_STATE,
      payload: { prop, value },
    });
    return;
  };

export const setLoadingState =
  ({ loadingProp, value }) =>
  async dispatch => {
    switch (loadingProp) {
      case loadingType.LOADING_DINITOS:
        dispatch({
          type: ActionsType.SET_STATE,
          payload: { prop: loadingType.LOADING_DINITOS, value },
        });
        return;
      case loadingType.LOADING_HISTORY:
        dispatch({
          type: ActionsType.SET_STATE,
          payload: { prop: loadingType.LOADING_HISTORY, value },
        });
        return;
      case loadingType.LOADING_EXPIRE:
        dispatch({
          type: ActionsType.SET_STATE,
          payload: { prop: loadingType.LOADING_EXPIRE, value },
        });
        return;
      default:
        return;
    }
  };

export const clearErrorState = errorProp => async dispatch => {
  switch (errorProp) {
    case errorType.ERROR_DINITOS:
      dispatch({
        type: ActionsType.SET_STATE,
        payload: { prop: errorType.ERROR_DINITOS, value: null },
      });
      return;
    case errorType.ERROR_HISTORY:
      dispatch({
        type: ActionsType.SET_STATE,
        payload: { prop: errorType.ERROR_HISTORY, value: null },
      });
      return;
    case errorType.ERROR_EXPIRE:
      dispatch({
        type: ActionsType.SET_STATE,
        payload: { prop: errorType.ERROR_EXPIRE, value: null },
      });
      return;

    default:
      return;
  }
};
