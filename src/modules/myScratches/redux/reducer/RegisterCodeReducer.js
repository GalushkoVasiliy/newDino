import { RegisterCodeType } from '../types';

const INIT_VALUES = {
  formCode: '',
  error: null,
  loadingRegister: false,
  success: null,
  isRgpdModalOpen: false,
  isPhysicalModalOpen: false,
  requestError: null,
  goingToCms: false,
};
const {
  SET_CODE_ERROR,
  SET_CODE_FORM,
  SET_LOADING_REGISTER,
  SET_CODE_REGISTER_SUCESS,
  CLEAR_CODE_FORM,
  CLEAR_ERROR_FORM,
  CLEAR_STATE,
  CLEAR_RGPD_RESPONSES,
  CLEAR_RESPONSES_REQUEST,
  CLEAR_REQUEST_ERROR,
  SET_CODE_REQUEST_ERROR,
} = RegisterCodeType;
export default (
  state = INIT_VALUES,
  action = { type: '', prop: '', payload: null },
) => {
  const { type, payload, prop } = action;

  switch (type) {
    case SET_CODE_FORM:
      return { ...state, [prop]: payload, error: null };
    case SET_CODE_ERROR:
      return { ...state, error: payload };
    case SET_LOADING_REGISTER:
      return { ...state, loadingRegister: payload };
    case SET_CODE_REGISTER_SUCESS:
      return { ...state, success: payload };
    case SET_CODE_REQUEST_ERROR:
      return { ...state, requestError: payload };
    case CLEAR_CODE_FORM:
      return { ...state, formCode: '' };
    case CLEAR_ERROR_FORM:
      return { ...state, error: null };
    case CLEAR_RGPD_RESPONSES:
      return { ...state, requestError: null, success: null };
    case CLEAR_REQUEST_ERROR:
      return { ...state, requestError: null };
    case CLEAR_RESPONSES_REQUEST:
      return { ...state, requestError: null, success: null };
    case CLEAR_STATE:
      return { ...INIT_VALUES };
    default:
      return { ...state };
  }
};
