import {getTrackingDelivery, getShippingTracking} from "../../services/api/API";
import Types from "./Types";
import Tags from "../../services/api/Tags";
import {getEntityId} from '../myAccount/giftCard/managers/GiftCardManager';

export const apiGetTrackingDelivery = (entityId, updateBox: false) => async(dispatch) => {

  await dispatch(getTrackingDelivery(
    entityId,
    (tag, response) => {
      if (__DEV__) console.log('apiGetTrackingDelivery - Error: ', response);
      dispatch({ type: Types.SET_TRACKING_DELIVERY_FAILED });
     //dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetTrackingDelivery - Success: ', response);

      dispatch({
        type: Types.SET_TRACKING_DELIVERY_SUCCESS,
        payload: response
      });

      if (updateBox){
        dispatch(setTrackingDeliveryState({prop: 'locationBox', value: response}))
      }

      dispatch(apiResponseSuccess(tag, response, updateBox));
    }
  ));
};

export const apiGetShippingTracking = (props) => async(dispatch) => {

  await  dispatch(getShippingTracking(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingTracking - Error: ', response);
      dispatch({ type: Types.SET_DIGITAL_TRACKING_DELIVERY_FAILED });
      //dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingTracking - Success: ', response);
      dispatch(apiResponseSuccess(tag, response));
    }
  ));
};

export const apiResponseSuccess = (tag, response, updateBox) => async(dispatch) => {

  switch (tag) {
    case Tags.GET_DIGITAL_TICKET_DELIVERING:
      const { delivering } = response;
      if (delivering && delivering.length > 0){

        let item = delivering[0];

        dispatch({
          type: Types.SET_ITEM_SELECT,
          payload: item
        });

        dispatch(setTrackingDeliveryState({prop: 'dataDeliveryBox' , value: item}))

        dispatch(setTrackingDeliveryState({ prop: 'isOrder', value: delivering[0].online_order === '1'  }));
        dispatch(setTrackingDeliveryState({ prop: 'showView', value: true }));
        dispatch(apiGetTrackingDelivery(item.id, true));

      } else {
        dispatch(setTrackingDeliveryState({ prop: 'showView', value: false }));
        dispatch({
          type: Types.SET_DIGITAL_TRACKING_DELIVERY_SUCCESS,
          payload: null
        });
      }
      break;
  }
};

export const getTimeLeft = (data) => {
  return data && data.time_left ? data.time_left : '00:00';
};

export const getTimeMessage = (data) => {
  return data && data.time_message ? data.time_message : '';
};

export const getStopLeft = (data) => {
  return data && data.stop_left !== null && data.stop_left !== undefined ? data.stop_left : null;
};

export const setShowView = () =>  async(dispatch) => {
  dispatch({
    type: Types.SET_SHOW_VIEW
  });
};

export const updateItemSelect = (id, address) => async(dispatch) => {
  let data = {
    id: id,
    shipping_address: address
  };

  dispatch({
    type: Types.SET_ITEM_SELECT,
    payload: data
  });
};

export const setTrackingDeliveryState = ({ prop, value }) => async(dispatch) => {
  dispatch({
    type: Types.SET_TRACKING_DELIVERY_STATE,
    payload: {prop, value}
  })
};


export const getStopsLeftMessage = (data) => {
  return data && data.stops_left_message ? data.stops_left_message.replace(/\/n/g, "\n") : '';
};

export const getCalculatedTimeMessage = (data) => {
  return data && data.calculated_time_message ? data.calculated_time_message.replace(/\/n/g, "\n") : '';
};

export const getTabMessage = (data) => {
  return data && data.tab_message ? data.tab_message.replace(/\/n/g, "\n") : '';
};

export const getTruckTimeMessage = (data) => {
  return data && data.truck_time_message ? data.truck_time_message.replace(/\/n/g, "\n") : '';
};

export const getTruckTimeLength = (data) => {
  return data && data.truck_time_length ? data.truck_time_length : 100;
};

export const getFixedTruckMessageLength = (data) => {
  return data && data.fixed_truck_message_length ? parseInt(data.fixed_truck_message_length) : 100;
};

export const getAutoZoom = (data) => {
  return data && data.auto_zoom ? data.auto_zoom : false;
};

export const getAltitudes = (data) => {
  return data && data.altitudes ? data.altitudes : [0,0,0,0,0,0,0,0,0];
};
export const getZoom = (data) => {
  return data && data.zooms ? data.zooms : [0,0,0,0,0,0,0,0,0];
};


