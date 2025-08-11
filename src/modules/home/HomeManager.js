export const BannerType = {
  BANNER: 'banner',
  BANNER_CATEGORY: 'banner_category',
  BANNER_PRODUCT: 'banner_product',
  BANNER_SECTION: 'banner_section',
  BANNER_SPONSORED: 'banner_sponsored',
  BANNER_SHOP: 'banner_shop_container',
  BANNER_SOPLADERA: 'banner_sopladera',
  BANNER_ANNIVERSARY: 'banner_anniversary',
  BANNER_BLACK_FRIDAY: 'banner_blackfriday',
};

export default class HomeManager {

  static getImageUrl = (data) => {
    return data && data.banner && data.banner.image_url ?
      data.banner.image_url : '';
  };

  static bannerType = (data) => {
    return data && data.banner && data.banner.banner_type ?
      data.banner.banner_type : '';
  };

  static bannerTitle = (data) => {
    return data && data.banner && data.banner.banner_title ?
      data.banner.banner_title : '';
  };

  static bannerValue = (data) => {
    return data && data.banner && data.banner.banner_value ?
      data.banner.banner_value : '';
  };

  static bannerCategories = (data) => {
    return data && data.banner && data.banner.banner_categories ?
      data.banner.banner_categories : '';
  };

  static bannerIncludeFilters = (data) => {
    return data && data.banner && data.banner.include_category_filters ?
      data.banner.include_category_filters : false;
  };

  static bannerCategoriesFilters = (data) => {
    return data && data.banner && data.banner.category_filters ?
      data.banner.category_filters : '';
  };

}
