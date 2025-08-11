import { postRgpdUserForm } from '../../../../services/api/API';
import { RGPDFormType } from '../types';

const {
  SET_RGPD_FORM_ERROR,
  SET_RGPD_FORM_STATE,
  SET_RGPD_FORM_REQUEST_FAILED,
  SET_SUCCESS_REQUEST,
  CLEAR_RGPD_FROM_ERROR,
  CLEAR_RGPD_STATE,
  CLEAR_VALUES,
  CLEAR_REQUEST_ERROR,
  CLEAR_RGPD_RESPONSES,
} = RGPDFormType;

export const apiPostRgpdForm = props => async dispatch => {
  let errorResponse = null;
  let successResponse = null;
  dispatch(setLoadingRgpd(true));
  dispatch(clearRgpdResponses());

  await dispatch(
    postRgpdUserForm(
      props,
      (tag, response) => {
        errorResponse = response;
        if (__DEV__) {
          console.log('apiPostRgpdForm - Error: ', response);
        }
        setRgpdRequestError(response);
      },
      (tag, response) => {
        successResponse = response;
        if (__DEV__) {
          console.log('apiPostRgpdForm - Success: ', response);
        }
        dispatch({
          type: SET_SUCCESS_REQUEST,
          payload: response,
        });
      },
    ),
  );

  dispatch(setLoadingRgpd(false));
  return { errorResponse, successResponse };
};

export const setStateForm =
  ({ prop, value }) =>
  async dispatch => {
    dispatch({
      type: SET_RGPD_FORM_STATE,
      prop,
      payload: value,
    });
  };

export const setLoadingRgpd = payload => async dispatch => {
  dispatch({
    type: SET_RGPD_FORM_STATE,
    prop: 'isLoadingRgpd',
    payload,
  });
};

export const setRgpdRequestError = payload => async dispatch => {
  dispatch({
    type: SET_RGPD_FORM_REQUEST_FAILED,
    payload: {
      type: 'REQUEST_ERROR',
      error: payload,
      message: 'There was an error on request',
    },
  });
};

export const setRgpdFormError = payload => async dispatch => {
  dispatch({
    type: SET_RGPD_FORM_ERROR,
    payload,
  });
};

export const clearRgpdRequestError = () => async dispatch => {
  dispatch({
    type: CLEAR_REQUEST_ERROR,
  });
};

export const clearRgpdFormError = () => async dispatch => {
  dispatch({
    type: CLEAR_RGPD_FROM_ERROR,
  });
};

export const cleartRgpdState = () => async dispatch => {
  dispatch({
    type: CLEAR_RGPD_STATE,
  });
};

export const clearValues = () => async dispatch => {
  dispatch({
    type: CLEAR_VALUES,
  });
};

export const clearRgpdResponses = () => async dispatch => {
  dispatch({
    type: CLEAR_RGPD_RESPONSES,
  });
};
