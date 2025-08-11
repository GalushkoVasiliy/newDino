import moment from 'moment';
import Types from './Types'

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import {
  getPickupPoints,
  getScheduleMyReservation,
  getScheduleReservation,
  postScheduleReservationCancel,
  postScheduleReservationStart,
  putRenewScheduleReservation
} from 'services/api/API';

// Utils
import Utils from 'utils/Utils';
import DialogManager from 'utils/managers/DialogManager';


export const apiGetScheduleReservation = (props) => async(dispatch) => {

  dispatch(setLoadingState(Types.SET_LOADING_SCHEDULE_RESERVATION, true));
  await dispatch(getScheduleReservation(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetScheduleReservation - Error: ', response);
      dispatch({ type: Types.GET_SCHEDULE_RESERVATION_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetScheduleReservation- Success: ', response);
      dispatch({
        type: Types.GET_SCHEDULE_RESERVATION_SUCCESS,
        payload: response
      });

      // Launch API call if exists PickupPoints
      if (getTimeSlotsFromPickupPoint.length > 0) {
        dispatch(apiGetPickupPoint(props));
      }
    }
  ));
  dispatch(setLoadingState(Types.SET_LOADING_SCHEDULE_RESERVATION, false));
};

export const apiGetMyScheduleReservation = (props) => async(dispatch, getState) => {

  dispatch(setLoadingState(Types.SET_LOADING_SCHEDULE_RESERVATION, true));
  await dispatch(getScheduleMyReservation(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetMyScheduleReservation - Error: ', response);
      if (getState().ScheduleReservationReducer.idInterval !== undefined) {
        clearInterval(getState().ScheduleReservationReducer.idInterval);
      }
      dispatch({ type: Types.GET_SCHEDULE_RESERVATION_FAILED });

    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetMyScheduleReservation- Success: ', response);
      dispatch({
        type: Types.POST_SCHEDULE_RESERVATION_SUCCESS,
        payload: response
      });
      dispatch(timeStart(response.timeleft));
    }
  ));
  dispatch(setLoadingState(Types.SET_LOADING_SCHEDULE_RESERVATION, false));
};

export const apiGetPickupPoint = (props) => async(dispatch) => {

  dispatch(setLoadingState('isLoadingPickupPoints', true));
  await dispatch(getPickupPoints(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetPickupPoint - Error: ', response);
      dispatch({ type: Types.GET_PICKUP_POINTS_FAILED });
      //dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetPickupPoint - Success: ', response);
      dispatch({
        type: Types.GET_PICKUP_POINTS_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState('isLoadingPickupPoints', false));
};

export const apiPutRenewScheduleReservation = (props) => async(dispatch) => {

  dispatch(setLoadingState(Types.SET_LOADING_RENEW_SCHEDULE_RESERVATION, true));
  await dispatch(putRenewScheduleReservation(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPutRenewScheduleReservation - Error: ', response);
      dispatch({ type: Types.PUT_RENEW_SCHEDULE_RESERVATION_FAILED });
      DialogManager.singleAlert(response.message);
      Routing.pop();
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPutRenewScheduleReservation- Success: ', response);
      dispatch({
        type: Types.POST_SCHEDULE_RESERVATION_SUCCESS,
        payload: response
      });
      Routing.route(Routing.lightBoxScheduleReservationInfo);
      dispatch(timeStart(response.timeleft, props.idInterval));
    }
  ));
  dispatch(setLoadingState(Types.SET_LOADING_RENEW_SCHEDULE_RESERVATION, false));
};

export const apiPostStartScheduleReservation = (props) => async(dispatch) => {

  dispatch(setLoadingState(Types.SET_LOADING_START_SCHEDULE_RESERVATION, true));
  await dispatch(postScheduleReservationStart(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostStartScheduleReservation - Error: ', response);
      DialogManager.singleAlert(response.message);
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostStartScheduleReservation- Success: ', response);
      dispatch({
        type: Types.POST_SCHEDULE_RESERVATION_SUCCESS,
        payload: response
      });
      dispatch(timeStart(response.timeleft, props.idInterval));
    }
  ));
  dispatch(setLoadingState(Types.SET_LOADING_START_SCHEDULE_RESERVATION, false));
};

export const apiPostCancelScheduleReservation = (props) => async(dispatch) => {

  dispatch(setLoadingState(Types.SET_LOADING_CANCEL_SCHEDULE_RESERVATION, true));
  await dispatch(postScheduleReservationCancel(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostScheduleReservation - Error: ', response);
      DialogManager.singleAlert(response.message);
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostScheduleReservation- Success: ', response);
      DialogManager.singleAlert(response.message);
      dispatch(timeCancel(props.idInterval));
    }
  ));
  dispatch(setLoadingState(Types.SET_LOADING_CANCEL_SCHEDULE_RESERVATION, false));
};

const calculateDiffTime = (dateEndReservation, ShowAlertInMS) => async(dispatch, getState) => {
  let now = moment(Utils.getCurrentDatetime()).format("DD/MM/YYYY HH:mm:ss");
  let time = moment(dateEndReservation,"DD/MM/YYYY HH:mm:ss").diff(moment(now,"DD/MM/YYYY HH:mm:ss"));
  if ( time <= 0) {
    dispatch(timeIsOver(getState().ScheduleReservationReducer.idInterval));
  } else {
    if (time === ShowAlertInMS ) {
      Routing.route(Routing.lightBoxScheduleReservationRenew);
    }
    dispatch(setTimeScheduleReservation((moment(time).format('HH:mm:ss'))));
  }
};

export const clearScheduleReservation = (value) => async(dispatch) => {
  dispatch({
    type: Types.CLEAR_SCHEDULE_RESERVATION,
    payload: value
  })
};

export const getArrayPickupPointsShops = (array) => {
  const newArray = [{value: 0, label: strings('placeholder.pickupPoints')}];
  array.map((item) => {
    newArray.push({
      value: item.id,
      label: item.name
    })
  });

  return newArray;
};

export const getArraySelectorLightBox = (array) => {
  let result = [];
  array.map((item) => {
    result.push({
      id:      item.id,
      name:    item.name,
      address: item.address,
    })
  });

  return result;
};

export const getPickupPoint = (data) => {
  return data && data.pickup_point ? data.pickup_point : null;
};

export const getTimeSlots = (pickupPoints, pickupPointsSelect) => {
  if (pickupPoints === undefined || pickupPoints === null) {
    return null;
  }

  const { timeslots } = pickupPoints;
  if (timeslots === undefined || timeslots === null) {
    return null;
  }

  // Get the timeslots of the pickup point selected from the shop selector.
  if (pickupPointsSelect) {
    let result = [];
    timeslots.forEach((item) => {
      if (item.pickup_point === pickupPointsSelect) {
        result = [...result, item];
      }
    });

    return result;
  }

  return timeslots;
};

export const getTimeSlotsFromPickupPoint = (data) => {
  const pickupPoint = getPickupPoint(data);
  if (pickupPoint === undefined || pickupPoint === null) {
    return null;
  }

  return getTimeSlots(pickupPoint);
};

export const setLoadingState = (type, value) => async(dispatch) => {
  dispatch({
    type: type,
    payload: value
  })
};

const setTimeScheduleReservation = (time) => async(dispatch) => {
  dispatch({
    type: Types.SET_TIME_SCHEDULE_RESERVATION,
    payload: time
  })
};

export const setScheduleSelect = (scheduleSelect) => async(dispatch) => {
  dispatch({
    type: Types.SET_SCHEDULE_SELECT,
    payload: scheduleSelect
  });
};

export const setScheduleReservation = () => async(dispatch) => {
  dispatch({
    type: Types.SET_SCHEDULE_RESERVATION,
  });
};

export const setScheduleState = ({ prop, value }) => async(dispatch) => {
  dispatch({
    type: Types.SET_SCHEDULE_STATE,
    payload: {prop, value}
  })
};

export const timeCancel = () => async(dispatch, getState) => {
  const {  idInterval } = getState().ScheduleReservationReducer;
  if (idInterval !== undefined){
    clearInterval(idInterval);
    dispatch({
      type: Types.CANCEL_TIME_SCHEDULE_RESERVATION,
    });
  }
};

export const timeIsOver = () => async(dispatch, getState) => {
  const {  idInterval } = getState().ScheduleReservationReducer;
  if (idInterval !== undefined){
    clearInterval(idInterval);
    dispatch({
      type: Types.TIME_IS_OVER_SCHEDULE_RESERVATION,
    });
  }
};

export const timeStart = (timeAdd, idInterval, dateEnd) => async(dispatch, getState) => {
  if (getState().ScheduleReservationReducer.idInterval !== undefined) {
    clearInterval(getState().ScheduleReservationReducer.idInterval);
  }

  let dateEndReservation = moment(Utils.getCurrentDatetime()).add(timeAdd, 'ms').format("DD/MM/YYYY HH:mm:ss");
  let ShowAlertInMS = convertMinutesOfMS(Math.ceil(getState().AppReducer.timeScheduleReservation / 10));
  let newIdInterval = setInterval(() => dispatch(calculateDiffTime(dateEndReservation, ShowAlertInMS)),1000);

  if (dateEnd !== dateEndReservation) {
    dispatch({
      type: Types.SET_DATE_END_RESERVATION,
      payload: dateEndReservation
    })
  }

  dispatch({
    type: Types.SET_ID_INTERVAL_SCHEDULE_RESERVATION,
    payload: newIdInterval
  });

};

/** *************** **/
/** PRIVATE METHODS **/
/** *************** **/
const convertMinutesOfMS = (minutes) => {
  const oneMinuteInMS = 60000;
  return minutes * oneMinuteInMS;
};

