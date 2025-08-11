export const getSecurityInfo = (data) => {
  return data && data?.security_info || false
};

export const getSecurityInfoValidatedPhone = (data) => {
  return data && data?.security_info_validated_phone || false
};

export const getSecurityInfoFingerPrintActive = (data) => {
  return data && data?.security_info_finger_print_active || false
};

export const getEmail = (data) => {
  return data && data?.email || ''
};

export const getPhone = (data) => {
  return data && data?.phone || ''
};
