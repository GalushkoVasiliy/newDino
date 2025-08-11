import { RGPDFormType } from '../types';

const INIT_VALUES = {
  dni: '',
  phone: '',
  island: 0,
  acceptedRpgd: false,
  formError: null,
  requestError: null,
  success: null,
  isRgpdModalOpen: false,
  isLoadingRgpd: false,
};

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

export default (
  state = INIT_VALUES,
  action = { type: '', prop: '', payload: null },
) => {
  const { type, prop, payload } = action;

  switch (type) {
    case SET_RGPD_FORM_STATE:
      return { ...state, [prop]: payload };
    case SET_RGPD_FORM_ERROR:
      return { ...state, formError: payload };
    case SET_RGPD_FORM_REQUEST_FAILED:
      return { ...state, requestError: payload };
    case SET_SUCCESS_REQUEST:
      return { ...state, success: payload };
    case CLEAR_RGPD_FROM_ERROR:
      return { ...state, formError: null };
    case CLEAR_REQUEST_ERROR:
      return { ...state, requestError: null };
    case CLEAR_VALUES:
      return { ...state, dni: '', phone: '', island: '', acceptedRpgd: false };
    case CLEAR_RGPD_RESPONSES:
      return { ...state, requestError: null, success: null };
    case CLEAR_RGPD_STATE:
      return INIT_VALUES;
    default:
      return state;
  }
};
