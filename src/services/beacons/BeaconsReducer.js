import Types from './Types';

const INITIAL_STATE = {
  userIsLocalized:     false,
  cashNotification:    false,
  welcomeNotification: false,
  sectionNotification: false,
  dateEndUserLocalizated: null
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    case Types.SET_BEACONS_DATA_PROPS:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.CLEAR_DATA_BEACONS:
      return { ...INITIAL_STATE };

    default:
      return state;
  }
};