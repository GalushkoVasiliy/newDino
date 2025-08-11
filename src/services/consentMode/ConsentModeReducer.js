import Types from './Types';

const INITIAL_STATE = {
  userShownModal: false,
  acceptFunctionality: true,
  acceptAdvertising: false,
  acceptTechnical: false,
  acceptAnalytical: false,
  iosStatusTracking: '',
};
export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** EXTRA INFO **/
    case Types.SET_CONSENT_MODE_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
