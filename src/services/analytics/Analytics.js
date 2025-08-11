import analytics from '@react-native-firebase/analytics';
import TagsAnalytics from './TagsAnalytics';

export default class Analytics {

  static setCurrentScreen = (key) => {
    analytics().logScreenView({
      screen_name: key,
      screen_class: key,
    });
  };

  static logEvent = (key, params) => {
    console.log("/*********/");
    console.log("key aa", key);
    console.log("params aa", params);
    console.log("/*********/");
    analytics().logEvent(key, params);
  };

  static logEventViewCategories = (id, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventViewItemList, {
      "item_category": id,
      "store_code":    storeCode,
    })
  };

  static logEventViewFastPass = (nameShop, time, people ) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventFastPass, {
      "shop_name": nameShop,
      "time_schedule": time,
      "people": people,
    })
  };

  static logEventViewItem = (sku, name, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventViewItem, {
      "item_id":    sku ,
      "item_name":  name,
      "store_code": storeCode,
    })
  };

  static logEventViewItemOffer = (sku, name, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventPresentOffer, {
      "item_id":    sku ,
      "item_name":  name,
      "store_code": storeCode,
    })
  };

  static logEventViewSearch = (search, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventSearch, {
      "search_term": search,
      "store_code":  storeCode
    })
  };

  static AnalyticsEventNewsView = (newsId, newsName, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventNewsView, {
      "news_id":    newsId,
      "news_name":  newsName,
      "store_code": storeCode
    })
  };

  static AnalyticsEventRecipeView = (recipeId, recipeName, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventRecipeView, {
      "recipe_id":   recipeId,
      "recipe_name": recipeName,
      "store_code":  storeCode
    })
  };

  static AnalyticsEventHomeClick = (bannerName, bannerCategories, bannerType, bannerValue, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventRecipeOffersClick, {
      "banner_name":  bannerName,
      "banner_value": bannerValue,
      "banner_type":  bannerType,
      "store_code":   storeCode,
    })
  };

  static AnalyticsEventRecipeAddToCart = (itemId, itemName, itemQuantity, itemPrice, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventRecipeAddToCart, {
      "item_id":       itemId,
      "item_name":     itemName,
      "item_quantity": itemQuantity,
      "item_price":    itemPrice,
      "store_code":    storeCode,
    })
  };

  static AnalyticsEventSearchStore = (islandName, locationName, postalCode, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventSearchStore, {
      "island_name":   islandName,
      "location_name": locationName,
      "postal_code":   postalCode,
      "store_code":    storeCode,
    })
  };

  static AnalyticsEventSearchStoreResults = (shopId, shopName, idIsland) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventSearchStoreResults, {
      "idTienda":    shopId,
      "nombreTienda":  shopName,
      "idIsla":  idIsland,
    })
  };


  static AnalyticsEventTicketAnniversary2020OK = (ticket, nameIsland) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventTicketAnniversary2020OK, {
      "ticket": ticket,
      "name_island": nameIsland
    })
  };

  static AnalyticsEventTicketAnniversary2020KO = (ticket, nameIsland) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventTicketAnniversary2020KO, {
      "ticket": ticket,
      "name_island": nameIsland
    })
  };

  static AnalyticsEventEcommercePurchase = (orderId, orderTotal, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventEcommercePurchase, {
      "order_id":    orderId,
      "order_total": orderTotal,
      "store_code":  storeCode,
    })
  };

  static AnalyticsEventHomeBannerClick = (bannerName, bannerCategories, bannerType, bannerValue, storeCode) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeBannerClick, {
      "banner_name": bannerName,
      "banner_categories": bannerCategories,
      "banner_value": bannerValue,
      "banner_type": bannerType,
      "store_code": storeCode,
    })
  };

  static AnalyticsEventUserActivity = (userId, appSection) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventUserActivity, {
      "user_id": userId,
      "app_section": appSection,
    })
  };

  static AnalyticsEventPurchaseRating = (rating, userId, shopId, shopName, ticketId, timer) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventPurchaseRating, {
      "rating": rating,
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
      "timer": timer,
    })
  };

  static AnalyticsEventPurchaseRatingPushNotification = (userId, timer) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventPurchaseRatingPushNotification, {
      "user_id": userId,
      "timer": timer,
    })
  };

  static AnalyticsEventHomeDeliveryRating = (rating, userId, shopId, shopName, ticketId, timer) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeDeliveryRating, {
      "rating": rating,
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
      "timer": timer,
    })
  };

  static AnalyticsEventHomeDeliveryRatingPushNotification = (userId, timer) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeDeliveryRatingPushNotification, {
      "user_id": userId,
      "timer": timer,
    })
  };

  static AnalyticsEventPurchaseRatingView = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventPurchaseRatingView, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventHomeDeliveryView = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeDeliveryView, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventPurchaseRatingRefused = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventPurchaseRatingRefused, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventHomeDeliveryRefused = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeDeliveryRefused, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventDigitalTicketQrClick = (userId, shopId, shopName) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventDigitalTicketQrClick, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
    })
  };

  static AnalyticsEventDigitalTicket = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventDigitalTicket, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventDinoTurn = (turn, userId, shopId, shopName, geolocation, timer) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventDinoTurn, {
      "turn": turn,
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "geolocation": geolocation,
      "timer": timer,
    })
  };

  static AnalyticsEventDinoTurnThreeTurnsLeft = (turn, userId, shopId, shopName, geolocation, timer) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventDinoTurnThreeTurnsLeft, {
      "turn": turn,
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "geolocation": geolocation,
      "timer": timer,
    })
  };

  static AnalyticsEventBrochureAccess = (userId, nameIsland) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventBrochureAccess, {
      "user_id": userId,
      "name_island": nameIsland,
    })
  };

  static AnalyticsEventHomeDeliverySectionAccess = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeDeliverySectionAccess, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventHomeDeliveryMapClick = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeDeliveryMapClick, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventHomeDeliverySummaryClick = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventHomeDeliverySummaryClick, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };

  static AnalyticsEventRequestInvoiceClick = (userId, shopId, shopName, ticketId) => {
    Analytics.logEvent(TagsAnalytics.AnalyticsEventRequestInvoiceClick, {
      "user_id": userId,
      "shop_id": shopId,
      "shop_name": shopName,
      "ticket_id": ticketId,
    })
  };



















}
