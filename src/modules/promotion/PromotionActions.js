import { getPromotion } from '../../services/api/API';
import Types from './Types';

export const apiGetPromotion = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getPromotion(
      props,
      (tag, response) => {
        if (__DEV__) console.log('apiGetPromotion - Error: ', response);
        dispatch({ type: Types.PROMOTION_FAILED });
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetPromotion - Success: ', response);
        dispatch({
          type: Types.PROMOTION_SUCCESS,
          payload: response.cart_promotions,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const clearPromotion = () => async dispatch => {
  dispatch({
    type: Types.CLEAR_DATA_PROMOTION,
  });
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_PROMOTION,
    payload: value,
  });
};
