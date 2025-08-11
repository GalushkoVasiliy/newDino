import Types from './Types';

const INITIAL_STATE = {
  delivery: [],
  deliveryTitle: '',
  message: '',
  pickup: [],
  pickupTitle: '',
  pickupPoints: [],
  pickupPointsObject: null,
  pickupPointsShops: [],
  pickupPointsSelect: 0,
  pickupPointsTitle: '',
  isLoading: false,
  isLoadingStart: false,
  isLoadingCancel: false,
  isLoadingRenew: false,
  time: '',
  scheduleDays: '',
  scheduleHours: '',
  scheduleSelect: undefined,
  shippingMethod: '',
  idInterval: undefined,
  dateEndReservation: undefined,
  scheduleReservation: undefined,
  taquillas: undefined,
  taquillaSelect: 0,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** SCHEDULE RESERVATION **/
    case Types.GET_SCHEDULE_RESERVATION_SUCCESS:
      return {
        ...state,
        delivery: action.payload.delivery.timeslots,
        deliveryTitle: action.payload.delivery.carrier_title,
        message: action.payload.message,
        pickup: action.payload.pickup.timeslots,
        pickupTitle: action.payload.pickup.carrier_title,
        pickupPoints: action.payload.pickup_point.timeslots,
        pickupPointsObject: action.payload.pickup_point,
        pickupPointsTitle: action.payload.pickup_point.carrier_title,
        taquillas: action.payload.taquillas_taquillas,
      };

    case Types.GET_PICKUP_POINTS_SUCCESS:
      return {
        ...state,
        pickupPointsShops: action.payload.pickup_points,
      };

    /** UPDATE STATE **/
    case Types.GET_SCHEDULE_RESERVATION_FAILED:
      return {
        ...state,
        scheduleSelect: undefined,
        idInterval: undefined,
        scheduleReservation: undefined,
      };

    case Types.CANCEL_TIME_SCHEDULE_RESERVATION:
      return {
        ...state,
        time: INITIAL_STATE.time,
        idInterval: INITIAL_STATE.idInterval,
        scheduleReservation: INITIAL_STATE.scheduleReservation,
        dateEndReservation: INITIAL_STATE.dateEndReservation,
        scheduleSelect: INITIAL_STATE.scheduleSelect,
        scheduleDays: INITIAL_STATE.scheduleDays,
        scheduleHours: INITIAL_STATE.scheduleHours,
      };

    case Types.CLEAR_SCHEDULE_RESERVATION:
      return {
        ...INITIAL_STATE,
        scheduleReservation: state.scheduleReservation,
        idInterval: state.idInterval,
        dateEndReservation: state.dateEndReservation,
        scheduleSelect: state.scheduleSelect,
        shippingMethod: state.shippingMethod,
        deliveryTitle: state.deliveryTitle,
        pickupTitle: state.pickupTitle,
        pickupPointsTitle: state.pickupPointsTitle,
      };

    case Types.TIME_IS_OVER_SCHEDULE_RESERVATION:
      return {
        ...state,
        scheduleSelect: state.scheduleSelect,
        time: '00:00:00',
        idInterval: INITIAL_STATE.idInterval,
        dateEndReservation: INITIAL_STATE.dateEndReservation,
      };

    case Types.SET_ID_INTERVAL_SCHEDULE_RESERVATION:
      return { ...state, idInterval: action.payload };

    case Types.SET_LOADING_SCHEDULE_RESERVATION:
      return { ...state, isLoading: action.payload };

    case Types.SET_LOADING_START_SCHEDULE_RESERVATION:
      return { ...state, isLoadingStart: action.payload };

    case Types.SET_LOADING_CANCEL_SCHEDULE_RESERVATION:
      return { ...state, isLoadingCancel: action.payload };

    case Types.SET_LOADING_RENEW_SCHEDULE_RESERVATION:
      return { ...state, isLoadingRenew: action.payload };

    case Types.SET_TIME_SCHEDULE_RESERVATION:
      return { ...state, time: action.payload };

    case Types.SET_SCHEDULE_SELECT:
      return { ...state, scheduleSelect: action.payload };

    case Types.SET_SCHEDULE_DAY_SELECT:
      return { ...state, scheduleDaySelect: action.payload };

    case Types.POST_SCHEDULE_RESERVATION_SUCCESS:
      return { ...state, scheduleReservation: action.payload };

    case Types.SET_DATE_END_RESERVATION:
      return { ...state, dateEndReservation: action.payload };

    case Types.SET_SCHEDULE_RESERVATION:
      return {
        ...state,
        scheduleReservation: INITIAL_STATE.scheduleReservation,
        scheduleSelect: INITIAL_STATE.scheduleSelect,
        scheduleDays: INITIAL_STATE.scheduleDays,
        scheduleHours: INITIAL_STATE.scheduleHours,
      };

    case Types.SET_SCHEDULE_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
