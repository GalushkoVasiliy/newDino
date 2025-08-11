import Types from './Types';

// Resources
import {strings} from '../../resources/locales/i18n';

// Services
import {getDeliveryZone, postCustomerDeliverZone} from '../../services/api/API';

// Utils
import FormValidationManager from '../../utils/managers/FormValidationManager';
import {setUserDataProps} from '../../services/user/UserAction';
import {apiGetCustomerExtraInfo} from '../../services/userExtraInfo/UserExtraInfoActions';


export const apiGetDeliveryZone = (props, callbackError, callbackSuccess) => async(dispatch) => {
  const { postalCode } = props;

  // --- 1. Validate form
  const error = await FormValidationManager.formPostalCode(postalCode);
  if (error !== null) {
    return dispatch({
      type: Types.GET_DELIVERY_ZONE_FAILED,
      payload: error
    });
  }

  // -- 2. Request
  dispatch({ type: Types.GET_DELIVERY_ZONE_START });
  dispatch(setLoadingState(true));
  await dispatch(getDeliveryZone(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetDeliveryZone - Error: ', response);
      dispatch({ type: Types.GET_DELIVERY_ZONE_FAILED });
      dispatch(
        { type: Types.GET_DELIVERY_ZONE_CALLBACK },
        callbackError(tag, response)
      );
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetDeliveryZone - Success: ', response);
      dispatch({
        type: Types.GET_DELIVERY_ZONE_SUCCESS,
        payload: response
      });
      dispatch(
        { type: Types.GET_DELIVERY_ZONE_CALLBACK },
        callbackSuccess(tag, response)
      );
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiPostDeliveryZone = (callbackReturn) => async(dispatch, getState) => {
  const UserReducer = getState().UserReducer;
  const extraInfoReducer = getState().UserExtraInfoReducer;
  const props = {...UserReducer, ...extraInfoReducer};

  dispatch(setLoadingState(true));
  await dispatch(postCustomerDeliverZone(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostDeliveryZone - Error: ', response);
      dispatch({ type: Types.POST_DELIVERY_ZONE_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostDeliveryZone - Success: ', response);

      if (callbackReturn){
        dispatch(setUserDataProps({ prop: 'oldStoreCode', value: UserReducer.storeCode }));
        dispatch(setUserDataProps({ prop: 'storeCode', value: response.message }));
        callbackReturn(response.message);
      }

      dispatch(apiGetCustomerExtraInfo(UserReducer))
    }
  ));
  dispatch(setLoadingState(false));
};

export const clearDataPostalCode = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_POSTAL_CODE })
};

export const formValidationShop = (shop) => async(dispatch) => {
  const error = await FormValidationManager.formShop(shop);
  if (error !== null) {
    return dispatch({
      type: Types.FORM_VALIDATION_SHOP_FAILED,
      payload: error
    });
  }

  return dispatch({type: Types.FORM_VALIDATION_SHOP_SUCCESS});
};

export const getArrayInputPicker = (array) => {
  const newArray = [{value: '', label: strings('placeholder.shop')}];
  array.map((item) => {
    newArray.push({
      value: item.id,
      label: item.name,
      island_id: item.island_id
      })
  });

  return newArray;
};

export const setPostalCodeState = ({ prop, value }) => ({
  type: Types.SET_POSTAL_CODE_STATE,
  payload: { prop, value }
});

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_POSTAL_CODE,
    payload: value
  })
};
