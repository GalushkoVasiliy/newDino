import Types from '../Types';
import Config from 'react-native-config';

// Actions
import { addToCart, apiGetCart } from 'modules/cart/CartActions';
import { setUserAccessToken } from 'services/user/UserAction';
import {
  apiGetMyScheduleReservation,
  apiGetScheduleReservation,
} from 'modules/scheduleReservation/ScheduleReservationAction';
import { apiPostDeliveryZone } from '../../postalCode/PostalCodeActions';
import { checkUserLoggedSponsored } from 'modules/sponsor/SponsoredActions';
import { apiPostCustomerPushNotification } from '../../../services/app/AppActions';
import { apiGetCustomerInfo } from '../../myAccount/accessData/AccessDataActions';
import {
  apiPostFastPassBook,
  apiGetFastPassBook,
} from 'modules/fastPass/actions/FastPassActions';

// Navigation imports
import { NavigationService, NavigationHelpers } from '../../../navigation/NavigationService';

// Resources
import { strings } from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import {
  postLogin,
  postLoginCustomerCheck,
  postLoginEmail,
  postLoginResendEmail,
  postLoginSms,
  postLoginToken,
} from 'services/api/API';
import { apiGetCustomerExtraInfo } from 'services/userExtraInfo/UserExtraInfoActions';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import FormValidationManager from 'utils/managers/FormValidationManager';
import Analytics from '../../../services/analytics/Analytics';
import TagsAnalytics from '../../../services/analytics/TagsAnalytics';
import { apiPostAnniversaryRasca } from '../../anniversary/AnniversaryActions';
import PopupLoginManager from '../../popupLogin/PopupLoginManager';
import { addPopupLogin } from '../../popupLogin/PopupLoginActions';

import { setRememberPasswordState } from './RememberPasswordActions';

export const apiPostLoginCustomerCheck = props => async (dispatch, getState) => {
  console.log('=== apiPostLoginCustomerCheck START ===');
  console.log('Props received:', props);
  console.log('Username:', props.username);
  console.log('Phone:', props.phone);
  console.log('PhoneCode:', props.phoneCode);
  console.log('StoreCode:', props.storeCode);

  // --- 1. Validate form
  console.log('=== Validating form ===');
  const error = await FormValidationManager.formLogin(props);
  if (error !== null) {
    console.log('=== Form validation failed ===');
    console.log('Validation error:', error);
    return dispatch({
      type: Types.LOGIN_FAILED,
      payload: error,
    });
  }
  console.log('=== Form validation passed ===');

  // -- 2. Request
  console.log('=== Starting login request ===');
  dispatch({ type: Types.LOGIN_START });
  dispatch(setLoadingState(true));

  console.log('=== Calling postLoginCustomerCheck ===');
  
  // Проверяем URL для авторизации
  console.log('=== URL DEBUG for Authorization ===');
  console.log('Config.BASE_URL:', Config.BASE_URL);
  console.log('Config.APP_END_POINT:', Config.APP_END_POINT);
  console.log('Config.APP_ACCESS_TOKEN_ANONIMOUS:', Config.APP_ACCESS_TOKEN_ANONIMOUS);
  
  // Получаем текущее состояние store для проверки baseUrl
  const state = getState();
  console.log('Current store state AppReducer:', state?.AppReducer);
  console.log('Current baseUrl from store:', state?.AppReducer?.url);
  console.log('Current imagesBaseHost from store:', state?.AppReducer?.imagesBaseHost);
  console.log('Current iconsBaseHost from store:', state?.AppReducer?.iconsBaseHost);
  
  console.log('=== About to dispatch postLoginCustomerCheck ===');
  
  try {
    await dispatch(
      postLoginCustomerCheck(
        props,
        (tag, response) => {
          console.log('=== postLoginCustomerCheck ERROR callback ===');
          console.log('Tag:', tag);
          console.log('Error response:', response);
          console.log('Error type:', typeof response);
          console.log('Error status:', response?.status);
          console.log('Error data:', response?.data);
          
          if (__DEV__) {
            console.log('postLoginCustomerCheck - Error: ', response);
          }
          dispatch({ type: Types.LOGIN_FAILED_CHECK });
          dispatch(responseError(tag, response));
          // Сбрасываем loading state при ошибке
          dispatch(setLoadingState(false));
        },
        (tag, response) => {
          console.log('=== postLoginCustomerCheck SUCCESS callback ===');
          console.log('Tag:', tag);
          console.log('Success response:', response);
          console.log('Response type:', typeof response);
          console.log('Response keys:', response ? Object.keys(response) : 'null');
          
          if (__DEV__) {
            console.log('postLoginCustomerCheck - Success: ', response);
          }
          dispatch({ type: Types.LOGIN_SUCCESS_CHECK, payload: response });

          const { dontRedirect } = props;
          console.log('dontRedirect:', dontRedirect);

          if (!dontRedirect) {
            console.log('=== Redirecting to loginPassword ===');
            console.log('Routing.loginPassword:', Routing.loginPassword);
            NavigationService.push(Routing.loginPassword);
          } else {
            console.log('=== No redirect (dontRedirect=true) ===');
          }
          // Сбрасываем loading state при успехе
          dispatch(setLoadingState(false));
        },
      ),
    );
    console.log('=== postLoginCustomerCheck dispatch completed ===');
  } catch (error) {
    console.log('=== Error in postLoginCustomerCheck dispatch ===', error);
    dispatch(setLoadingState(false));
  }

  console.log('=== apiPostLoginCustomerCheck END ===');
};

export const apiPostLogin = props => async (dispatch, getState) => {
  // --- 1. Validate form
  const error = await FormValidationManager.formLoginPassword(props);
  if (error !== null) {
    return dispatch({
      type: Types.LOGIN_FAILED,
      payload: error,
    });
  }

  // -- 2. Request
  dispatch({ type: Types.LOGIN_START });
  dispatch(setLoadingState(true));

  await dispatch(
    postLogin(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostGetToken - Error: ', response);
        }
        dispatch({ type: Types.LOGIN_FAILED });
        dispatch(responseError(tag, response));
        // Сбрасываем loading state при ошибке
        dispatch(setLoadingState(false));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostGetToken - Success: ', response);
        }
        dispatch({ type: Types.LOGIN_SUCCESS });
        dispatch(responseSuccess(tag, response, props));
        // Сбрасываем loading state при успехе
        dispatch(setLoadingState(false));
      },
    ),
  );
};

export const apiPostLoginResendEmail = () => async (dispatch, getState) => {
  dispatch(setLoginState({ prop: 'isLoginPostResendEmail', value: true }));

  await dispatch(
    postLoginResendEmail(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginResendEmail - Error: ', response);
        }
        // Сбрасываем loading state при ошибке
        dispatch(setLoginState({ prop: 'isLoginPostResendEmail', value: false }));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginResendEmail - Success: ', response);
        }
        // Сбрасываем loading state при успехе
        dispatch(setLoginState({ prop: 'isLoginPostResendEmail', value: false }));
      },
    ),
  );
};

export const apiPostLoginSms = props => async (dispatch, getState) => {
  const { dontValidation } = props;
  if (!dontValidation) {
    const { pincode } = getState().RememberPasswordReducer;
    const error = FormValidationManager.formPinCode(pincode);

    if (error !== null) {
      return dispatch(
        setRememberPasswordState({ prop: 'error', value: error }),
      );
    }

    dispatch(setRememberPasswordState({ prop: 'error', value: null }));
  }

  dispatch(setLoginState({ prop: 'isLoadingPostLoginSms', value: true }));

  await dispatch(
    postLoginSms(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginSms - Error: ', response);
        }
        dispatch({ type: Types.LOGIN_FAILED_SMS });
        dispatch(responseError(tag, response));
        // Сбрасываем loading state при ошибке
        dispatch(setLoginState({ prop: 'isLoadingPostLoginSms', value: false }));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginSms - Success: ', response);
        }
        dispatch({ type: Types.LOGIN_SUCCESS_SMS });
        dispatch(responseSuccess(tag, response, props));
        // Сбрасываем loading state при успехе
        dispatch(setLoginState({ prop: 'isLoadingPostLoginSms', value: false }));
      },
    ),
  );
};

export const apiPostLoginEmail = props => async (dispatch, getState) => {
  const { dontValidation } = props;
  if (!dontValidation) {
    const { pincode } = getState().RememberPasswordReducer;
    const error = FormValidationManager.formPinCode(pincode);

    if (error !== null) {
      return dispatch(
        setRememberPasswordState({ prop: 'error', value: error }),
      );
    }

    dispatch(setRememberPasswordState({ prop: 'error', value: null }));
  }

  dispatch(setLoginState({ prop: 'isLoadingPostLoginEmail', value: true }));

  await dispatch(
    postLoginEmail(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginEmail - Error: ', response);
        }
        dispatch({ type: Types.LOGIN_FAILED_SMS });
        dispatch(responseError(tag, response));
        // Сбрасываем loading state при ошибке
        dispatch(setLoginState({ prop: 'isLoadingPostLoginEmail', value: false }));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginEmail - Success: ', response);
        }
        dispatch({ type: Types.LOGIN_SUCCESS_SMS });
        dispatch(responseSuccess(tag, response, props));
        // Сбрасываем loading state при успехе
        dispatch(setLoginState({ prop: 'isLoadingPostLoginEmail', value: false }));
      },
    ),
  );
};

export const apiPostLoginToken = props => async (dispatch, getState) => {
  await dispatch(
    postLoginToken(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginToken - Error: ', response);
        }
        dispatch({ type: Types.LOGIN_FAILED_SMS });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostLoginToken - Success: ', response);
        }
        dispatch({ type: Types.LOGIN_SUCCESS_SMS });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
};

export const clearDataLogin = () => async (dispatch, getState) => {
  dispatch({ type: Types.CLEAR_DATA_LOGIN });
};

export const clearDataRememberLogin = () => async (dispatch, getState) => {
  dispatch({ type: Types.CLEAR_DATA_LOGIN_REMEMBER });
};

export const responseError = (tag, response) => async (dispatch, getState) => {
  const { code, message, status, code_id } = response;

  // Обрабатываем ошибку 401 (Unauthorized) - показываем пользователю
  if (status === 401) {
    let errorMessage = strings('error.unauthorized') || 'Ошибка авторизации. Проверьте подключение к интернету или попробуйте позже.';
    
    // Если есть специфичное сообщение от сервера, используем его
    if (message && message.includes('consumer isn\'t authorized')) {
      errorMessage = 'Ошибка доступа к сервису авторизации. Попробуйте позже.';
    }
    
    dispatch({ 
      type: Types.LOGIN_FAILED, 
      payload: errorMessage 
    });
    return;
  }

  if (status === 500) {
    return;
  }

  switch (tag) {
    case Tags.POST_LOGIN:
    case Tags.POST_LOGIN_CUSTOMER_CHECK:
    case Tags.POST_LOGIN_SMS:
      let msg = strings('error.server400');
      if (
        code !== null &&
        code !== undefined &&
        (code === '-1' || code === '-3' || code === '-9') &&
        message.length > 0
      ) {
        msg = message;
      }

      if (code !== null && code !== undefined && code === '-2') {
        return Routing.route(Routing.codePin, { codeId: response.code_id });
      }

      if (code === '-9' && code_id) {
        Routing.route(Routing.rememberPasswordMessage, {
          codeId: response.code_id,
        });
      }

      if (code === '-3') {
        return DialogManager.singleAlertTwoButtons(
          '',
          msg,
          strings('button.ok'),
          strings('button.send'),
          () => {},
          () => {
            dispatch(apiPostLoginResendEmail());
          },
        );
      }

      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess =
  (tag, response, props) => async (dispatch, getState) => {
    const { token, code, message } = response;
    const {
      addCart,
      closeAfterSuccess,
      getSchedules,
      tokenPush,
      phoneId,
      productId,
      storeCode,
      sponsored,
      sponsoredProps,
      openShopHome,
      openList,
      openDinoTurn,
      openDigitalTicketGroup,
      openOrdersGroup,
      postFastPassBook,
      anniversary,
      username,
      checkBoxRemember,
      phone,
      phoneCode,
    } = props;

    const propsApi = { accessToken: token, storeCode: storeCode };
    const { cpChangeWarningTitle, popupConfig } = getState().AppReducer;

    if (PopupLoginManager.getEnabled(popupConfig)) {
      dispatch(addPopupLogin(username));
    }

    dispatch(apiGetCustomerInfo(propsApi));
    dispatch(apiPostCustomerPushNotification(phoneId, tokenPush, token));

    Analytics.logEvent(TagsAnalytics.AnalyticsEventLogin);

    if (checkBoxRemember) {
      dispatch(
        setLoginRememberState({
          prop: 'usernameRememberLogin',
          value: username,
        }),
      );
      dispatch(
        setLoginRememberState({
          prop: 'codePhoneRememberLogin',
          value: phoneCode,
        }),
      );
      dispatch(
        setLoginRememberState({ prop: 'phoneRememberLogin', value: phone }),
      );
    }

    if (code === '0') {
      dispatch(apiGetCustomerExtraInfo(propsApi));
    }

    if (code === '-4') {
      const { cpChangeWarningTitle, navigationConfig } = getState().AppReducer;
      const textCancel =
        navigationConfig && navigationConfig.button_text_cancel
          ? navigationConfig.button_text_cancel
          : strings('deliveryZone.alert.cancel');
      const textOk =
        navigationConfig && navigationConfig.button_text_accept
          ? navigationConfig.button_text_accept
          : strings('deliveryZone.alert.accept');

      DialogManager.singleAlertTwoButtons(
        cpChangeWarningTitle,
        message,
        textCancel,
        textOk,
        () => {
          dispatch(apiPostDeliveryZone());
        }, // NO CHANGE
        () => {
          dispatch(apiGetCustomerExtraInfo(propsApi));
          Routing.route(Routing.drawer, { type: 'reset' }); //RESET APP and call
        }, // CHANGE
      );
    }

    switch (tag) {
      case Tags.POST_LOGIN:
      case Tags.POST_LOGIN_SMS:
      case Tags.POST_LOGIN_TOKEN:
        dispatch(setUserAccessToken(token)); // Save user Info
        dispatch(apiGetCart(propsApi)); // Get user Cart
        dispatch(apiGetMyScheduleReservation(propsApi)); // Get user ScheduleReservation

        // Close window after Login Success
        if (closeAfterSuccess && closeAfterSuccess === true) {
          Routing.pop();
          return;
        }

        // Reload API call from ScheduleReservationContainer
        if (getSchedules && getSchedules === true) {
          dispatch(apiGetScheduleReservation(propsApi));
          Routing.route(Routing.scheduleReservation, { type: 'replace' });
          return;
        }

        if (addCart && addCart === true) {
          dispatch(addToCart(productId));
          Routing.pop();
          return;
        }

        if (addCart && addCart === true) {
          dispatch(addToCart(productId));
          Routing.pop();
          return;
        }

        if (sponsored && sponsored === true) {
          dispatch(checkUserLoggedSponsored(sponsoredProps));
          Routing.pop();
          return;
        }

        if (openShopHome && openShopHome === true) {
          Routing.pop();
          Routing.route(Routing.shopHome);
          return;
        }

        if (openDinoTurn && openDinoTurn === true) {
          Routing.pop();
          Routing.route(Routing.shopHome);
          Routing.route(Routing.dinoTurn);
          return;
        }

        // openDigitalTicketGroup,
        if (openDigitalTicketGroup && openDigitalTicketGroup === true) {
          Routing.pop();
          Routing.route(Routing.digitalTicketGroup);
          return;
        }

        // openOrdersGroup
        if (openOrdersGroup && openOrdersGroup === true) {
          Routing.pop();
          Routing.route(Routing.ordersGroup);
          return;
        }

        if (openList && openList === true) {
          Routing.pop();
          Routing.route(Routing.lists);
          return;
        }

        if (postFastPassBook && postFastPassBook === true) {
          Routing.pop();
          await dispatch(apiGetFastPassBook(propsApi, false));
          const { isActive } = getState().FastPassReducer;
          if (isActive) {
            return Routing.route(Routing.fastPassQR, { type: 'replace' });
          }
          dispatch(apiPostFastPassBook(sponsoredProps));
          return;
        }

        if (anniversary && anniversary === true) {
          Routing.pop();
          await dispatch(apiGetCustomerExtraInfo(propsApi));
          dispatch(apiPostAnniversaryRasca(props));
          return;
        }

        dispatch(apiGetFastPassBook(propsApi));

        // Open myAccount
        Routing.route(Routing.drawer, { type: 'reset' });
        break;
    }
  };

export const setLoadingState = value => async (dispatch, getState) => {
  dispatch({
    type: Types.SET_LOADING_LOGIN,
    payload: value,
  });
};

export const setLoginState = ({ prop, value }) => ({
  type: Types.SET_LOGIN_STATE,
  payload: { prop, value },
});

export const setLoginRememberState = ({ prop, value }) => ({
  type: Types.SET_LOGIN_REMEMBER_STATE,
  payload: { prop, value },
});
