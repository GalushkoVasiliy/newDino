import Types from './Types';
import {
  getApiVersion,
  getGlobalConfig,
  getUrl,
  postCustomerPushNotification,
} from '../api/API';
import Config from 'react-native-config';
import Routing from '../../Routing';

// Actions
import * as AppManager from './manager/AppManager';
import { apiGetCustomerExtraInfo } from '../userExtraInfo/UserExtraInfoActions';
import { setUserDataProps } from '../user/UserAction';
import { apiGetCustomerModalAlerts } from '../../modules/modalAlerts/ModalAlertsActions';
import { setDataOrderByConfig } from '../../modules/filters/FiltersAction';

export const apiGetUrl =
  (props, callbackError, callbackSuccess) => async dispatch => {
    console.log('========== apiGetUrl ==========', props);
    dispatch({ type: Types.GET_URL_START });

    dispatch(setLoadingState(true));
    await dispatch(
      getUrl(
        props,
        (tag, response) => {
          console.log('getUrl - Success1: ', response, tag);

          if (__DEV__) {
            console.log('getUrl - Error: ', response);
          }
          dispatch({ type: Types.GET_URL_FAILED });
          dispatch(
            { type: Types.GET_URL_CALLBACK },
            callbackError(tag, response),
          );
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('getUrl - Success: ', response);
          }
          console.log('this ========== apiGetUrl ==========', response);
          const url = response[Config.APP_END_POINT];
          
          console.log('=== GET_URL_SUCCESS DEBUG ===');
          console.log('response:', response);
          console.log('Config.APP_END_POINT:', Config.APP_END_POINT);
          console.log('extracted url:', url);
          console.log('url type:', typeof url);
          console.log('url length:', url ? url.length : 'undefined');

          dispatch({
            type: Types.GET_URL_SUCCESS,
            payload: url,
          });

          dispatch(
            { type: Types.GET_URL_CALLBACK },
            callbackSuccess(tag, response),
          );
        },
      ),
    );

    dispatch(setLoadingState(false));
  };

export const apiGetApiVersion =
  (props, callbackError, callbackSuccess) => async dispatch => {
    dispatch({ type: Types.GET_API_VERSION_START });

    dispatch(setLoadingState(true));
    await dispatch(
      getApiVersion(
        props,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetApiVersion - Error: ', response);
          }
          dispatch({ type: Types.GET_API_VERSION_FAILED });

          const { status, data } = response;
          const { code, parameters } = data;

          if (
            status === 404 &&
            code === -9 &&
            parameters &&
            parameters.default_store_code
          ) {
            dispatch(
              setUserDataProps({
                prop: 'storeCode',
                value: parameters.default_store_code,
              }),
            );
            return dispatch(
              apiGetApiVersion(props, callbackError, callbackSuccess),
            );
          }

          dispatch(
            { type: Types.GET_API_VERSION_CALLBACK },
            callbackError(tag, response),
          );
        },
        (tag, response) => {
          console.log(tag, '--------------------------------2')
          if (__DEV__) {
            console.log('apiGetApiVersion - Success: ', response);
          }
          dispatch({
            type: Types.GET_API_VERSION_SUCCESS,
            payload: response,
          });
          dispatch(
            { type: Types.GET_API_VERSION_CALLBACK },
            callbackSuccess(tag, response),
          );
        },
      ),
    );

    dispatch(setLoadingState(false));
  };

export const apiGetGlobalConfig =
  (props, callbackError, callbackSuccess) => async (dispatch, getState) => {
    const changeLoading =
      props && props.changeLoading ? props.changeLoading : false;

    if (changeLoading) {
      dispatch(setLoadingState(true));
    }
    await dispatch(
      getGlobalConfig(
        props,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetGlobalConfig - Error: ', response);
          }
          dispatch({ type: Types.GET_GLOBAL_CONFIG_FAILED });

          if (callbackError) {
            dispatch(
              { type: Types.GET_GLOBAL_CONFIG_CALLBACK },
              callbackError(tag, response),
            );
          }
        },

        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetGlobalConfig - Success: ', response);
          }

          const { storeCode } = getState().UserReducer;
          const { navigation_config } = response;

          if (
            !storeCode &&
            navigation_config &&
            navigation_config.default_store_code &&
            Config.DEFAULT_STORE_CODE !== navigation_config.default_store_code
          ) {
            dispatch(
              setUserDataProps({
                prop: 'storeCode',
                value: navigation_config.default_store_code,
              }),
            );
            dispatch(
              setUserDataProps({ prop: 'removeStoreCode', value: true }),
            );
            dispatch(apiGetGlobalConfig(props, callbackError, callbackSuccess));
            return;
          }

          dispatch({
            type: Types.GET_GLOBAL_CONFIG_SUCCESS,
            payload: response,
          });

          if (response?.catalog_config?.is_active) {
            dispatch(setDataOrderByConfig());
          }

          if (callbackSuccess) {
            dispatch(
              { type: Types.GET_GLOBAL_CONFIG_CALLBACK },
              callbackSuccess(tag, response),
            );
          }
        },
      ),
    );
    if (changeLoading) {
      dispatch(setLoadingState(false));
    }
  };

export const apiCallsComingFromBackground =
  () => async (dispatch, getState) => {
    const { accessToken, storeCode } = getState().UserReducer;

    if (accessToken && accessToken.length > 0) {
      dispatch(apiGetCustomerExtraInfo({ accessToken, storeCode }));

      if (Routing.currentScene() === Routing.home) {
        dispatch(apiGetCustomerModalAlerts());
      }
    }

    dispatch(apiGetGlobalConfig({ changeLoading: false }));
  };

export const apiPostCustomerPushNotification =
  (phoneId, tokenPush, accessToken) => async (dispatch, getState) => {
    await dispatch(
      postCustomerPushNotification(
        phoneId,
        tokenPush,
        accessToken,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCustomerPushNotification - Error: ', response);
          }
          dispatch({ type: Types.POST_PUSH_NOTIFICATION_FAILED });
        },
        (tag, response) => {
          if (__DEV__) {
            console.log(
              'apiPostCustomerPushNotification - Success: ',
              response,
            );
          }
          dispatch({
            type: Types.POST_PUSH_NOTIFICATION_SUCCESS,
            payload: response,
          });
          dispatch(setDataPushNotification(phoneId, tokenPush));
        },
      ),
    );
  };

export const getCouponsDiscountLabel = data => {
  return AppManager.getHispamerCouponsDiscountLabel(data);
};

export const getCouponsExtraInfo = data => {
  return AppManager.getHispamerCouponsExtraInfo(data);
};

export const getCouponsIsActive = data => {
  return AppManager.getHispamerCouponsIsActive(data);
};

export const getCouponsTitle = data => {
  return AppManager.getHispamerCouponsTitle(data);
};

export const getDinoTurnSectionNameById = (data, sectionId) => {
  const value = data.find(item => {
    return parseInt(item.section_id) === parseInt(sectionId);
  });

  return value && value.name ? value.name : '';
};

export const getDinoTurnImageById = (data, sectionId) => {
  const value = data.find(item => {
    return parseInt(item.section_id) === parseInt(sectionId);
  });

  return value && value.icon ? value.icon : '';
};

export const getDinoTurnLimitMessage = data => {
  return data && data.limit_message ? data.limit_message : '';
};

export const getDinoTurnToNotice = data => {
  return data && data.turns_to_notice ? data.turns_to_notice : 0;
};

export const getDinoTurnUpdateFrequency = data => {
  return data && data.update_frequency ? data.update_frequency : 60000;
};

export const setDataApp =
  ({ prop, value }) =>
  async dispatch => {
    dispatch({
      type: Types.SET_DATA_APP,
      payload: { prop, value },
    });
  };

export const setDataPushNotification =
  (phoneId, tokenPush) => async dispatch => {
    dispatch({
      type: Types.SET_DATA_PUSH_NOTIFICATION,
      payload: { phoneId, tokenPush },
    });
  };

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_APP,
    payload: value,
  });
};

export const routingViewPushNotification = (
  internalLink,
  entityId,
  typeEntityId,
  accessToken,
  anniversaryTitle = '',
) => {
  const userIsLogged = accessToken && accessToken.length > 0;
  let params = {};

  if (Routing.currentScene() === internalLink) {
    return;
  }

  switch (internalLink) {
    case Routing.rating:
      if (userIsLogged) {
        return () => {
          Routing.route(Routing.shopHome);
          Routing.route(Routing.ratingGroup, { idRating: entityId });
        };
      }
      break;

    case Routing.shopHome:
      if (userIsLogged) {
        return () => Routing.route(Routing.shopHome);
      }
      params = { openShopHome: true };
      break;

    case Routing.dinoTurn:
      if (userIsLogged) {
        return () => {
          Routing.route(Routing.dinoTurn);
        };
      }
      params = { openDinoTurn: true };
      break;

    case Routing.digitalTicketGroup:
      if (userIsLogged) {
        return () => {
          if (
            Routing.currentScene() === Routing.ordersDetail ||
            Routing.currentScene() === Routing.digitalTicketDetail
          ) {
            Routing.pop();
          }

          if (Routing.currentScene() === Routing.mapsTrackingDelivery) {
            Routing.pop();
          }

          Routing.route(Routing.digitalTicketGroup);
        };
      }
      params = { openDigitalTicketGroup: true };
      break;

    case Routing.digitalTicketTrackingDelivery:
      if (userIsLogged) {
        return () => {
          if (
            Routing.currentScene() === Routing.ordersDetail ||
            Routing.currentScene() === Routing.digitalTicketDetail
          ) {
            Routing.pop();
          }

          if (Routing.currentScene() === Routing.mapsTrackingDelivery) {
            Routing.pop();
          }

          Routing.route(Routing.digitalTicketTrackingDelivery);
        };
      }
      params = { openDigitalTicketGroup: true };
      break;

    case Routing.ordersGroup:
      if (userIsLogged) {
        return () => {
          if (
            Routing.currentScene() === Routing.ordersDetail ||
            Routing.currentScene() === Routing.digitalTicketDetail
          ) {
            Routing.pop();
          }

          if (Routing.currentScene() === Routing.mapsTrackingDelivery) {
            Routing.pop();
          }

          Routing.route(Routing.ordersGroup);
        };
      }
      params = { openOrdersGroup: true };
      break;

    case Routing.orderTrackingDelivery:
      if (userIsLogged) {
        return () => {
          if (
            Routing.currentScene() === Routing.ordersDetail ||
            Routing.currentScene() === Routing.digitalTicketDetail
          ) {
            Routing.pop();
          }

          if (Routing.currentScene() === Routing.mapsTrackingDelivery) {
            Routing.pop();
          }

          Routing.route(Routing.orderTrackingDelivery);
        };
      }
      params = { openOrdersGroup: true };
      break;

    case Routing.ratingHomeService:
      if (userIsLogged) {
        if (typeEntityId === 1) {
          return () => {
            if (Routing.currentScene() === Routing.mapsTrackingDelivery) {
              Routing.pop();
            }

            if (Routing.currentScene() === Routing.ratingHomeService) {
              Routing.pop();
            }

            if (
              Routing.currentScene() ===
                Routing.digitalTicketTrackingDelivery ||
              Routing.currentScene() === Routing.orderTrackingDelivery
            ) {
              Routing.pop();
            }

            if (
              Routing.currentScene() === Routing.ordersDetail ||
              Routing.currentScene() === Routing.digitalTicketDetail
            ) {
              Routing.pop();
            }

            Routing.route(Routing.digitalTicketGroup);
            Routing.route(Routing.ratingGroupRatingHomeService);
          };
        } else {
          return () => {
            if (Routing.currentScene() === Routing.mapsTrackingDelivery) {
              Routing.pop();
            }

            if (Routing.currentScene() === Routing.ratingHomeService) {
              Routing.pop();
            }

            if (
              Routing.currentScene() ===
                Routing.digitalTicketTrackingDelivery ||
              Routing.currentScene() === Routing.orderTrackingDelivery
            ) {
              Routing.pop();
            }

            if (
              Routing.currentScene() === Routing.ordersDetail ||
              Routing.currentScene() === Routing.digitalTicketDetail
            ) {
              Routing.pop();
            }

            Routing.route(Routing.ordersGroup);
            Routing.route(Routing.ratingGroupRatingHomeService);
          };
        }
      }

      break;

    case Routing.myAccountCoupons:
      if (userIsLogged) {
        return () =>
          Routing.route(Routing.myAccountCoupons, { couponsId: entityId });
      }
      break;

    case Routing.anniversaryContainer:
      if (userIsLogged) {
        return () =>
          Routing.route(Routing.anniversaryContainer, {
            title: anniversaryTitle || 'Aniversario',
          });
      }
      break;

    default:
      Routing.route(internalLink);
  }

  if (
    Routing.currentScene() === Routing.login ||
    Routing.currentScene() === Routing.register
  ) {
    return;
  }
  return () => Routing.route(Routing.authScene, params);
};
export const setAppState = ({ prop, value }) => ({
  type: Types.SET_APP_STATE,
  payload: { prop, value },
});
