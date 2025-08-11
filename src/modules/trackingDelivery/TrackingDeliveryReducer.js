import Types from "./Types";

const INITIAL_STATE = {
 location: null,
 digitalTicketDelivery: null,
 showView: false,
 itemSelect: null,
 errorDelivery: false,
  dataDelivery: null
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    case Types.CLEAR_DATA_TRACKING_DELIVERY:
      return { ...INITIAL_STATE };

    case Types.SET_TRACKING_DELIVERY_SUCCESS:
      return { ...state, location: action.payload, errorDelivery: false };

    case Types.SET_DIGITAL_TRACKING_DELIVERY_SUCCESS:
      return { ...state, digitalTicketDelivery: action.payload };

    case Types.SET_SHOW_VIEW:
      return { ...state, showView: true };

    case Types.SET_ITEM_SELECT:
      return { ...state, itemSelect: action.payload };

    case Types.SET_TRACKING_DELIVERY_FAILED:
      return  { ...state, errorDelivery: true };

    /** UPDATE STATE **/
    case Types.SET_TRACKING_DELIVERY_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
