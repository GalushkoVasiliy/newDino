
// Navigation imports
import { NavigationService, NavigationHelpers } from './navigation/NavigationService';

import Analytics from './services/analytics/Analytics';
import RNUxcam from 'react-native-ux-cam';

export default class Routing {
  /** APP **/
  static app = 'app';

  /** Auth Scene **/
  static authScene = 'authScene';
  static login = 'login';
  static loginPassword = 'loginPassword';
  static register = 'register';
  static rememberPassword = 'rememberPassword';
  static rememberPasswordMessage = 'rememberPasswordMessage';

  /** Brochure **/
  static brochureGroup = 'brochureGroup';
  static brochure = 'brochure';
  static brochureDetails = 'brochureDetails';

  /** Anniversary **/
  static anniversary = 'anniversary';
  static anniversaryTerms = 'anniversaryTerms';
  static anniversaryOtherRasca = 'anniversaryOtherRasca';

  /** Black Friday **/
  static blackFriday = 'blackFriday';
  static blackFridayListShop = 'blackFridayListShop';

  /** Coupons **/
  static activeCoupons = 'activeCoupons';
  static coupons = 'coupons';
  static couponsAddCouponData = 'couponsAddCouponData';
  static couponsAddCouponSelect = 'couponsAddCouponSelect';
  static couponsAddCouponSuccess = 'couponsAddCouponSuccess';
  static disableCoupons = 'disableCoupons';
  static appliedCoupons = 'appliedCoupons';

  /** Fast Pass **/
  static fastPassAffluence = 'fastPassAffluence';
  static fastPassQR = 'fastPassQR';
  static fastPassShop = 'fastPassShop';
  static fastPassReservation = 'fastPassReservation';

  /** Groups **/
  static couponsGroup = 'couponsGroup';
  static digitalTicketGroup = 'digitalTicketGroup';
  static drawer = 'MainTabs';
  static homeGroup = 'mainGroup';
  static home = 'home';
  static myAccountCoupons = 'myAccountCoupons';
  static ordersGroup = 'ordersGroup';
  static scheduleReservation = 'scheduleReservation';
  static shop = 'shop';
  static shopCheckout = 'shopCheckout';
  static shopDetails = 'shopDetails';
  static shopHome = 'shopHome';
  static shopMapDetail = 'shopMapDetail';
  static shopMap = 'shopMap';
  static sponsored = 'sponsored';

  /** Home **/
  static cms = 'cms';

  /** Lists **/
  static listDetail = 'listDetail';
  static lists = 'lists';
  static listsGroup = 'listsGroup';
  static listsBrochure = 'listsBrochure';
  static listsHD = 'listsHD';

  /** Menu **/
  static menuCategories = 'menuCategories';
  static menuHome = 'menuHome';

  /** MyAccount **/
  static accessData = 'accessData';
  static address = 'address';
  static addressRegister = 'addressRegister';
  static addresses = 'addresses';
  static alert = 'alert';
  static contact = 'contact';
  static contactSuccess = 'contactSuccess';
  static dinoBP = 'dinoBP';
  static job = 'job';
  static listGifCar = 'listGifCar';
  static myAccount = 'myAccount';
  static myAccountActiveCoupons = 'myAccountActiveCoupons';
  static myAccountCouponsAddCouponData = 'myAccountCouponsAddCouponData';
  static myAccountCouponsAddCouponSelect = 'myAccountCouponsAddCouponSelect';
  static myAccountCouponsAddCouponSuccess = 'myAccountCouponsAddCouponSuccess';
  static myAccountDinoBP = 'myAccountDinoBP';
  static myAccountMyDinitos = 'myAccountMyDinitos';
  static myAccountDinoBPCardAdd = 'myAccountDinoBPCardAdd';
  static myAccountDinoBPCard = 'myAccountDinoBPCard';
  static myAccountDinoBPMovements = 'myAccountDinoBPCardMovements';
  static myAccountDinoBPMovementsDetail = 'myAccountDinoBPCardMovementsDetail';
  static myAccountDisableCoupons = 'myAccountDisableCoupons';
  static myAccountDeleteAccount = 'myAccountDeleteAccount';
  static myAccountGiftCard = 'myAccountGiftCard';
  static myAccountGiftCardAdd = 'myAccountGiftCardAdd';
  static myAccountGiftCardDetail = 'myAccountGiftCardDetail';
  static myAccountGiftCardMovements = 'myAccountGiftCardMovements';
  static myAccountGiftCards = 'myAccountGiftCards';
  static myAccountGroup = 'myAccountGroup';
  static myAccountUserLogged = 'myAccountUserLogged';
  static myAccountWallet = 'myAccountWallet';
  static myAccountWalletAddCardType = 'myAccountWalletAddCardType';
  static myAccountWalletAddCardSelect = 'myAccountWalletAddCardSelect';
  static myAccountWalletAddCardData = 'myAccountWalletAddCardData';
  static myAccountWalletAddCardSuccess = 'myAccountWalletAddCardSuccess';
  static myAccountWalletAssignCardForm = 'myAccountWalletAssignCardForm';
  static myAccountWalletAssignCardList = 'myAccountWalletAssignCardList';
  static myAccountWalletCardQrDetail = 'myAccountWalletCardQrDetail';
  static myAccountWalletItemRestrictions = 'myAccountWalletItemRestrictions';
  static myAccountWalletMyCardList = 'myAccountWalletMyCardList';
  static myAccountSecurity = 'myAccountSecurity';

  static notifications = 'notifications';
  static orders = 'orders';
  static paymentData = 'paymentData';
  static replacementCriteria = 'replacementCriteria';

  /** Navigation **/
  static navigationGroup = 'navigationGroup';
  static productsLists = 'productsLists';
  static scanRecent = 'scanRecent';
  static search = 'search';

  /** News **/
  static news = 'news';
  static newsDetails = 'newsDetails';

  /** Options **/
  static options = 'options';
  static notices = 'notices';

  /** Rating **/
  static rating = 'rating';
  static ratingShowResult = 'ratingShowResult';
  static ratingGroup = 'ratingGroup';
  static ratingGallery = 'ratingGallery';
  static ratingResult = 'ratingResult';

  /** Rating Home Service **/
  static ratingGroupRatingHomeService = 'ratingGroupRatingHomeService';
  static ratingHomeService = 'ratingHomeService';
  static ratingHomeServiceResult = 'ratingHomeServiceResult';

  /** Recipes **/
  static recipes = 'recipes';
  static recipesDetails = 'recipesDetails';

  /** Request Invoice **/
  static requestInvoice = 'requestInvoice';
  static requestInvoiceForm = 'requestInvoiceForm';
  static requestInvoiceGroup = 'requestInvoiceGroup';
  static requestInvoiceResult = 'requestInvoiceResult';

  /** Tracking Delivery **/
  static digitalTicketTrackingDelivery = 'digitalTicketTrackingDelivery';
  static orderTrackingDelivery = 'orderTrackingDelivery';
  static mapsTrackingDelivery = 'mapsTrackingDelivery';

  /** ***************** **/
  /** FullScreen Scenes **/
  /** ***************** **/
  static cart = 'cart';
  static customerModalAlerts = 'customerModalAlerts';
  static checkout = 'checkout';
  static cmsFullScreen = 'cmsFullScreen';
  static digitalTicket = 'digitalTicket';
  static digitalTicketDetail = 'digitalTicketDetail';
  static dinoTurn = 'dinoTurn';
  static dinoTurnFullView = 'dinoTurnFullView';
  static homeDelivery = 'homeDelivery';
  static listSelect = 'listSelect';
  static listShare = 'listShare';
  static main = 'main';
  static onBoarding = 'onBoarding';
  static onBoardingDigitalTicket = 'onBoardingDigitalTicket';
  static onBoardingCoupons = 'onBoardingCoupons';
  static ordersDetail = 'ordersDetail';
  static paperTicket = 'paperTicket';
  static postalCode = 'postalCode';
  static productDetail = 'productDetail';
  static productGallery = 'productGallery';
  static productsFilters = 'productsFilters';
  static scan = 'scan';
  static sustainabilityConsent = 'sustainabilityConsent';
  static user = 'user';
  static wifi = 'wifi';
  static codePin = 'codePin';
  static appVersion = 'appVersion';

  /** *************** **/
  /** LightBox Scenes **/
  /** *************** **/
  static lightBoxDeleteCardModal = 'lightBoxDeleteCardModal';
  static lightBoxCouponConditions = 'lightBoxCouponConditions';
  static lightBoxNotification = 'lightBoxNotification';
  static lightBoxConsentMode = 'LightBoxConsentMode';
  static lightBoxMain = 'lightBoxMain';
  static lightBoxPassword = 'lightBoxPassword';
  static lightBoxProduct = 'lightBoxProduct';
  static lightBoxRGPD = 'lightBoxRGPD';
  static lightBoxPromotionCart = 'lightBoxPromotionCart';
  static lightBoxQrCode = 'lightBoxQrCode';
  static lightBoxScheduleReservationRenew = 'lightBoxScheduleReservationRenew';
  static lightBoxScheduleReservationInfo = 'lightBoxScheduleReservationInfo';
  static lightBoxSelector = 'lightBoxSelector';
  static lightBoxShops = 'lightBoxShops';
  static lightBoxSubscribeList = 'lightBoxSubscribeList';
  static lightBoxUniversalLinks = 'lightBoxUniversalLinks';
  static lightBoxTrackingDelivery = 'lightBoxTrackingDelivery';
  static lightBoxShopInfo = 'lightBoxShopInfo';
  static lightBoxWifi = 'lightBoxWifi';

  /* Anniversary Scratches */

  static anniversaryContainer = 'anniversaryContainer';
  static anniversaryWinModal = 'anniversaryWinModal';
  static scratchesList = 'scratchesList';
  static pendingScratches = 'pendingScratches';
  static registerCodeForRaffle = 'registerCoderForRaffle';

  /** **** **/
  /** Tabs **/
  /** **** **/
  static tabHome = 'tabHome';
  static tabShop = 'tabShop';
  static tabsDigitalTicket = 'tabsDigitalTicket';
  static tabsOrders = 'tabsOrders';

  /** ******* **/
  /** Methods **/
  /** ******* **/
  static currentScene = () => {
    return 'TODO: Replace with useRoute hook or navigation state';
  };

  static drawerClose = () => {
    NavigationService.drawerClose();
  };

  static drawerOpen = () => {
    NavigationService.drawerOpen();
  };

  static pop = params => {
    NavigationService.pop(params);
  };

  static popTo = (key, params) => {
    // TODO: Implement popTo specific route
    NavigationService.goBack();
  };

  static refresh = params => {
    // TODO: Implement refresh functionality
    console.log('Refresh with params:', params);
  };

  static route = (key, params) => {
    Analytics.setCurrentScreen(key);
    RNUxcam.tagScreenName(key);
    NavigationService.navigate(key, { ...params, lastScene: this.currentScene() });
  };
}
