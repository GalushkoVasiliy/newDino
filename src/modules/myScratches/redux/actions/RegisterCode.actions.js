import { postRegisterCodeForRaffle } from '../../../../services/api/API';
import { RegisterCodeType } from '../types';

const {
  SET_LOADING_REGISTER,
  CLEAR_ERROR_FORM,
  SET_CODE_ERROR,
  SET_CODE_REGISTER_SUCESS,
  CLEAR_STATE,
  SET_CODE_FORM,
  CLEAR_RESPONSES_REQUEST,
  CLEAR_REQUEST_ERROR,
  SET_CODE_REQUEST_ERROR,
} = RegisterCodeType;

export const apiPostRegisterCode =
  (code = '') =>
  async dispatch => {
    let errorResponse = null;
    let successResponse = null;
    dispatch(setLoading(true));
    dispatch(clearError());
    dispatch(clearResponsesRequest());

    await dispatch(
      postRegisterCodeForRaffle(
        code,
        (tag, response) => {
          errorResponse = response;
          if (__DEV__) {
            console.log('apiPostRegisterCode - Error: ', response);
          }
          dispatch(
            setRequestError({
              type: 'REQUEST_ERROR',
              error: response,
              message: 'There was an error on request',
            }),
          );
        },
        (tag, response) => {
          successResponse = response;
          if (__DEV__) {
            console.log('apiPostRegisterCode - Success: ', response);
          }
          dispatch({
            type: SET_CODE_REGISTER_SUCESS,
            payload: response,
          });
        },
      ),
    );
    dispatch(setLoading(false));
    return { successResponse, errorResponse };
  };

export const setLoading = value => async dispatch => {
  dispatch({
    type: SET_LOADING_REGISTER,
    payload: value,
  });
};

export const setCodeForm =
  ({ prop, value }) =>
  async dispatch => {
    dispatch({
      type: SET_CODE_FORM,
      prop,
      payload: value,
    });
  };

export const setError = payload => async dispatch => {
  dispatch({
    type: SET_CODE_ERROR,
    payload,
  });
};

export const setRequestError = payload => async dispatch => {
  dispatch({
    type: SET_CODE_REQUEST_ERROR,
    payload,
  });
};
export const clearError = () => async dispatch => {
  dispatch({
    type: CLEAR_ERROR_FORM,
  });
};

export const clearRegisterState = () => async dispatch => {
  dispatch({
    type: CLEAR_STATE,
  });
};

export const clearRequestError = () => async dispatch => {
  dispatch({
    type: CLEAR_REQUEST_ERROR,
  });
};

export const clearResponsesRequest = () => async dispatch => {
  dispatch({
    type: CLEAR_RESPONSES_REQUEST,
  });
};
