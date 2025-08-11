import Types from "./Types";

// Managers
import DialogManager from '../../utils/managers/DialogManager';
import FormValidationManager from '../../utils/managers/FormValidationManager';

// Resources
import {strings} from '../../resources/locales/i18n';

// Services
import {postCustomerContact} from '../../services/api/API';
import Tags from '../../services/api/Tags';
import Routing from '../../Routing';


export const apiPostCustomerContact = (props) => async(dispatch) => {

  // --- 1. Validate form
  const error = await FormValidationManager.formContact(props);
  if (error !== null) {
    return dispatch({
      type: Types.POST_CONTACT_FAILED,
      payload: error
    });
  } else {
    dispatch(setContactState({ prop: 'error', value: null }))
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(postCustomerContact(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostContact - Error: ', response);
      dispatch({ type: Types.POST_CONTACT_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostContact - Success: ', response);
      dispatch({
        type: Types.POST_CONTACT_SUCCESS,
        payload: response
      });
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const clearDataContact = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_CONTACT });
};

export const getArrayInputPicker = (array) => {
  const newArray = [{value: '', label: strings('placeholder.selectAnOption')}];
  array.map((item) => {
    newArray.push({
      label: item.label,
      value: item.value
    })
  });

  return newArray;
};

export const responseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    default:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess = (tag) => async() => {

  switch (tag) {
    case Tags.POST_CUSTOMER_CONTACT:
      Routing.route(Routing.contactSuccess, { type: 'replace' });
      break;
  }
};

export const setContactState = ({ prop, value }) => ({
  type: Types.SET_CONTACT_STATE,
  payload: { prop, value }
});

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_CONTACT,
    payload: value
  })
};
