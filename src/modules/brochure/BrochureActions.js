import { getPublitasBrochure } from '../../services/api/API';
import Types from './Types';

export const setBrochureState =
  ({ prop, value }) =>
  async dispatch => {
    dispatch({
      type: Types.SET_BROCHURE_STATE,
      payload: { prop, value },
    });
  };

export const findBrochure = (array, value) => {
  return array.find(element => {
    return element.value === value;
  });
};

export const getPublitasBrochuresApi = () => async dispatch => {
  dispatch(setIsLoadingBrochures(true));
  dispatch(clearError());
  await dispatch(
    getPublitasBrochure(
      (tag, response) => {
        if (__DEV__) {
          console.log('getPublitasBrochuresApi - Error: ', response);
        }
        dispatch({
          type: Types.GET_PUBLITAS_BROCHURE_FAILED,
          payload: response,
        });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('getPublitasBrochuresApi - Success: ', response);
        }
        dispatch({
          type: Types.GET_PUBLITAS_BROCHURE_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setIsLoadingBrochures(false));
};

export const setIsLoadingBrochures = value => async dispatch => {
  return dispatch({
    type: Types.SET_PUBLITAS_BROCHURES_IS_LOADING,
    payload: value,
  });
};

export const clearError = () => async dispatch => {
  return dispatch({ type: Types.CLEAR_PUBLITAS_ERROR });
};
