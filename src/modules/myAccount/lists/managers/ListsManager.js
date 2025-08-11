
export default class ListsManager {

  static getCategory = (data) => {
    return data && data.category
      ? data.category : '';
  };

  static getId = (data) => {
    return data && data.wishlist_id
      ? data.wishlist_id : '';
  };

  static getItemId = (data) => {
    return data && data.item_id
      ? data.item_id : '';
  };

  static getItems = (data) => {
    return data && data.items
      ? data.items : [];
  };

  static getItemsCount = (data) => {
    return data && data.items_count
      ? data.items_count : '0';
  };

  static getName = (data) => {
    return data && data.name
      ? data.name : '';
  };

  static getSubscribed = (data) => {
    return data && data.subscribed
      ? data.subscribed : '';
  };

  static getSubsFrequency = (data) => {
    return data && data.subs_frequency
      ? data.subs_frequency : '';
  };

  static getWishListSubsRefresh = (data) => {
    return data && data.subs_refresh
      ? data.subs_refresh : '';
  };
}

