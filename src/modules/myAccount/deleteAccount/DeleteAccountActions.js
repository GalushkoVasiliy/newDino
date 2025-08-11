import Types from './Types';

// Services
import {delCustomerAccount, getCustomerInfo} from '../../../services/api/API';
import Tags from '../../../services/api/Tags';
import {strings} from "../../../resources/locales/i18n";
import DialogManager from "../../../utils/managers/DialogManager";
import DeleteAccountManager from "./DeleteAccountManager";
import {setUserLogout} from "../../../services/user/UserAction";
import Routing from "../../../Routing";


export const apiDelCustomerAccount = (props) => async(dispatch, getState) => {

  dispatch(setLoadingState({prop: "isLoading", value: true}));
  await dispatch(delCustomerAccount(
    props,
    (tag, response) => {
      const { code, message } = response;

      if (__DEV__) console.log('apiDelCustomerAccount - Error: ', response);
      dispatch({ type: Types.GET_DELETE_ACCOUNT_SUCCESS });

      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);

    },
    (tag, response) => {
      if (__DEV__) console.log('apiDelCustomerAccount - Success: ', response);
      const { removeCustomer } = getState().AppReducer

      dispatch({
        type: Types.GET_DELETE_ACCOUNT_FAILED,
        payload: response
      });

      const logout = DeleteAccountManager.getLogout(removeCustomer)

      const { code, message } = response;

      let msg = '';
      if (code !== null && code !== undefined && code === '0' && message.length > 0) {
        msg = message;
      }

      DialogManager.singleAlertOneButton('', msg, () =>{
        if (logout){
          dispatch(setUserLogout())
        } else {
          Routing.pop()
        }
      });


    }
  ));
  dispatch(setLoadingState({prop: "isLoading", value: false}));
};

export const clearDeleteAccountData = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DELETE_ACCOUNT_DATA });
};

export const setLoadingState = ({ prop, value }) => async(dispatch) => {
  dispatch({
    type: Types.SET_DELETE_ACCOUNT_STATE,
    payload: { prop, value }
  })
};



