
export default class OrdersManager {

  static getBillingAddress = (data) => {
    return data && data.billing_address
      ? data.billing_address : null;
  };

  static getDeliveryCanShowMap = (data) => {
    return data && data.can_show_map
      ? data.can_show_map : '';
  };

  static getCouponsHomaiList = (data) => {
    return data && data.homai_discount_split
      ? data.homai_discount_split : [];
  };
  static getCanReviewShipping = (data) => {
    return data && data.can_review_shipping
      ? data.can_review_shipping : false;
  };

  static getCreatedAt = (data) => {
    return data && data.created_at
      ? data.created_at : '';
  };

  static getCity = (data) => {
    return data && data.city
      ? data.city : '';
  };

  static getCustomOptions = (data) => {
    return data && data.custom_options
      ? data.custom_options : '';
  };

  static getDeliveryDate = (data) => {
    return data && data.delivery_date
      ? data.delivery_date : '';
  };

  static getDeliveryCompletedAt = (data) => {
    return data && data.delivery_completed_at
      ? data.delivery_completed_at : '';
  };

  static getDeliveryDateEnd = (data) => {
    return data && data.delivery_date_end
      ? data.delivery_date_end : '';
  };

  static getDetail = (data) => {
    return data && data.comment
      ? data.comment : '';
  };

  static getDiscountBP = (data) => {
    return data && data.bp_discount_amount
      ? data.bp_discount_amount : "0,00 €";
  };

  static getDiscountAmount = (data) => {
    return data && data.discount_amount
      ? data.discount_amount : "0,00 €";
  };

  static getFirstName = (data) => {
    return data && data.firstname
      ? data.firstname : '';
  };

  static getLastName = (data) => {
    return data && data.lastname
      ? data.lastname : '';
  };

  static getOrderId = (data) => {
    return data && data.order_id
      ? data.order_id : '';
  };

  static getPaymentDescription = (data) => {
    return data && data.payment_description
      ? data.payment_description : '';
  };

  static getPhone = (data) => {
    return data && data.telephone
      ? data.telephone : '';
  };

  static getPostCode = (data) => {
    return data && data.postcode
      ? data.postcode : '';
  };

  static getRegionLabel = (data) => {
    return data && data.region_label
      ? data.region_label : '';
  };

  static getStreet = (data) => {
    return data && data.street
      ? data.street : '';
  };

  static getGrandTotal = (data) => {
    return data && data.grand_total
      ? data.grand_total : '';
  };

  static getCouponDiscountAmount = (data) => {
    return data && data.hispamer_coupon_discount_amount
      ? data.hispamer_coupon_discount_amount : '';
  };

  static getIncrementId = (data) => {
    return data && data.increment_id
      ? data.increment_id : '';
  };

  static getItems = (data) => {
    return data && data.items
      ? data.items : [];
  };

  static getShippingAddress = (data) => {
    return data && data.shipping_address
      ? data.shipping_address : null;
  };

  static getShippingAmount = (data) => {
    return data && data.shipping_amount
      ? data.shipping_amount : '';
  };

  static getShippingDescription = (data) => {
    return data && data.shipping_description
      ? data.shipping_description : '';
  };

  static getShippingReviewDone = (data) => {
    return data && data.shipping_review_done
      ? data.shipping_review_done : false;
  };

  static getStatusCode = (data) => {
    return data && data.status_code
      ? data.status_code : '';
  };

  static getStatusLabel = (data) => {
    return data && data.status_label
      ? data.status_label : '';
  };

  static getSubtotal = (data) => {
    return data && data.subtotal
      ? data.subtotal : '';
  };
}
