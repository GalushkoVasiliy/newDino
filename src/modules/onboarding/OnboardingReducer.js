import Types from './Types';

const INITIAL_STATE = {
  showOnboarding: true
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** UPDATE STATE **/
    case Types.SET_ONBOARDING_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
