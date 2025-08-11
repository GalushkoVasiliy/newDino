import { MeasureUnit } from '../../product/managers/AttributeTypes';

const imageSeparator = '_';
const imageSuffix = '.jpg';
const codeAnniversary = 'anniversary';
const codeBackFriday = 'blackfriday';

export default class getCartItemsCartManager {
  static getCartAppliedCoupons = data => {
    let appliedCoupons = [];
    if (
      data &&
      data.homai_coupon_codes &&
      data.homai_coupon_codes instanceof Array
    ) {
      appliedCoupons = [...data.homai_coupon_codes];
    }
    if (data && data.coupon_code) {
      appliedCoupons.push(data.coupon_code);
    }
    return appliedCoupons;
  };

  static getGiftCartDiscount = data => {
    return data && data.gift_card_discount_amount
      ? data.gift_card_discount_amount
      : '';
  };

  static getGiftCartDescription = data => {
    return data && data.gift_card_discount_description
      ? data.gift_card_discount_description
      : '';
  };

  static getCartHomaiCouponsList = data => {
    return data && data.homai_discount_split ? data.homai_discount_split : [];
  };

  static getCartItems = data => {
    return data && data.items ? data.items : [];
  };

  static getCouponCode = data => {
    return data && data.coupon_code ? data.coupon_code : '';
  };

  static getCouponCodeHispamer = data => {
    return data && data.hispamer_coupon_code ? data.hispamer_coupon_code : '';
  };

  static getCouponCodeHispamerDiscountAmount = data => {
    return data && data.hispamer_coupon_discount_amount
      ? data.hispamer_coupon_discount_amount
      : '';
  };

  static getCouponCodeHispamerUse = data => {
    return data && data.use_hispamer_coupon ? data.use_hispamer_coupon : false;
  };

  static getCustomOptions = data => {
    return data && data.custom_options
      ? data.custom_options.sort((a, b) => a.position - b.position) // Sort by position (ASC)
      : [];
  };

  static getDinoBPBalanceInfo = data => {
    return data && data.bp_balance_info ? data.bp_balance_info : [];
  };

  static getDinoBPBurnBPCard = data => {
    return data && data.burn_bp_card ? data.burn_bp_card : false;
  };

  static getDinoBPCanBurnBPCard = data => {
    return data && data.can_burn_bp_card ? data.can_burn_bp_card : false;
  };

  static getDinoBPCard = data => {
    return data && data.bp_card ? data.bp_card : '';
  };

  static getDinoBPDiscountAmount = data => {
    return data && data.bp_discount_amount ? data.bp_discount_amount : '';
  };

  static getDinoBPUseBPCard = data => {
    return data && data.use_bp_card ? data.use_bp_card : false;
  };

  static getDiscountAmount = data => {
    return data && data.discount_amount ? data.discount_amount : '';
  };

  static getDiscountDescription = data => {
    return data && data.discount_description ? data.discount_description : '';
  };

  static getDiscountTotalAmount = data => {
    return data && data.total_discount_amount ? data.total_discount_amount : '';
  };

  static getDinitosQuantity = data => {
    return data && data.total_dinitos_qty ? data.total_dinitos_qty : '';
  };

  static getAnniversary = data => {
    if (data) {
      let anniversary = { label: '', value: '' };

      data.map(item => {
        if (item.key === 'label') {
          anniversary.label = item.value;
        }
        if (item.key === 'qty') {
          anniversary.value = item.value;
        }
      });

      return anniversary;
    }
    return '';
  };

  static getAnniversaryInfo = data => {
    if (data && data.extra_info) {
      let value = '';
      data.extra_info.map(item => {
        if (item.code === codeAnniversary) {
          value = item.info;
        }
      });
      return value;
    }
    return '';
  };

  static getBlackFriday = data => {
    if (data && data.extra_info) {
      let value = '';
      data.extra_info.map(item => {
        if (item.code === codeBackFriday) {
          value = item.info;
        }
      });
      return value;
    }
    return '';
  };

  static getBlackFridayInfo = data => {
    if (data) {
      let backFriday = { label: '', value: '', enable: false };

      data.map(item => {
        if (item.key === 'label_info_checkout') {
          backFriday.label = item.value;
        }
        if (item.key === 'info_checkout') {
          backFriday.value = item.value;
        }

        if (item.key === 'show_text_in_checkout') {
          backFriday.enable = item.value === '1';
        }
      });

      return backFriday;
    }
    return '';
  };

  static getGrandTotal = data => {
    return data && data.grand_total ? data.grand_total : '';
  };

  static getItemId = data => {
    return data && data.item_id ? data.item_id : '';
  };

  static getName = data => {
    return data && data.name ? data.name : '';
  };

  static getMinOrderQty = data => {
    return data && data.min_order_qty ? data.min_order_qty : '';
  };

  static getPrice = data => {
    return data && data.price ? data.price : '';
  };

  static getProductDinitos = data => {
    return data && data.dinitos_qty ? data.dinitos_qty : '';
  };

  static getProductHasDinitos = data => {
    return data && data.has_dinitos ? data.has_dinitos : false;
  };

  static getProductPromotion = data => {
    return data && data.promotion ? data.promotion : '';
  };

  static getProductId = data => {
    return data && data.product_id ? data.product_id : '';
  };

  static getMainImage = data => {
    return data && data.image
      ? `${data.image}${imageSeparator}${1}${imageSuffix}`
      : '';
  };

  static getQty = data => {
    return data && data.qty ? data.qty : '';
  };

  static getQtyKgs = qty => {
    return qty ? parseInt(qty) : '';
  };

  static getQtyGrs = qty => {
    const qtyKgs = qty ? parseInt(qty) : '';
    return qty ? Math.round((parseFloat(qty) - qtyKgs) * 1000) : '';
  };

  static getRowTotal = data => {
    return data && data.row_total ? data.row_total : '';
  };

  static getShippingAmount = data => {
    return data && data.shipping_amount ? data.shipping_amount : '';
  };

  static getSpecialPrice = data => {
    return data && data.special_price ? data.special_price : '';
  };

  static getSubtotal = data => {
    return data && data.subtotal ? data.subtotal : '';
  };

  static getSubtotalWithDiscount = data => {
    return data && data.subtotal_with_discount
      ? data.subtotal_with_discount
      : '';
  };

  static getTotalItemsQty = data => {
    return data && data.total_items_qty ? data.total_items_qty : 0;
  };

  static getZoneDescription = data => {
    return data && data.zone_description ? data.zone_description : '';
  };

  static quantityDecrease = (quantity, quantityDefault, unit) => {
    if (!quantity) {
      quantity = quantityDefault;
    }

    // UN: 1 | KG: 50
    const factor = unit === MeasureUnit.UN ? 1 : 0.05;
    const value = quantity > quantityDefault ? quantity - factor : quantity;
    return unit === MeasureUnit.UN ? value : value.toFixed(3);
  };

  static quantityIncrease = (quantity, unit) => {
    if (!quantity) {
      quantity = 0;
    }

    // UN: 1 | KG: 50
    const factor = unit === MeasureUnit.UN ? 1 : 0.05;
    const value = quantity + factor < 1000 ? quantity + factor : quantity;
    return unit === MeasureUnit.UN ? value : value.toFixed(3);
  };

  static quantity = (quantity, quantityDefault, unit) => {
    if (!quantity) {
      quantity = quantityDefault;
    }

    // UN: 1 | KG: 50
    const value = quantity > quantityDefault ? quantity : quantityDefault;
    return unit === MeasureUnit.UN ? value : value.toFixed(3);
  };
}
