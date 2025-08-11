
export const getTicketCreatedAt = (data) => {
  return data && data.created_at ? data.created_at : '';
};

export const getTicketEntityId = (data) => {
  return data && data.entity_id ? data.entity_id : '';
};

export const getTicketGrandTotal = (data) => {
  return data && data.grand_total ? data.grand_total : '';
};

export const getHasDelivery = (data) => {
  return data && data.has_delivery ? data.has_delivery : '';
};

export const getTicketId = (data) => {
  return data && data.ticket_id ? data.ticket_id : '';
};

export const getTicketInvoiceNumber = (data) => {
  return data && data.invoice_number ? data.invoice_number : '';
};

export const getTicketItems = (data) => {
  return data && data.items ? data.items : [];
};

export const getTicketIsTicket = (data) => {
  return data && data.is_ticket ? data.is_ticket : '';
};

export const getTicketShopId = (data) => {
  return data && data.shop_id ? data.shop_id : '';
};

export const getTicketPaymentMethod = (data) => {
  return data && data.payment_method ? data.payment_method : '';
};

export const getTicketPaymentMethods = (data) => {
  return data && data.payment_methods ? data.payment_methods : '';
};

export const getTicketShippingStatus = (data) => {
  return data && data.shipping_status ? data.shipping_status : '';
};

export const getTicketShopIsRated = (data) => {
  return data && data.is_rated ? data.is_rated : false;
};

export const getTicketShopName = (data) => {
  return data && data.shop_name ? data.shop_name : '';
};

export const getTicketStatusCode = (data) => {
  return data && data.status_code ? data.status_code : '';
};

export const getTicketStatusLabel = (data) => {
  return data && data.status_label ? data.status_label : '';
};

