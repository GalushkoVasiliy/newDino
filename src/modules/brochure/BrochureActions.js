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
  console.log('=== getPublitasBrochuresApi action DEBUG ===');
  console.log('Starting API call...');

  dispatch(setIsLoadingBrochures(true));
  dispatch(clearError());

  console.log('Dispatched loading and clear error actions');

  await dispatch(
    getPublitasBrochure(
      (tag, response) => {
        console.log('=== getPublitasBrochuresApi - Error callback ===');
        console.log('Tag:', tag);
        console.log('Response:', response);
        if (__DEV__) {
          console.log('getPublitasBrochuresApi - Error: ', response);
        }
        dispatch({
          type: Types.GET_PUBLITAS_BROCHURE_FAILED,
          payload: response,
        });
      },
      (tag, response) => {
        console.log('=== getPublitasBrochuresApi - Success callback ===');
        console.log('Tag:', tag);
        console.log('Response:', response);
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

  console.log('API call completed, setting loading to false');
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
