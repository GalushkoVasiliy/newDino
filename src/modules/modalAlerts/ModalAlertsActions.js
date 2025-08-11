import Types from './Types';

// Managers
import DialogManager from '../../utils/managers/DialogManager';
import FormValidationManager from '../../utils/managers/FormValidationManager';

// Resources
import { strings } from '../../resources/locales/i18n';

// Services
import {
  getCustomerModalAlerts,
  postCustomerModalAlerts,
} from '../../services/api/API';
import Tags from '../../services/api/Tags';
import Routing from '../../Routing';
import { routingViewPushNotification } from '../../services/app/AppActions';
import ManagerModalAlerts, { modalType } from './ManagerModalAlerts';

export const apiGetCustomerModalAlerts = () => async dispatch => {
  // -- 2. Request
  dispatch(
    setModalAlertsState({ prop: 'isGetCustomerModalAlerts', value: true }),
  );
  await dispatch(
    getCustomerModalAlerts(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerModalAlerts - Error: ', response);
        }
        dispatch({ type: Types.GET_MODAL_ALERTS_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCustomerModalAlerts - Success: ', response);
        }
        dispatch({
          type: Types.GET_MODAL_ALERTS_SUCCESS,
          payload: response.items,
        });
        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(
    setModalAlertsState({ prop: 'isGetCustomerModalAlerts', value: false }),
  );
};

export const apiPostCustomerModalAlerts = id => async dispatch => {
  // -- 2. Request
  dispatch(
    setModalAlertsState({ prop: 'isPostCustomerModalAlerts', value: true }),
  );
  await dispatch(
    postCustomerModalAlerts(
      id,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCustomerModalAlerts - Error: ', response);
        }
        dispatch({ type: Types.GET_MODAL_ALERTS_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCustomerModalAlerts - Success: ', response);
        }

        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(
    setModalAlertsState({ prop: 'isPostCustomerModalAlerts', value: false }),
  );
};

export const clearDataModalAlerts = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_MODAL_ALERTS });
};

export const responseError = (tag, response) => async dispatch => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) {
    return;
  }

  switch (tag) {
    default:
      let msg = strings('error.server400');
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess =
  (tag, response) => async (dispatch, getState) => {
    switch (tag) {
      case Tags.GET_CUSTOMER_MODAL_ALERTS:
        if (
          response &&
          Routing.currentScene() !== Routing.customerModalAlerts &&
          response.items.length !== 0
        ) {
          if (
            ManagerModalAlerts.getModalByType(response.items, modalType.MODAL)
          ) {
            Routing.route(Routing.customerModalAlerts);
          }
        }
        break;

      case Tags.POST_CUSTOMER_MODAL_ALERTS:
        Routing.pop();
        if (response?.extra?.redirect_app) {
          routingViewPushNotification(
            response.extra.redirect_app,
            null,
            null,
            getState().UserReducer.accessToken,
            getState().AppReducer?.anniversary2020?.title,
          );
        }
    }
  };

export const setModalAlertsState = ({ prop, value }) => ({
  type: Types.SET_MODAL_ALERTS_STATE,
  payload: { prop, value },
});
