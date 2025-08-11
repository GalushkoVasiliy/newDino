import Types from './Types';

export const setConsentModeState = ({ prop, value }) => ({
  type: Types.SET_CONSENT_MODE_STATE,
  payload: { prop, value },
});
