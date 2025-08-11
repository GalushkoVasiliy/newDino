
export const getBalance = (data) => {
  return data && data.balance ? data.balance : '';
};

export const getCardMovementAmount = (data) => {
  return data && data.amount ? data.amount : '';
};

export const getCardMovementOrderId = (data) => {
  return data && data.order_id ? data.order_id : '';
};

export const getCardMovementStoreName = (data) => {
  return data && data.store_name ? data.store_name : '';
};

export const getCardMovementTransactionDate = (data) => {
  return data && data.transaction_date ? data.transaction_date : '';
};

export const getCardMovementType = (data) => {
  return data && data.type ? data.type : '';
};

export const getCardNumber = (data) => {
  return data && data.card_number ? data.card_number : '';
};

export const getCardPkPass = (data) => {
  return data && data.card_pkpass ? data.card_pkpass : '';
};

export const getCardQR = (data) => {
  return data && data.card_qr ? data.card_qr : '';
};

export const getEntityId = (data) => {
  return data && data.entity_id ? data.entity_id : '';
};