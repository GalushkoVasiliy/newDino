import Types from './Types.js';

// Actions
import {getAlerts, putAlertsRead} from '../../../services/api/API'
import {apiGetCustomerExtraInfo} from '../../../services/userExtraInfo/UserExtraInfoActions';


export const apiGetAlerts = () => async (dispatch,) => {
  dispatch(setAlertsState({ prop: 'isLoadingGetAlerts', value: true }));
  await dispatch(getAlerts(
    (tag, response) => {
      if (__DEV__) console.log('apiGetAlerts - Error: ', response);
      dispatch({ type: Types.GET_ALERTS_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetAlerts - Success: ', response);
      dispatch({
        type: Types.GET_ALERTS_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setAlertsState({ prop: 'isLoadingGetAlerts', value: false }));
}

export const apiPutAlertsRead = (id) => async (dispatch, getState) => {
  dispatch(setAlertsState({ prop: 'isLoadingPutAlertsRead', value: true }));
  await dispatch(putAlertsRead(
    id,
    (tag, response) => {
      if (__DEV__) console.log('apiPutAlertsRead - Error: ', response);
      dispatch({ type: Types.PUT_ALERTS_READ_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPutAlertsRead - Success: ', response);
      dispatch({
        type: Types.PUT_ALERTS_READ_SUCCESS,
        payload: response
      });
      dispatch(apiGetAlerts());
      dispatch(apiGetCustomerExtraInfo(getState().UserReducer));
    }
  ));
  dispatch(setAlertsState({ prop: 'isLoadingPutAlertsRead', value: false }));
}

export const setAlertsState = ({ prop, value }) => ({
  type: Types.SET_ALERTS_STATE,
  payload: { prop, value }
});
