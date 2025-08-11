import { combineReducers } from 'redux';

// Reducers
import AccessDataReducer from '../modules/myAccount/accessData/AccessDataReducer';
import AddressReducer from '../modules/myAccount/addresses/reducers/AddressReducer';
import AddressesReducer from '../modules/myAccount/addresses/reducers/AddressesReducer';
import AnniversaryReducer from '../modules/anniversary/AnniversaryReducer';
import AppReducer from '../services/app/AppReducer';
import AlertsReducer from '../modules/myAccount/alerts/AlertsReducer';
import BeaconsReducer from '../services/beacons/BeaconsReducer';
import BlackFridayReducer from '../modules/blackFriday/BlackFridayReducer';
import BrochureReducer from '../modules/brochure/BrochureReducer';
import CartReducer from '../modules/cart/CartReducer';
import CategoriesReducer from '../modules/categories/CategoriesReducer';
import CheckoutReducer from '../modules/checkout/CheckoutReducer';
import CmsReducer from '../modules/cms/CmsReducer';
import ContactReducer from '../modules/contact/ContactReducer';
import CouponsReducer from '../modules/myAccount/coupones/CouponsReducer';
import DigitalTicketReducer from '../modules/digitalTicket/DigitalTicketReducer';
import DinoBPReducer from '../modules/myAccount/dinoBP/DinoBPReducer';
import DinoTurnReducer from '../modules/dinoTurn/DinoTurnReducer';
import GiftCardReducer from '../modules/myAccount/giftCard/GiftCardReducer';
import GlobalLoaderReducer from '../modules/globalLoader/redux/GlobalLoaderReducer';
import FastPassReducer from '../modules/fastPass/reducer/FastPassReducer';
import FiltersReducer from '../modules/filters/FiltersReducer';
import HomeReducer from '../modules/home/HomeReducer';
import ListsReducer from '../modules/myAccount/lists/ListsReducer';
import LoginReducer from '../modules/login/reducers/LoginReducer';
import NewsReducer from '../modules/news/NewsReducer';
import OnBoardingReducer from '../modules/onboarding/OnboardingReducer';
import OrdersReducer from '../modules/myAccount/orders/OrdersReducer';
import PaymentDataReducer from '../modules/myAccount/paymentData/PaymentDataReducer';
import RecipesReducer from '../modules/recipes/RecipesReducer';
import PaperTicketReducer from '../modules/paperTicket/PaperTicketReducer';
import PostalCodeReducer from '../modules/postalCode/PostalCodeReducer';
import ProductsListReducer from '../modules/productsList/reducers/ProductsListReducer';
import PromotionReducer from '../modules/promotion/PromotionReducer';
import PopupLoginReducer from '../modules/popupLogin/PopupLoginReducer';
import ProductReducer from '../modules/product/ProductReducer';
import RatingReducer from '../modules/rating/RatingReducer';
import RegisterReducer from '../modules/login/reducers/RegisterReducer';
import RememberPasswordReducer from '../modules/login/reducers/RememberPasswordReducer';
import RequestInvoiceReducer from '../modules/requestInvoice/RequestInvoiceReducer';
import ScanReducer from '../modules/scan/ScanReducer';
import ScheduleReservationReducer from '../modules/scheduleReservation/ScheduleReservationReducer';
import SearchReducer from '../modules/search/SearchReducer';
import ShopHomeReducer from '../modules/shopHome/ShopHomeReducer';
import ShopReducer from '../modules/shop/ShopReducer';
import SponsoredReducer from '../modules/sponsor/SponsoredReducer';
import TrackingDeliveryReducer from '../modules/trackingDelivery/TrackingDeliveryReducer';
import SopladeraReducer from '../services/sopladera/SopladeraReducer';
import UserExtraInfoReducer from '../services/userExtraInfo/UserExtraInfoReducer';
import UserReducer from '../services/user/UserReducer';
import RatingHomeServiceReducer from '../modules/ratingHomeService/RatingHomeServiceReducer';
import WalletReducer from '../modules/myAccount/wallet/WalletReducer';
import WifiReducer from '../modules/wifi/WifiReducer';
import DeleteAccountReducer from '../modules/myAccount/deleteAccount/DeleteAccountReducer';
import ModalAlertsReducer from '../modules/modalAlerts/ModalAlertsReducer';
import PinCodeReducer from '../modules/pinCode/PinCodeReducer';
import LoginRememberReducer from '../modules/login/reducers/LoginRememberReducer';
import SecurityReducer from '../modules/myAccount/security/SecurityReducer';
import ScratchesReducer from '../modules/myScratches/redux/reducer/ScratchesReducer';
import RegisterCodeReducer from '../modules/myScratches/redux/reducer/RegisterCodeReducer';
import RGPDFormReducer from '../modules/myScratches/redux/reducer/RGPDFormReducer';
import MyDinitosReducer from '../modules/myAccount/dinitosAccumulation/redux/MyDinitosReducer';
import ConsentModeReducer from 'services/consentMode/ConsentModeReducer';

const reducer = combineReducers({
  AccessDataReducer,
  AddressReducer,
  AddressesReducer,
  AnniversaryReducer,
  AppReducer,
  AlertsReducer,
  BeaconsReducer,
  BlackFridayReducer,
  BrochureReducer,
  CartReducer,
  CategoriesReducer,
  CheckoutReducer,
  CmsReducer,
  ModalAlertsReducer,
  ContactReducer,
  CouponsReducer,
  DigitalTicketReducer,
  DinoBPReducer,
  DinoTurnReducer,
  DeleteAccountReducer,
  FastPassReducer,
  FiltersReducer,
  GiftCardReducer,
  GlobalLoaderReducer,
  HomeReducer,
  ListsReducer,
  LoginReducer,
  LoginRememberReducer,
  NewsReducer,
  OnBoardingReducer,
  OrdersReducer,
  PaperTicketReducer,
  PaymentDataReducer,
  PinCodeReducer,
  PostalCodeReducer,
  ProductsListReducer,
  ProductReducer,
  PromotionReducer,
  PopupLoginReducer,
  RatingReducer,
  RatingHomeServiceReducer,
  RecipesReducer,
  RegisterReducer,
  RememberPasswordReducer,
  RequestInvoiceReducer,
  ScanReducer,
  ScheduleReservationReducer,
  SearchReducer,
  SecurityReducer,
  ShopHomeReducer,
  ShopReducer,
  SopladeraReducer,
  SponsoredReducer,
  TrackingDeliveryReducer,
  UserExtraInfoReducer,
  UserReducer,
  WalletReducer,
  WifiReducer,
  ScratchesReducer,
  RegisterCodeReducer,
  RGPDFormReducer,
  MyDinitosReducer,
  ConsentModeReducer,
});

const rootReducer = (state, action) => {
  if (action.type === 'RESET_STATE') {
    this.state = undefined;
  }

  return reducer(state, action);
};

export default rootReducer;
