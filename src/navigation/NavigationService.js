
import { 
  navigate, 
  push, 
  pop, 
  popToTop, 
  reset, 
  goBack, 
  replace,
  drawerOpen,
  drawerClose,
  lightbox,
  modal
} from './Routing';
import { ROUTES } from './Routing';

export const NavigationService = {
  navigate: (routeName, params = {}) => {
    navigate(routeName, params);
  },

  push: (routeName, params = {}) => {
    push(routeName, params);
  },

  replace: (routeName, params = {}) => {
    replace(routeName, params);
  },

  goBack: () => {
    goBack();
  },

  pop: (count = 1) => {
    pop(count);
  },

  popToTop: () => {
    popToTop();
  },

  reset: (routes = [], index = 0) => {
    reset(routes, index);
  },

  drawerOpen: () => {
    drawerOpen();
  },

  drawerClose: () => {
    drawerClose();
  },

  lightbox: (routeName, params = {}) => {
    lightbox(routeName, params);
  },
  modal: (routeName, params = {}) => {
    modal(routeName, params);
  },
};

export const NavigationHelpers = {
  goToLogin: (params = {}) => navigate(ROUTES.LOGIN, params),
  goToRegister: (params = {}) => navigate(ROUTES.REGISTER, params),
  goToRememberPassword: (params = {}) => navigate(ROUTES.REMEMBER_PASSWORD, params),
  goToRememberPasswordMessage: (params = {}) => navigate(ROUTES.REMEMBER_PASSWORD_MESSAGE, params),

  goToHome: (params = {}) => navigate(ROUTES.HOME, params),
  goToShop: (params = {}) => navigate(ROUTES.SHOP, params),
  goToDigitalTicket: (params = {}) => navigate(ROUTES.DIGITAL_TICKET, params),
  goToOrders: (params = {}) => navigate(ROUTES.ORDERS, params),

  goToCart: (params = {}) => navigate(ROUTES.CART, params),
  goToCheckout: (params = {}) => navigate(ROUTES.CHECKOUT, params),
  goToListGiftCard: (params = {}) => navigate(ROUTES.LIST_GIFT_CARD, params),

  goToMyAccount: (params = {}) => navigate(ROUTES.MY_ACCOUNT, params),
  goToMyAccountUserLogged: (params = {}) => navigate(ROUTES.MY_ACCOUNT_USER_LOGGED, params),

  goToCategories: (params = {}) => navigate(ROUTES.CATEGORIES, params),
  goToProduct: (params = {}) => navigate(ROUTES.PRODUCT, params),
  goToProductGallery: (params = {}) => navigate(ROUTES.PRODUCT_GALLERY, params),
  goToProductsList: (params = {}) => navigate(ROUTES.PRODUCTS_LIST, params),
  goToProductsFilters: (params = {}) => navigate(ROUTES.PRODUCTS_FILTERS, params),

  goToSearch: (params = {}) => navigate(ROUTES.SEARCH, params),
  goToScan: (params = {}) => navigate(ROUTES.SCAN, params),
  goToScanRecent: (params = {}) => navigate(ROUTES.SCAN_RECENT, params),

  goToContact: (params = {}) => navigate(ROUTES.CONTACT, params),
  goToContactSuccess: (params = {}) => navigate(ROUTES.CONTACT_SUCCESS, params),
  goToNews: (params = {}) => navigate(ROUTES.NEWS, params),
  goToNewsDetails: (params = {}) => navigate(ROUTES.NEWS_DETAILS, params),

  goToRecipes: (params = {}) => navigate(ROUTES.RECIPES, params),
  goToRecipesDetails: (params = {}) => navigate(ROUTES.RECIPES_DETAILS, params),

  goToRating: (params = {}) => navigate(ROUTES.RATING, params),
  goToRatingResult: (params = {}) => navigate(ROUTES.RATING_RESULT, params),
  goToRatingShowResult: (params = {}) => navigate(ROUTES.RATING_SHOW_RESULT, params),
  goToRatingGallery: (params = {}) => navigate(ROUTES.RATING_GALLERY, params),
  goToRatingHomeService: (params = {}) => navigate(ROUTES.RATING_HOME_SERVICE, params),
  goToRatingHomeServiceResult: (params = {}) => navigate(ROUTES.RATING_HOME_SERVICE_RESULT, params),

  // Fast Pass
  goToFastPassAffluence: (params = {}) => navigate(ROUTES.FAST_PASS_AFFLUENCE, params),
  goToFastPassQR: (params = {}) => navigate(ROUTES.FAST_PASS_QR, params),
  goToFastPassReservation: (params = {}) => navigate(ROUTES.FAST_PASS_RESERVATION, params),
  goToFastPassShop: (params = {}) => navigate(ROUTES.FAST_PASS_SHOP, params),

  // Dino Turn
  goToDinoTurn: (params = {}) => navigate(ROUTES.DINO_TURN, params),
  goToDinoTurnFullView: (params = {}) => navigate(ROUTES.DINO_TURN_FULL_VIEW, params),

  // Digital Ticket
  goToDigitalTicketDetail: (params = {}) => navigate(ROUTES.DIGITAL_TICKET_DETAIL, params),

  // Брошюры
  goToBrochure: (params = {}) => navigate(ROUTES.BROCHURE, params),
  goToBrochureDetails: (params = {}) => navigate(ROUTES.BROCHURE_DETAILS, params),

  // Юбилей
  goToAnniversary: (params = {}) => navigate(ROUTES.ANNIVERSARY, params),
  goToAnniversaryTerms: (params = {}) => navigate(ROUTES.ANNIVERSARY_TERMS, params),

  // Black Friday
  goToBlackFriday: (params = {}) => navigate(ROUTES.BLACK_FRIDAY, params),
  goToBlackFridayListShop: (params = {}) => navigate(ROUTES.BLACK_FRIDAY_LIST_SHOP, params),

  // Магазины
  goToShopCheckout: (params = {}) => navigate(ROUTES.SHOP_CHECKOUT, params),
  goToShopDetails: (params = {}) => navigate(ROUTES.SHOP_DETAILS, params),
  goToShopMap: (params = {}) => navigate(ROUTES.SHOP_MAP, params),
  goToShopMapDetails: (params = {}) => navigate(ROUTES.SHOP_MAP_DETAILS, params),
  goToSponsored: (params = {}) => navigate(ROUTES.SPONSORED, params),

  // Другие экраны
  goToJob: (params = {}) => navigate(ROUTES.JOB, params),
  goToMoreInfo: (params = {}) => navigate(ROUTES.MORE_INFO, params),
  goToPostalCode: (params = {}) => navigate(ROUTES.POSTAL_CODE, params),
  goToScheduleReservation: (params = {}) => navigate(ROUTES.SCHEDULE_RESERVATION, params),
  goToTrackingDelivery: (params = {}) => navigate(ROUTES.TRACKING_DELIVERY, params),
  goToMapDelivery: (params = {}) => navigate(ROUTES.MAP_DELIVERY, params),
  goToWifi: (params = {}) => navigate(ROUTES.WIFI, params),
  goToPaperTicket: (params = {}) => navigate(ROUTES.PAPER_TICKET, params),
  goToCodePin: (params = {}) => navigate(ROUTES.CODE_PIN, params),
  goToOnBoardingDigitalTicket: (params = {}) => navigate(ROUTES.ONBOARDING_DIGITAL_TICKET, params),
  goToOnBoardingCoupons: (params = {}) => navigate(ROUTES.ONBOARDING_COUPONS, params),
  goToSustainabilityConsent: (params = {}) => navigate(ROUTES.SUSTAINABILITY_CONSENT, params),
  goToRequestInvoice: (params = {}) => navigate(ROUTES.REQUEST_INVOICE, params),
  goToRequestInvoiceDni: (params = {}) => navigate(ROUTES.REQUEST_INVOICE_DNI, params),
  goToRequestInvoiceResult: (params = {}) => navigate(ROUTES.REQUEST_INVOICE_RESULT, params),
  goToLightBoxTrackingDelivery: (params = {}) => navigate(ROUTES.LIGHTBOX_TRACKING_DELIVERY, params),
  goToCms: (params = {}) => navigate(ROUTES.CMS, params),
  goToNotifications: (params = {}) => navigate(ROUTES.NOTIFICATIONS, params),
  goToUser: (params = {}) => navigate(ROUTES.USER, params),
  goToAppVersion: (params = {}) => navigate(ROUTES.APP_VERSION, params),
  goToModalAlerts: (params = {}) => navigate(ROUTES.MODAL_ALERTS, params),
};

export const NavigationParams = {
  product: (productId, productData = {}) => ({
    productId,
    productData,
  }),

  category: (categoryId, categoryData = {}) => ({
    categoryId,
    categoryData,
  }),

  order: (orderId, orderData = {}) => ({
    orderId,
    orderData,
  }),

  search: (query, filters = {}) => ({
    query,
    filters,
  }),

  scan: (scanData = {}) => ({
    scanData,
  }),
};

export default NavigationService; 