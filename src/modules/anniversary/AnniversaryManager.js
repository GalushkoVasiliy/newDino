export const BannerType = {
  BANNER: 'banner',
  BANNER_CATEGORY: 'banner_category',
  BANNER_PRODUCT: 'banner_product',
  BANNER_SECTION: 'banner_section',
  BANNER_SPONSORED: 'banner_sponsored',
  BANNER_SHOP: 'banner_shop_container',
  BANNER_SOPLADERA: 'banner_sopladera',
  BANNER_ANNIVERSARY: 'banner_anniversary',
};

export default class AnniversaryManager {
  static getActive = data => {
    return data && data.is_active ? data.is_active : false;
  };

  static getIslands = data => {
    return data && data.islands ? data.islands : [];
  };

  static getTextPromoFooter = data => {
    return data && data.text_promo_footer ? data.text_promo_footer : '';
  };

  static getTextEmailPromotion = data => {
    return data && data.text_email_promotion ? data.text_email_promotion : '';
  };

  static getTextPromoHeader = data => {
    return data && data.text_promo_header ? data.text_promo_header : '';
  };

  static getTextTermsPromotion = data => {
    return data && data.text_terms_promotion ? data.text_terms_promotion : '';
  };

  static getTextWeeklyPromotionFooter = data => {
    return data && data.text_weekly_promotion_footer
      ? data.text_weekly_promotion_footer
      : '';
  };

  static getTextWeeklyPromotionHeader = data => {
    return data && data.text_weekly_promotion_header
      ? data.text_weekly_promotion_header
      : '';
  };

  static getTittle = data => {
    return data && data.tittle ? data.tittle : '';
  };

  static getTittleWeeklyPromotion = data => {
    return data && data.tittle_weekly_promotion
      ? data.tittle_weekly_promotion
      : '';
  };

  static getImagePromo = data => {
    return data && data.image_promo ? data.image_promo : '';
  };

  static getImageWeeklyPromo = data => {
    return data && data.image_weekly_promotion
      ? data.image_weekly_promotion
      : '';
  };

  static getUrlPageTermsPromotion = data => {
    return data && data.url_page_terms_promotion
      ? data.url_page_terms_promotion
      : '';
  };
}
