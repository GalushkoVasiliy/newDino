import Types from './Types';

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import {postSponsorship} from 'services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import FormValidationManager from 'utils/managers/FormValidationManager';


export const apiPostSponsored = (props, accessToken) => async(dispatch) => {

  // --- 1. Validate form
  const error = await FormValidationManager.formSponsored(props);

  if (error !== null) {
    return dispatch(setSponsoredState({ prop: 'error', value: error }))
  } else {
    dispatch(setSponsoredState({ prop: 'error', value: null }))
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(postSponsorship(
    props, accessToken,
    (tag, response) => {
      if (__DEV__) console.log('apiPostSponsorship - Error: ', response);
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostSponsorship - Success: ', response);
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const checkUserLoggedSponsored = (props) => async(dispatch, getState) => {
  const accessToken  = getState().UserReducer.accessToken;
  if (!accessToken) {
    return  Routing.route(Routing.authScene, {
      sponsored: true,
      sponsoredProps: props
    });
  }
  dispatch(apiPostSponsored(props, accessToken));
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

export const responseSuccess = (tag, response, props) => async(dispatch) => {
  const { code, message } = response;

  switch (tag) {
    case Tags.POST_SPONSORSHIP:

      if (code !== null && code !== undefined && code === '0' && message.length > 0) {
        DialogManager.singleAlert(message);
      }

      dispatch({
        type: Types.CLEAR_DATA_SPONSORED,
      });
      break;
  }
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_SPONSORED,
    payload: value
  })
};

export const setSponsoredState = ({ prop, value }) => ({
  type: Types.SET_SPONSORED_STATE,
  payload: { prop, value }
});