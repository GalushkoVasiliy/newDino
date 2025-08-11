export default class PaperTicketManager {
  static getAfterPayText = data => {
    return data && data.after_pay_text ? data.after_pay_text : '';
  };

  static getAppliedPromotions = data => {
    return data && data.applied_promotions ? data.applied_promotions : '';
  };

  static getBackLegalText = data => {
    return data && data.back_legal_text ? data.back_legal_text : '';
  };

  static getBillText = data => {
    return data && data.bill_text ? data.bill_text : '';
  };

  static getBpData = data => {
    return data && data.bp_data ? data.bp_data : '';
  };

  static getCif = data => {
    return data && data.cif ? data.cif : '';
  };

  static getCorporateName = data => {
    return data && data.corporate_name ? data.corporate_name : '';
  };

  static getDiscountAmount = data => {
    return data && data.discount_amount ? data.discount_amount : '';
  };

  static getDocumentText = data => {
    return data && data.document_text ? data.document_text : '';
  };

  static getExchangeAmount = data => {
    return data && data.exchange_amount ? data.exchange_amount : '';
  };

  static getGrandTotal = data => {
    return data && data.grand_total ? data.grand_total : '';
  };

  static getLogo = data => {
    return data && data.logo ? data.logo : '';
  };

  static getMerchantType = data => {
    return data && data.merchant_type ? data.merchant_type : '';
  };

  static getPaymentMethods = data => {
    return data && data.payment_methods ? data.payment_methods : '';
  };

  static getItems = data => {
    return data && data.items ? data.items : '';
  };

  static getTicketId = data => {
    return data && data.ticket_id ? data.ticket_id : '';
  };

  static getPaymentDetailText = data => {
    return data && data.payment_detail_text ? data.payment_detail_text : '';
  };

  static getExtraDetails = data => {
    return data && data.extra_details ? data.extra_details : '';
  };

  static getPromotions = data => {
    return data && data.promotions ? data.promotions : '';
  };

  static getPurchaseDate = data => {
    return data && data.purchase_date ? data.purchase_date : '';
  };

  static getPurchaseHour = data => {
    return data && data.purchase_hour ? data.purchase_hour : '';
  };

  static getShopName = data => {
    return data && data.shop_name ? data.shop_name : '';
  };

  static getShopCode = data => {
    return data && data.shop_code ? data.shop_code : '';
  };

  static getShopPhone = data => {
    return data && data.shop_phone ? data.shop_phone : '';
  };

  static getSubtotal = data => {
    return data && data.subtotal ? data.subtotal : '';
  };

  static getTicketQr = data => {
    return data && data.ticket_qr ? data.ticket_qr : '';
  };

  static getOperatorId = data => {
    return data && data.operator_id ? data.operator_id : '';
  };

  static getIsReturn = data => {
    return data && data.is_return ? data.is_return : '';
  };

  static getItemName = data => {
    return data && data.name ? data.name : '';
  };

  static getItemQty = data => {
    return data && data.qty ? data.qty : '';
  };

  static getItemPrice = data => {
    return data && data.price ? data.price : '';
  };

  static getItemRowTotal = data => {
    return data && data.row_total ? data.row_total : '';
  };

  static getItemCount = data => {
    return data && data.item_count ? data.item_count : '';
  };

  static getItemDescription = data => {
    return data && data.description ? data.description : '';
  };

  static getItemAmount = data => {
    return data && data.amount ? data.amount : '';
  };

  static getSpecialText = data => {
    return data && data.special_text ? data.special_text : '';
  };

  static getObtainedPromotions = data => {
    //obtained_promotions
    return data && data.obtained_promotions ? data.obtained_promotions : '';
  };
}
