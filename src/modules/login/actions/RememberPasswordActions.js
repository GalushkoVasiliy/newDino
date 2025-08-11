import Types from '../Types';

// Managers
import DialogManager from '../../../utils/managers/DialogManager';
import FormValidationManager from '../../../utils/managers/FormValidationManager';

// Resources
import { strings } from '../../../resources/locales/i18n';
import Routing from '../../../Routing';

// Services
import { postRememberPassword } from '../../../services/api/API';
import Tags from '../../../services/api/Tags';

export const apiPostRememberPassword = () => async dispatch => {
  dispatch(setLoadingState(true));

  await dispatch(
    postRememberPassword(
      (tag, response) => {
        if (__DEV__) console.log('apiPostRememberPassword - Error: ', response);
        dispatch({ type: Types.REMEMBER_PASSWORD_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostRememberPassword - Success: ', response);
        dispatch({ type: Types.REMEMBER_PASSWORD_SUCCESS });
        dispatch(responseSuccess(tag, response));
      },
    ),
  );

  dispatch(setLoadingState(false));
};

export const responseError = (tag, response) => async dispatch => {
  const { code, message, status, code_id } = response;

  if (status && (status === 401 || status === 500)) return;

  switch (tag) {
    case Tags.POST_REMEMBER_PASSWORD:
      let msg = strings('error.server400');
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }

      if (code === '-9' && code_id) {
        return Routing.route(Routing.rememberPasswordMessage, {
          codeId: response.code_id,
        });
      }

      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess = (tag, response) => async dispatch => {
  const { code, code_id } = response;

  switch (tag) {
    case Tags.POST_LOGIN_SMS:
      break;
    case Tags.POST_REMEMBER_PASSWORD:
      // DialogManager.singleAlertOneButton(
      //   strings('rememberPassword.successTitle'),
      //   strings('rememberPassword.successMessage'),
      //   () => { Routing.pop() }
      // );

      if (code === '-9' && code_id) {
        return Routing.route(Routing.rememberPasswordMessage, {
          codeId: response.code_id,
        });
      }

      if (Routing.currentScene() === Routing.rememberPasswordMessage) {
        return DialogManager.singleAlert(
          strings('rememberPassword.alertMessage'),
        );
      }
      Routing.route(Routing.rememberPasswordMessage);
      break;
  }
};

export const clearDataRemember = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_REMEMBER });
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_REMEMBER,
    payload: value,
  });
};

export const setRememberPasswordState = ({ prop, value }) => ({
  type: Types.SET_REMEMBER_PASSWORD_STATE,
  payload: { prop, value },
});
