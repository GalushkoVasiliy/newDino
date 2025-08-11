
export const getBalanceInfoBP = (data) => {
  return data && data.bp_balance_info ? data.bp_balance_info : '';
};

export const getBalanceInfoBPAmountText = (data) => {
  return data && data.amount_text ? data.amount_text : '';
};

export const getBalanceInfoBPExpirationText = (data) => {
  return data && data.expiration_text ? data.expiration_text : '';
};

export const getBalanceInfoBPTotalAmount = (data) => {
  return data && data.total_amount ? data.total_amount : "0 €";
};

export const getBalanceInfoHD = (data) => {
  return data && data.hd_balance_info ? data.hd_balance_info : '';
};

export const getBalanceInfoHDAmountText = (data) => {
  return data && data.amount_text ? data.amount_text : '';
};

export const getBalanceInfoHDExpirationText = (data) => {
  return data && data.expiration_text ? data.expiration_text : '';
};

export const getBalanceInfoHDTotalAmount = (data) => {
  return data && data.total_amount ? data.total_amount : "0 €";
};

export const getCardId = (data) => {
  return data && data.bp_card_id ? data.bp_card_id : '';
};

export const getCardNumber = (data) => {
  return data && data.number ? data.number : '';
};

export const getCardQR = (data) => {
  return data && data.bp_card_qr ? data.bp_card_qr : '';
};

export const getMovementAccumulated = (data) => {
  return data && data.accumulated ? data.accumulated : '';
};

export const getMovementAmount = (data) => {
  return data && data.amount ? data.amount : '';
};

export const getMovementBurned = (data) => {
  return data && data.burned ? data.burned : '';
};

export const getMovementDate = (data) => {
  return data && data.date ? data.date : '';
};

export const getMovementId = (data) => {
  return data && data.reference ? data.reference : '';
};

export const getMovementName = (data) => {
  return data && data.store ? data.store : '';
};

export const getMovementReference = (data) => {
  return data && data.reference ? data.reference : '';
};

export const getPlanBpActive = (data) => {
  return data.plan_bp_active || '';
};

export const getPlanBpLoginUrl = (data) => {
  return data.plan_bp_login_url || '';
};

export const getPlanBpResetUrl = (data) => {
  return data.plan_bp_reset_url || '';
};

export const getPlanBpHomeUrl = (data) => {
  return data.plan_bp_home_url || '';
};

export const getPlanBpHomeText = (data) => {
  return data.plan_bp_home_text || '';
};
