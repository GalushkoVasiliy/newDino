import Types from './Types';

export const setOnboardingState = ({ prop, value }) => ({
  type: Types.SET_ONBOARDING_STATE,
  payload: { prop, value }
});
