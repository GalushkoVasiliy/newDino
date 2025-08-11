import Types from './Types';
import { postCustomerCodeResend } from '../../services/api/API';
import DialogManager from '../../utils/managers/DialogManager';
import Tags from '../../services/api/Tags';
import { strings } from '../../resources/locales/i18n';

export const apiPostCustomerCodeResend =
  (props, callbackSuccess) => async dispatch => {
    dispatch(
      setPinCodeDataState({
        prop: 'isLoadingPostCustomerCodeResend',
        value: true,
      }),
    );
    await dispatch(
      postCustomerCodeResend(
        props,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCustomerCodeResend - Error: ', response);
          }
          dispatch({ type: Types.POST_CODE_RESEND_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCustomerCodeResend - Success: ', response);
          }
          dispatch({
            type: Types.POST_CODE_RESEND_SUCCESS,
            payload: response,
          });

          if (response && response.message) {
            DialogManager.singleAlert(response.message);
          }

          if (callbackSuccess) {
            callbackSuccess();
          }
        },
      ),
    );
    dispatch(
      setPinCodeDataState({
        prop: 'isLoadingPostCustomerCodeResend',
        value: false,
      }),
    );
  };

export const responseError = (tag, response) => async dispatch => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) {
    return;
  }

  switch (tag) {
    case Tags.POST_CUSTOMER_CODE_RESEND:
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

export const clearDataPinCode = () => ({
  type: Types.CLEAR_DATA_PIN_CODE,
});

export const setPinCodeDataState = ({ prop, value }) => ({
  type: Types.SET_DATA_PIN_CODE,
  payload: { prop, value },
});
