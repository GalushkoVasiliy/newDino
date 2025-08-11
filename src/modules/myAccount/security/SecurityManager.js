import {strings} from "../../../resources/locales/i18n";

export const getFingerPrintActive = (data) => {
  return data && data.finger_print_active ? data.finger_print_active : '';
};

export const getTwoStepVerification = (data) => {
  return data && data.two_step_verification ? data.two_step_verification : '';
};

export const getRememberActiveSession = (data) => {
  return data && data.remember_active_session ? data.remember_active_session : '';
};

export const getUsername = (data) => {
  return data && data.username ? data.username : '';
};

export const getPhone = (data) => {
  return data && data.phone ? data.phone : '';
};

export const getPassword = (data) => {
  return data && data.password ? data.password : '';
};

export const getDeviceInfo = (data) => {
  return data && data.device_info ? data.device_info : '';
};

export const getCode = (data) => {
  return data && data.code ? data.code : '';
};

export const getCodeId = (data) => {
  return data && data.code_id ? data.code_id : '';
};

export const getMessageFingerPrintActive = (data) => {
  return data && data.message_finger_print_active ? data.message_finger_print_active : '';
};

export const getMessageTwoStepVerification = (data) => {
  return data && data.message_two_step_verification ? data.message_two_step_verification : '';
};

export const getMessageRememberActiveSession = (data) => {
  return data && data.message_remember_active_session ? data.message_remember_active_session : '';
};

export const getLabelFingerPrintActive = (data) => {
  return data && data.label_finger_print_active ? data.label_finger_print_active : strings('label.enableFingerprintAccess');
};

export const getLabelTwoStepVerification = (data) => {
  return data && data.label_two_step_verification ? data.label_two_step_verification : strings('label.twoStepVerification');
};

export const getLabelRememberActiveSession = (data) => {
  return data && data.label_remember_active_session ? data.label_remember_active_session : strings('label.recordToDevice');
};

