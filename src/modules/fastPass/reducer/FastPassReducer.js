import Types from '../Types';

const INITIAL_STATE = {
  affluenceMessage: "",
  dataTimeslots: null,
  queueMessage: "",
  queueNumber: "",
  isLoadingDelFastPassBook: false,
  isLoadingFastPass: false,
  isLoadingFastPassAffluence: false,
  isLoadingFastPassTimeslots: false,
  isLoadingPostFastPassBook: false,
  schedulePeople: null,
  scheduleHours: null,
  bookedAt: null,
  customerId: null,
  id: null,
  people: null,
  qr: null,
  timeslotId: null,
  timeslot: null,
  isActive: false,
  idInterval: 0
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_FAST_PASS:
      return { ...INITIAL_STATE };

    /** FAST PASS AFFLUENCE **/
    case Types.DEL_FAST_PASS_BOOK_SUCCESS:
      return {
        ...state,
        isActive: false,
        scheduleHours: null,
        schedulePeople: null,
        idInterval: 0,
        qr: "",
      };

    case Types.GET_FAST_PASS_AFFLUENCE_SUCCESS:
      return {
        ...state,
        affluenceMessage: action.payload.affluence_message,
        queueMessage: action.payload.queue_message,
        queueNumber: action.payload.queue_number,
      };

    case Types.GET_FAST_PASS_TIMESLOTS_SUCCESS:
      return {
        ...state,
        dataTimeslots: action.payload.timeslots,
      };

    case Types.GET_FAST_PASS_BOOK_SUCCESS:
    case Types.POST_FAST_PASS_BOOK_SUCCESS:
      return {
        ...state,
        bookedAt: action.payload.booked_at,
        customerId: action.payload.customer_id,
        id: action.payload.id,
        people: action.payload.people,
        qr: action.payload.qr,
        timeslotId: action.payload.timeslot_id,
        isActive: true,
        timeslot: action.payload.timeslot
      };

    case Types.GET_FAST_PASS_BOOK_FAILED:
      return {
        ...INITIAL_STATE
      };

    /** UPDATE STATE **/
    case Types.SET_FAST_PASS_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
