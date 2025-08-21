// New Routing class for React Navigation compatibility
// This replaces the old react-native-router-flux Actions

import { CommonActions, StackActions } from '@react-navigation/native';

let navigationRef = null;

export const setNavigationRef = (ref) => {
  navigationRef = ref;
};

export const navigate = (routeName, params = {}) => {
  if (navigationRef) {
    navigationRef.navigate(routeName, params);
  }
};

export const push = (routeName, params = {}) => {
  if (navigationRef) {
    navigationRef.dispatch(StackActions.push(routeName, params));
  }
};

export const pop = (count = 1) => {
  if (navigationRef) {
    navigationRef.dispatch(StackActions.pop(count));
  }
};

export const popToTop = () => {
  if (navigationRef) {
    navigationRef.dispatch(StackActions.popToTop());
  }
};

export const reset = (routes = [], index = 0) => {
  if (navigationRef) {
    navigationRef.dispatch(
      CommonActions.reset({
        index,
        routes,
      })
    );
  }
};

export const goBack = () => {
  if (navigationRef && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
};

// Additional navigation functions for compatibility
export const replace = (routeName, params = {}) => {
  if (navigationRef) {
    navigationRef.dispatch(StackActions.replace(routeName, params));
  }
};

export const pushToTop = (routeName, params = {}) => {
  if (navigationRef) {
    navigationRef.dispatch(StackActions.push(routeName, params));
  }
};

export const drawerOpen = () => {
  // For compatibility - drawer functionality would need to be implemented separately
  console.warn('drawerOpen: Drawer functionality not implemented in React Navigation');
};

export const drawerClose = () => {
  // For compatibility - drawer functionality would need to be implemented separately
  console.warn('drawerClose: Drawer functionality not implemented in React Navigation');
};

export const lightbox = (routeName, params = {}) => {
  // For compatibility - lightbox functionality would need to be implemented separately
  console.warn('lightbox: Lightbox functionality not implemented in React Navigation');
  navigate(routeName, params);
};

export const modal = (routeName, params = {}) => {
  // For compatibility - modal functionality would need to be implemented separately
  console.warn('modal: Modal functionality not implemented in React Navigation');
  navigate(routeName, params);
};

  // Route names (same as in old Routing.js)
  export const ROUTES = {
    // APP
    APP: 'App',
    
    // Auth
    LOGIN: 'Login',
    LOGIN_PASSWORD: 'LoginPassword',
    REGISTER: 'Register',
    REMEMBER_PASSWORD: 'RememberPassword',
    REMEMBER_PASSWORD_MESSAGE: 'RememberPasswordMessage',
    
    // Main
    MAIN_TABS: 'MainTabs',
    DRAWER: 'MainTabs', // Use MainTabs for now
    HOME: 'Home',
    SHOP: 'Shop',
    DIGITAL_TICKET: 'DigitalTicket',
    ORDERS: 'Orders',
  
  // Cart & Checkout
  CART: 'Cart',
  CHECKOUT: 'Checkout',
  LIST_GIFT_CARD: 'ListGiftCard',
  
  // My Account
  MY_ACCOUNT: 'MyAccount',
  MY_ACCOUNT_USER_LOGGED: 'MyAccountUserLogged',
  
  // Categories & Products
  CATEGORIES: 'Categories',
  PRODUCT: 'Product',
  PRODUCT_GALLERY: 'ProductGallery',
  PRODUCTS_LIST: 'ProductsList',
  PRODUCTS_FILTERS: 'ProductsFilters',
  
  // Search & Scan
  SEARCH: 'Search',
  SCAN: 'Scan',
  SCAN_RECENT: 'ScanRecent',
  
  // Contact & News
  CONTACT: 'Contact',
  CONTACT_SUCCESS: 'ContactSuccess',
  NEWS: 'News',
  NEWS_DETAILS: 'NewsDetails',
  
  // Recipes
  RECIPES: 'Recipes',
  RECIPES_DETAILS: 'RecipesDetails',
  
  // Rating
  RATING: 'Rating',
  RATING_RESULT: 'RatingResult',
  RATING_SHOW_RESULT: 'RatingShowResult',
  RATING_GALLERY: 'RatingGallery',
  RATING_HOME_SERVICE: 'RatingHomeService',
  RATING_HOME_SERVICE_RESULT: 'RatingHomeServiceResult',
  
  // Fast Pass
  FAST_PASS_AFFLUENCE: 'FastPassAffluence',
  FAST_PASS_QR: 'FastPassQR',
  FAST_PASS_RESERVATION: 'FastPassReservation',
  FAST_PASS_SHOP: 'FastPassShop',
  
  // Dino Turn
  DINO_TURN: 'DinoTurn',
  DINO_TURN_FULL_VIEW: 'DinoTurnFullView',
  
  // Digital Ticket
  DIGITAL_TICKET_DETAIL: 'DigitalTicketDetail',
  
  // Brochure
  BROCHURE: 'Brochure',
  BROCHURE_DETAILS: 'BrochureDetails',
  
  // Anniversary
  ANNIVERSARY: 'Anniversary',
  ANNIVERSARY_TERMS: 'AnniversaryTerms',
  
  // Black Friday
  BLACK_FRIDAY: 'BlackFriday',
  BLACK_FRIDAY_LIST_SHOP: 'BlackFridayListShop',
  
  // Shop
  SHOP_CHECKOUT: 'ShopCheckout',
  SHOP_DETAILS: 'ShopDetails',
  SHOP_MAP: 'ShopMap',
  SHOP_MAP_DETAILS: 'ShopMapDetails',
  SPONSORED: 'Sponsored',
  
  // Other
  JOB: 'Job',
  MORE_INFO: 'MoreInfo',
  POSTAL_CODE: 'PostalCode',
  SCHEDULE_RESERVATION: 'ScheduleReservation',
  TRACKING_DELIVERY: 'TrackingDelivery',
  MAP_DELIVERY: 'MapDelivery',
  WIFI: 'Wifi',
  PAPER_TICKET: 'PaperTicket',
  CODE_PIN: 'CodePin',
  ONBOARDING_DIGITAL_TICKET: 'OnBoardingDigitalTicket',
  ONBOARDING_COUPONS: 'OnBoardingCoupons',
  SUSTAINABILITY_CONSENT: 'SustainabilityConsent',
  REQUEST_INVOICE: 'RequestInvoice',
  REQUEST_INVOICE_DNI: 'RequestInvoiceDni',
  REQUEST_INVOICE_RESULT: 'RequestInvoiceResult',
  LIGHTBOX_TRACKING_DELIVERY: 'LightBoxTrackingDelivery',
  CMS: 'Cms',
  NOTIFICATIONS: 'Notifications',
  USER: 'User',
  NOTIFICATION: 'Notification',
  UNIVERSAL_LINKS: 'UniversalLinks',
  APP_VERSION: 'AppVersion',
  WIN_MODAL: 'WinModal',
  MODAL_ALERTS: 'ModalAlerts',
};

// Legacy compatibility - export route names as static properties
export default class Routing {
  // APP
  static app = ROUTES.APP;
  
  // Auth
  static login = ROUTES.LOGIN;
  static loginPassword = ROUTES.LOGIN_PASSWORD;
  static register = ROUTES.REGISTER;
  static rememberPassword = ROUTES.REMEMBER_PASSWORD;
  static rememberPasswordMessage = ROUTES.REMEMBER_PASSWORD_MESSAGE;
  
  // Main
  static main = 'MainTabs';
  static drawer = 'MainTabs'; // Use MainTabs instead of Drawer for now
  static home = ROUTES.HOME;
  static shop = ROUTES.SHOP;
  static digitalTicket = ROUTES.DIGITAL_TICKET;
  static orders = ROUTES.ORDERS;
  
  // Cart & Checkout
  static cart = ROUTES.CART;
  static checkout = ROUTES.CHECKOUT;
  static listGifCar = ROUTES.LIST_GIFT_CARD;
  
  // My Account
  static myAccount = ROUTES.MY_ACCOUNT;
  static myAccountUserLogged = ROUTES.MY_ACCOUNT_USER_LOGGED;
  
  // Categories & Products
  static menuCategories = ROUTES.CATEGORIES;
  static productDetail = ROUTES.PRODUCT;
  static productGallery = ROUTES.PRODUCT_GALLERY;
  static productsLists = ROUTES.PRODUCTS_LIST;
  static productsFilters = ROUTES.PRODUCTS_FILTERS;
  
  // Search & Scan
  static search = ROUTES.SEARCH;
  static scan = ROUTES.SCAN;
  static scanRecent = ROUTES.SCAN_RECENT;
  
  // Contact & News
  static contact = ROUTES.CONTACT;
  static contactSuccess = ROUTES.CONTACT_SUCCESS;
  static news = ROUTES.NEWS;
  static newsDetails = ROUTES.NEWS_DETAILS;
  
  // Recipes
  static recipes = ROUTES.RECIPES;
  static recipesDetails = ROUTES.RECIPES_DETAILS;
  
  // Rating
  static rating = ROUTES.RATING;
  static ratingResult = ROUTES.RATING_RESULT;
  static ratingShowResult = ROUTES.RATING_SHOW_RESULT;
  static ratingGallery = ROUTES.RATING_GALLERY;
  static ratingHomeService = ROUTES.RATING_HOME_SERVICE;
  static ratingHomeServiceResult = ROUTES.RATING_HOME_SERVICE_RESULT;
  
  // Fast Pass
  static fastPassAffluence = ROUTES.FAST_PASS_AFFLUENCE;
  static fastPassQR = ROUTES.FAST_PASS_QR;
  static fastPassReservation = ROUTES.FAST_PASS_RESERVATION;
  static fastPassShop = ROUTES.FAST_PASS_SHOP;
  
  // Dino Turn
  static dinoTurn = ROUTES.DINO_TURN;
  static dinoTurnFullView = ROUTES.DINO_TURN_FULL_VIEW;
  
  // Digital Ticket
  static digitalTicketDetail = ROUTES.DIGITAL_TICKET_DETAIL;
  
  // Brochure
  static brochure = ROUTES.BROCHURE;
  static brochureDetails = ROUTES.BROCHURE_DETAILS;
  
  // Anniversary
  static anniversary = ROUTES.ANNIVERSARY;
  static anniversaryTerms = ROUTES.ANNIVERSARY_TERMS;
  
  // Black Friday
  static blackFriday = ROUTES.BLACK_FRIDAY;
  static blackFridayListShop = ROUTES.BLACK_FRIDAY_LIST_SHOP;
  
  // Shop
  static shopCheckout = ROUTES.SHOP_CHECKOUT;
  static shopDetails = ROUTES.SHOP_DETAILS;
  static shopMap = ROUTES.SHOP_MAP;
  static shopMapDetail = ROUTES.SHOP_MAP_DETAILS;
  static sponsored = ROUTES.SPONSORED;
  
  // Other
  static job = ROUTES.JOB;
  static moreInfo = ROUTES.MORE_INFO;
  static postalCode = ROUTES.POSTAL_CODE;
  static scheduleReservation = ROUTES.SCHEDULE_RESERVATION;
  static orderTrackingDelivery = ROUTES.TRACKING_DELIVERY;
  static mapsTrackingDelivery = ROUTES.MAP_DELIVERY;
  static wifi = ROUTES.WIFI;
  static paperTicket = ROUTES.PAPER_TICKET;
  static codePin = ROUTES.CODE_PIN;
  static onBoardingDigitalTicket = ROUTES.ONBOARDING_DIGITAL_TICKET;
  static onBoardingCoupons = ROUTES.ONBOARDING_COUPONS;
  static sustainabilityConsent = ROUTES.SUSTAINABILITY_CONSENT;
  static requestInvoice = ROUTES.REQUEST_INVOICE;
  static requestInvoiceForm = ROUTES.REQUEST_INVOICE_DNI;
  static requestInvoiceResult = ROUTES.REQUEST_INVOICE_RESULT;
  static lightBoxTrackingDelivery = ROUTES.LIGHTBOX_TRACKING_DELIVERY;
  static cms = ROUTES.CMS;
  static notifications = ROUTES.NOTIFICATIONS;
  static user = ROUTES.USER;
  static appVersion = ROUTES.APP_VERSION;
  static customerModalAlerts = ROUTES.MODAL_ALERTS;

  // Additional constants for NavBarMain
  static listsGroup = 'ListsGroup';
  static authScene = 'Login';
  static navigationGroup = 'NavigationGroup';
  static options = 'Options';

  // Navigation methods for compatibility with old react-native-router-flux
  static route = (routeName, params = {}) => {
    navigate(routeName, params);
  };

  static navigate = (routeName, params = {}) => {
    navigate(routeName, params);
  };

  static pop = (count = 1) => {
    pop(count);
  };

  static popTo = (routeName) => {
    // Note: This is a simplified implementation
    // In React Navigation, you would need to know the exact stack structure
    console.warn('popTo: Simplified implementation - use reset() for more control');
    popToTop();
  };

  static refresh = (params = {}) => {
    // For compatibility - refresh functionality would need to be implemented
    console.warn('refresh: Refresh functionality not implemented in React Navigation');
  };

  static currentScene = () => {
    // For compatibility - would need to track current route
    // For now, return a default value to avoid errors
    return 'MainTabs';
  };

  // Additional methods for better compatibility
  static push = (routeName, params = {}) => {
    push(routeName, params);
  };

  static replace = (routeName, params = {}) => {
    replace(routeName, params);
  };

  static reset = (routes = [], index = 0) => {
    reset(routes, index);
  };

  static goBack = () => {
    goBack();
  };

  static drawerOpen = () => {
    drawerOpen();
  };

  static drawerClose = () => {
    drawerClose();
  };

  static lightbox = (routeName, params = {}) => {
    lightbox(routeName, params);
  };

  static modal = (routeName, params = {}) => {
    modal(routeName, params);
  };
} 