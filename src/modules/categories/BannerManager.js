
export default class BannerManager {

  static getImageUrl = (data) => {
    return data && data.image_url ?
      data.image_url : '';
  };

  static bannerType = (data) => {
    return data && data.banner_type ?
      data.banner_type : '';
  };

  static bannerTitle = (data) => {
    return data && data.banner_title ?
      data.banner_title : '';
  };

  static bannerValue = (data) => {
    return data && data.banner_value ?
      data.banner_value : '';
  };

  static bannerCategories = (data) => {
    return data && data.banner_categories ?
      data.banner_categories : '';
  };

  static bannerIncludeFilters = (data) => {
    return data && data.include_category_filters ?
      data.include_category_filters : false;
  };

  static bannerCategoriesFilters = (data) => {
    return data && data.category_filters ?
      data.category_filters : '';
  };

}