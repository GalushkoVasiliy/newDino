import Utils from '../../../../utils/Utils.js';

export default class CouponsManager {
  static getBalance = data => {
    return data && data.balance ? data.balance : '';
  };

  static getCode = data => {
    return data && data.coupon_code ? data.coupon_code : '';
  };

  static getCouponHomaiAmount = data => {
    return data && data.amount ? `-${data.amount}` : '';
  };

  static getCouponHomaiLabel = data => {
    return data && data.label ? data.label : '';
  };

  static getEnabled = data => {
    return data && data.enabled ? data.enabled : '';
  };

  static getEnabledCheckout = data => {
    return data && data.enabled_checkout ? data.enabled_checkout : '';
  };

  static getShortDescription = data => {
    return data && data.short_description ? data.short_description : '';
  };

  static getLongDescription = data => {
    return data && data.long_description ? data.long_description : '';
  };

  static getEndDate = data => {
    return data && data.end_date
      ? Utils.formatDateTime(data.end_date, 'L')
      : '';
  };

  static getStartDate = data =>
    data?.start_date && Utils.formatDateTime(data?.start_date, 'L');

  static getLastUseDate = data => {
    return data && data.last_use_date
      ? Utils.formatDateTime(data.last_use_date, 'L')
      : '';
  };

  static getImage = data => {
    return data && data.image_url ? data.image_url : '';
  };

  static getName = data => {
    return data && data.name ? data.name : '';
  };

  static getManualSelection = data => {
    return data && data.manual_selection ? data.manual_selection : '';
  };

  static getRealm = data => {
    return data && data.realm ? data.realm : '';
  };

  static getStartDate = data => {
    return data && data.start_date
      ? Utils.formatDateTime(data.start_date, 'L')
      : '';
  };

  static getOnboardingRespawnTime = data => {
    return data && data.onboarding_respawn_time
      ? parseInt(data.onboarding_respawn_time)
      : 0;
  };

  static getDefaultCouponImage = data => {
    return data && data.default_coupon_image ? data.default_coupon_image : '';
  };

  static getIsMagentoCoupon = data => {
    return data && data.is_magento_coupon ? data.is_magento_coupon : '';
  };
}
