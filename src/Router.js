// import React, { Component } from 'react';
// import {
//   Dimensions,
//   Image,
//   Platform,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import {
//   Actions,
//   Lightbox,
//   Modal,
//   Reducer,
//   Router,
//   Scene,
//   Stack,
// } from 'react-native-router-flux';
// import { connect } from 'react-redux';

// // Navigation imports
// import { NavigationService, NavigationHelpers } from './navigation/NavigationService';

// // Navigation
// import NavBarCart from './modules/navigation/NavBarCart';
// import NavBarCloseButton from './modules/navigation/NavBarCloseButton';
// import NavBarLogo from './modules/navigation/NavBarLogo';
// import NavBarTitle from './modules/navigation/NavBarTitle';
// import {
//   onBackAndroid,
//   onPressTabBar,
//   renderEmptyButton,
//   renderLeftButton,
// } from './modules/navigation/NavManager';

// // Resources
// import { strings } from './resources/locales/i18n';
// import { Style } from './resources/styles';
// import Color from './resources/values/Color';
// import Routing from './Routing';

// // Views
// import DigitalTicketDetailContainer from 'modules/digitalTicket/container/DigitalTicketDetailContainer';
// import LightBoxRGPDContainer from 'modules/lightBox/LightBoxRGPDContainer';
// import DinoBPCardAddContainer from 'modules/myAccount/dinoBP/containers/DinoBPCardAddContainer';
// import DinoBPContainer from 'modules/myAccount/dinoBP/containers/DinoBPContainer';
// import AnniversaryContainer from './modules/anniversary/containers/AnniversaryContainer';
// import AnniversaryTermsContainer from './modules/anniversary/containers/AnniversaryTermsContainer';
// import BrochureContainer from './modules/brochure/containers/BrochureContainer';
// import BrochureDetailsContainer from './modules/brochure/containers/BrochureDetailsContainer';
// import CartContainer from './modules/cart/containers/CartContainer';
// import CategoriesContainer from './modules/categories/containers/CategoriesContainer';
// import CheckoutContainer from './modules/checkout/container/CheckoutContainer';
// import CmsContainer from './modules/cms/CmsContainer';
// import ContactContainer from './modules/contact/containers/ContactContainer';
// import ContactSuccessContainer from './modules/contact/containers/ContactSuccessContainer';
// import DigitalTicketButtonBar from './modules/digitalTicket/components/DigitalTicketButtonBar';
// import DigitalTicketContainer from './modules/digitalTicket/container/DigitalTicketContainer';
// import DinoTurnContainer from './modules/dinoTurn/containers/DinoTurnContainer';
// import DinoTurnFullViewContainer from './modules/dinoTurn/containers/DinoTurnFullViewContainer';
// import FastPassAffluenceContainer from './modules/fastPass/containers/FastPassAffluenceContainer';
// import FastPassQrContainer from './modules/fastPass/containers/FastPassQrContainer';
// import FastPassReservationContainer from './modules/fastPass/containers/FastPassReservationContainer';
// import HomeContainer from './modules/home/HomeContainer';
// import JobContainer from './modules/job/JobContainer';
// import LightBoxCouponConditionsContainer from './modules/lightBox/LightBoxCouponConditionsContainer';
// import LightBoxDeleteCardModalContainer from './modules/lightBox/LightBoxDeleteCardModalContainer';
// import LightBoxPasswordContainer from './modules/lightBox/LightBoxPasswordContainer';
// import LightBoxProductContainer from './modules/lightBox/LightBoxProductContainer';
// import LightBoxPromotionCart from './modules/lightBox/LightBoxPromotionCart';
// import LightBoxQrCodeContainer from './modules/lightBox/LightBoxQrCodeContainer';
// import LightBoxScheduleReservationInfo from './modules/lightBox/LightBoxScheduleReservationInfo';
// import LightBoxScheduleReservationRenew from './modules/lightBox/LightBoxScheduleReservationRenew';
// import LightBoxSelector from './modules/lightBox/LightBoxSelectorContainer';
// import LightBoxShopsContainer from './modules/lightBox/LightBoxShopsContainer';
// import LightBoxSubscribeList from './modules/lightBox/LightBoxSubscribeList';
// import LoginContainer from './modules/login/containers/LoginContainer';
// import RegisterContainer from './modules/login/containers/RegisterContainer';
// import RememberPasswordContainer from './modules/login/containers/RememberPasswordContainer';
// import RememberPasswordMessageContainer from './modules/login/containers/RememberPasswordMessageContainer';
// import MoreInfoContainer from './modules/moreInfo/MoreInfoContainer';
// import AccessDataContainer from './modules/myAccount/accessData/AccessDataContainer';
// import AddressContainer from './modules/myAccount/addresses/containers/AddressContainer';
// import AddressesContainer from './modules/myAccount/addresses/containers/AddressesContainer';
// import DinoBPCardContainer from './modules/myAccount/dinoBP/containers/DinoBPCardContainer';
// import DinoBPCardMovementsContainer from './modules/myAccount/dinoBP/containers/DinoBPCardMovementsContainer';
// import DinoBPCardMovementsDetailContainer from './modules/myAccount/dinoBP/containers/DinoBPCardMovementsDetailContainer';
// import GiftCardAddContainer from './modules/myAccount/giftCard/containers/GiftCardAddContainer';
// import GiftCardContainer from './modules/myAccount/giftCard/containers/GiftCardContainer';
// import GiftCardDetailContainer from './modules/myAccount/giftCard/containers/GiftCardDetailContainer';
// import GiftCardMovementsContainer from './modules/myAccount/giftCard/containers/GiftCardMovementsContainer';
// import GiftCardsContainer from './modules/myAccount/giftCard/containers/GiftCardsContainer';
// import ListDetailContainer from './modules/myAccount/lists/containers/ListDetailContainer';
// import ListsContainer from './modules/myAccount/lists/containers/ListsContainer';
// import ListSelectContainer from './modules/myAccount/lists/containers/ListSelectContainer';
// import ListShareContainer from './modules/myAccount/lists/containers/ListShareContainer';
// import ListsHDContainer from './modules/myAccount/lists/containers/ListsHDContainer';
// import MyAccountContainer from './modules/myAccount/MyAccountContainer';
// import MyAccountUserLogged from './modules/myAccount/MyAccountUserLoggedContainer';
// import MyNotificationsContainer from './modules/myAccount/notifications/NotificationsContainer';
// import OrdersContainer from './modules/myAccount/orders/containers/OrdersContainer';
// import OrdersDetailContainer from './modules/myAccount/orders/containers/OrdersDetailContainer';
// import PaymentDataContainer from './modules/myAccount/paymentData/containers/PaymentDataContainer';
// import ReplacementCriteriaContainer from './modules/myAccount/replacementCriteria/ReplacementCriteriaContainer';
// import WalletAddCardDataContainer from './modules/myAccount/wallet/containers/WalletAddCardDataContainer';
// import WalletAddCardSelectContainer from './modules/myAccount/wallet/containers/WalletAddCardSelectContainer';
// import WalletAddCardSuccessContainer from './modules/myAccount/wallet/containers/WalletAddCardSuccessContainer';
// import WalletAddCardTypeContainer from './modules/myAccount/wallet/containers/WalletAddCardTypeContainer';
// import WalletAssignCardAmountContainer from './modules/myAccount/wallet/containers/WalletAssignCardAmountContainer';
// import WalletAssignCardListContainer from './modules/myAccount/wallet/containers/WalletAssignCardListContainer';
// import WalletCardListContainer from './modules/myAccount/wallet/containers/WalletCardListContainer';
// import WalletItemRestrictionsListContainer from './modules/myAccount/wallet/containers/WalletItemRestrictionsListContainer';
// import WalletMyCardListContainer from './modules/myAccount/wallet/containers/WalletMyCardListContainer';
// import WalletQrCardContainer from './modules/myAccount/wallet/containers/WalletQrCardContainer';
// import NavBarRightIcons from './modules/navigation/NavBarRightIcons';
// import NewsContainer from './modules/news/containers/NewsContainer';
// import NewsDetailsContainer from './modules/news/containers/NewsDetailsContainer';
// import NotificationsContainer from './modules/notifications/NotificationsContainer';
// import OnBoardingDigitalTicketContainer from './modules/onboarding/container/OnBoardingDigitalTicketContainer';
// import PaperTicketContainer from './modules/paperTicket/container/PaperTicketContainer';
// import PostalCodeContainer from './modules/postalCode/containers/PostalCodeContainer';
// import ProductContainer from './modules/product/containers/ProductContainer';
// import ProductGalleryContainer from './modules/product/containers/ProductGalleryContainer';
// import ProductsFiltersContainer from './modules/productsList/containers/ProductsFiltersContainer';
// import ProductsListContainer from './modules/productsList/containers/ProductsListContainer';
// import RatingContainer from './modules/rating/containers/RatingContainer';
// import RatingResultContainer from './modules/rating/containers/RatingResultContainer';
// import RecipesContainer from './modules/recipes/containers/RecipesContainer';
// import RecipesDetailsContainer from './modules/recipes/containers/RecipesDetailsContainer';
// import ScanContainer from './modules/scan/containers/ScanContainer';
// import ScanRecentContainer from './modules/scan/containers/ScanRecentContainer';
// import ScheduleReservationContainer from './modules/scheduleReservation/containers/ScheduleReservationContainer';
// import SearchContainer from './modules/search/containers/SearchContainer';
// import ShopCheckoutContainer from './modules/shop/container/ShopCheckoutContainer';
// import ShopContainer from './modules/shop/container/ShopContainer';
// import ShopDetailsContainer from './modules/shop/container/ShopDetailsContainer';
// import ShopMapContainer from './modules/shop/container/ShopMapContainer';
// import ShopHome from './modules/shopHome/ShopHomeContainer';
// import SponsoredContainer from './modules/sponsor/SponsoredContainer';
// import LightBoxTrackingDeliveryContainer from './modules/trackingDelivery/container/LightBoxTrackingDeliveryContainer';
// import MapDeliveryContainer from './modules/trackingDelivery/container/MapDeliveryContainer';
// import TrackingDeliveryContainer from './modules/trackingDelivery/container/TrackingDeliveryContainer';
// import WifiContainer from './modules/wifi/WifiContainer';
// import AppContainer from './services/app/AppContainer';
// import NotificationContainer from './services/notifications/NotificationContainer';
// import UserContainer from './services/user/UserContainer';

// import CheckoutListGiftCard from './modules/checkout/container/CheckoutListGiftCard';
// import CodePinContainer from './modules/pinCode/PinCodeContainer';
// import RatingShowResultContainer from './modules/rating/containers/RatingShowResultContainer';
// import ShopMapDetailsContainer from './modules/shop/container/ShopMapDetailsContainer';

// // Resources
// import { getAsset, localAssets } from './resources/assets/assets';
// import Icon from 'react-native-vector-icons/SimpleLineIcons';

// // Services
// import NavBarLists from './modules/navigation/NavBarLists';
// import NavBarMain from './modules/navigation/NavBarMain';
// import RequestInvoiceContainer from './modules/requestInvoice/containers/RequestInvoiceContainer';
// import RequestInvoiceDniContainer from './modules/requestInvoice/containers/RequestInvoiceDniContainer';
// import RequestInvoiceResultContainer from './modules/requestInvoice/containers/RequestInvoiceResultContainer';
// import SustainabilityConsentContainer from './modules/sustainabilityConsent/SustainabilityConsentContainer';
// import UniversalLinksContainer from './services/universalLinks/UniversalLinksContainer';

// import AppVersionContainer from 'modules/myAccount/appVersion/containers/AppVersionContainer';
// import WinModal from './components/WinModal';
// import BlackFridayContainer from './modules/blackFriday/BlackFridayContainer';
// import BlackFridayListShopContainer from './modules/blackFriday/BlackFridayListShopContainer';
// import FastPassShopContainer from './modules/fastPass/containers/FastPassShopContainer';
// import LightBoxConsentModeContainer from './modules/lightBox/LightBoxConsentModeContainer';
// import LightBoxShopInfoContainer from './modules/lightBox/LightBoxShopInfoContainer';
// import LightBoxWifiContainer from './modules/lightBox/LightBoxWifiContainer';
// import LoginPasswordContainer from './modules/login/containers/LoginPasswordContainer';
// import ModalAlertsContainer from './modules/modalAlerts/ModalAlertsContainer';
// import AlertContainer from './modules/myAccount/alerts/containers/AlertContainer';
// import ActiveCouponsContainer from './modules/myAccount/coupones/containers/ActiveCouponsContainer';
// import AppliedCouponsContainer from './modules/myAccount/coupones/containers/AppliedCouponsContainer';
// import CouponsAddCouponDataContainer from './modules/myAccount/coupones/containers/CouponsAddCouponDataContainer';
// import CouponsAddCouponSelectContainer from './modules/myAccount/coupones/containers/CouponsAddCouponSelectContainer';
// import CouponsAddCouponSuccessContainer from './modules/myAccount/coupones/containers/CouponsAddCouponSuccessContainer';
// import DisableCouponsContainer from './modules/myAccount/coupones/containers/DisableCouponsContainer';
// import DeleteAccountContainer from './modules/myAccount/deleteAccount/DeleteAccountContainer';
// import MyDinitos from './modules/myAccount/dinitosAccumulation/container/MyDinitos';
// import SecurityContainer from './modules/myAccount/security/SecurityContainer';
// import AnniversaryScratches from './modules/myScratches/containers/AnniversaryScratches';
// import PendingScratches from './modules/myScratches/containers/PendingScratches';
// import RegisterCodeForRaffle from './modules/myScratches/containers/RegisterCodeForRaffle';
// import ScratchesList from './modules/myScratches/containers/ScratchesList';
// import NavBarBackAndCloseButton from './modules/navigation/NavBarBackAndCloseButton';
// import OnBoardingCouponsContainer from './modules/onboarding/container/OnBoardingCouponsContainer';
// import RatingGalleryContainer from './modules/rating/containers/RatingGalleryContainer';
// import RatingHomeServiceContainer from './modules/ratingHomeService/containers/RatingHomeServiceContainer';
// import RatingResultHomeServiceContainer from './modules/ratingHomeService/containers/RatingResultHomeServiceContainer';
// import { analytics360 } from './services/analytics/AnalyticsActions';
// import TagsAnalytics from './services/analytics/TagsAnalytics';

// const { width } = Dimensions.get('window');

// let currentSceneName = null;

// const getCurrentName = obj => {
//   const { index, children, name } = obj;
//   if (typeof index !== 'undefined') {
//     if (children) {
//       return getCurrentName(children[index]);
//     }
//   }
//   return name;
// };

// const createReducer = params => {
//   const defaultReducer = new Reducer(params);

//   return (state, action) => {
//     let next = defaultReducer(state, action);
//     currentSceneName = getCurrentName(next);
//     return next;
//   };
// };

// class RouterComponent extends Component {
//   state = {
//     assets: getAsset(),
//   };

//   render() {
//     return (
//       <Router
//         hideNavBar
//         //createReducer={createReducer}
//         sceneStyle={styles.router}
//         backAndroidHandler={onBackAndroid}
//         // onStateChange={(e) => console.log(e)} Use it to find out which route you are on
//       >
//         <Modal
//           key="root"
//           panHandlers={null} //Disable swipe down on iOS
//           hideNavBar={true}>
//           <Lightbox
//             key={Routing.lightBoxMain}
//             backButtonTintColor={Color.white}
//             backButtonTextStyle={{ color: Color.white }}>
//             <Scene key={Routing.main} hideNavBar={true} initial back={true}>
//               <Scene
//                 initial
//                 key={Routing.app}
//                 hideNavBar={true}
//                 component={AppContainer}
//               />

//               {/* Auth Scene */}
//               <Scene
//                 key={Routing.authScene}
//                 hideNavBar={true}
//                 titleStyle={styles.titleStyle}
//                 navigationBarStyle={styles.navigationBarStyle}
//                 renderLeftButton={renderLeftButton}
//                 renderRightButton={renderEmptyButton} // If you want center the title on Android, 'create' both left and right buttons
//               >
//                 <Scene
//                   key={Routing.login}
//                   title={strings('title.identify')}
//                   component={LoginContainer}
//                   hideNavBar={false}
//                   navBar={NavBarCloseButton}
//                   imageStyle={{ tintColor: Color.primary }}
//                 />
//                 <Scene
//                   key={Routing.loginPassword}
//                   title={strings('title.identify')}
//                   component={LoginPasswordContainer}
//                   hideNavBar={false}
//                   navBar={NavBarBackAndCloseButton}
//                   imageStyle={{ tintColor: Color.primary }}
//                 />
//                 <Scene
//                   key={Routing.register}
//                   title={strings('title.register')}
//                   component={RegisterContainer}
//                   hideNavBar={false}
//                   navBar={NavBarCloseButton}
//                 />
//                 <Scene
//                   key={Routing.rememberPassword}
//                   title={strings('title.rememberPassword')}
//                   component={RememberPasswordContainer}
//                   hideNavBar={false}
//                   navBar={NavBarCloseButton}
//                 />
//               </Scene>

//               {/* RememberPassword message */}
//               <Scene
//                 key={Routing.rememberPasswordMessage}
//                 component={RememberPasswordMessageContainer}
//                 hideNavBar={false}
//                 navBar={NavBarBackAndCloseButton}
//                 imageStyle={{ tintColor: Color.primary }}
//               />

//               {/* DinoBP */}
//               <Scene
//                 key={Routing.dinoBP}
//                 title={strings('title.dinoBPPlan')}
//                 component={DinoBPContainer}
//                 navigationBarStyle={styles.navigationBarStyle}
//                 hideNavBar={false}
//                 navBar={NavBarCloseButton}
//               />

//               {/* Anniversary */}
//               <Scene
//                 key={Routing.anniversary}
//                 title={strings('title.anniversary')}
//                 component={AnniversaryContainer}
//                 firstRasca={true}
//                 hideNavBar={false}
//                 navBar={NavBarTitle}
//               />

//               <Scene
//                 key={Routing.anniversaryOtherRasca}
//                 title={strings('title.anniversary')}
//                 component={AnniversaryContainer}
//                 firstRasca={false}
//                 hideNavBar={false}
//                 navBar={NavBarTitle}
//               />

//               {/* Anniversary Terms */}
//               <Scene
//                 key={Routing.anniversaryTerms}
//                 title={strings('title.anniversary')}
//                 component={AnniversaryTermsContainer}
//                 hideNavBar={false}
//                 navBar={NavBarTitle}
//               />

//               {/* Black Friday */}
//               <Scene
//                 key={Routing.blackFriday}
//                 component={BlackFridayContainer}
//                 hideNavBar={false}
//                 navBar={NavBarCloseButton}
//                 imageStyle={{ tintColor: Color.primaryOrange }}
//               />

//               {/* Black Friday List Shop*/}
//               <Scene
//                 key={Routing.blackFridayListShop}
//                 component={BlackFridayListShopContainer}
//                 hideNavBar={false}
//                 navBar={NavBarCloseButton}
//                 imageStyle={{ tintColor: Color.primaryOrange }}
//               />

//               {/* Cart */}
//               <Scene
//                 key={Routing.cart}
//                 //title={strings('title.cart')}
//                 component={CartContainer}
//                 hideNavBar={true}
//                 navBar={NavBarCart} // this is bug
//               />

//               <Scene
//                 key={Routing.listGifCar}
//                 title={strings('title.giftCard')}
//                 component={CheckoutListGiftCard}
//                 navigationBarStyle={styles.navigationBarStyle}
//                 hideNavBar={false}
//                 navBar={NavBarCloseButton}
//               />

//               {/* Checkout */}
//               <Scene
//                 key={Routing.checkout}
//                 title={strings('title.checkout')}
//                 component={CheckoutContainer}
//                 hideNavBar={false}
//                 navBar={NavBarLogo}
//                 titleStyle={styles.titleStyle}
//                 navigationBarStyle={styles.navigationBarStyle}
//                 renderLeftButton={renderLeftButton}
//                 renderRightButton={renderEmptyButton} // If you want center the title on Android, 'create' both left and right buttons
//               />

//               {/* Fast Pass */}
//               <Scene
//                 title={strings('title.affluence')}
//                 key={Routing.fastPassAffluence}
//                 component={FastPassAffluenceContainer}
//                 hideNavBar={false}
//                 navBar={NavBarTitle}
//                 onBack={refreshOnBack}
//               />

//               <Scene
//                 title={strings('title.fastPass')}
//                 key={Routing.fastPassReservation}
//                 component={FastPassReservationContainer}
//                 hideNavBar={false}
//                 navBar={NavBarTitle}
//               />

//               <Scene
//                 title={strings('title.fastPass')}
//                 key={Routing.fastPassQR}
//                 component={FastPassQrContainer}
//                 hideNavBar={false}
//                 navBar={NavBarTitle}
//               />

//               <Scene
//                 title={strings('title.storeSearch')}
//                 key={Routing.fastPassShop}
//                 component={FastPassShopContainer}
//                 hideNavBar={false}
//                 navBar={NavBarTitle}
//               />

//               {/* Tabs */}
//               <Scene
//                 tabs={true}
//                 key={Routing.drawer}
//                 hideNavBar={true}
//                 lazy={true}
//                 wrap={false}
//                 swipeEnabled={false}
//                 showIcon
//                 tabBarPosition={'bottom'}
//                 tabBarOnPress={navigation =>
//                   this.props.onPressTabBar(navigation)
//                 }
//                 inactiveTintColor={Color.primaryText}
//                 activeTintColor={Color.second}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 type={'replace'}>
//                 {/* Shop */}
//                 <Stack
//                   key={Routing.navigationGroup}
//                   title={strings('title.toBuy')}
//                   renderRightButton={() => <NavBarRightIcons />}
//                   icon={renderIconTabFromIcon}
//                   iconName={'basket-loaded'}
//                   back={true}
//                   // icon={renderIconTab}
//                   // iconName={localAssets.icTabMenu}
//                 >
//                   <Scene
//                     key={Routing.menuCategories}
//                     component={CategoriesContainer}
//                     title={strings('title.onlineShopping')}
//                     back={false}
//                   />

//                   {/* Search */}
//                   <Scene
//                     key={Routing.search}
//                     title={strings('title.search')}
//                     component={SearchContainer}
//                     hideNavBar={false}
//                   />

//                   {/* <Stack key={Routing.navigationStack} hideNavBar={true}>*/}
//                   {/* Products Lists */}
//                   <Scene
//                     key={Routing.productsLists}
//                     component={ProductsListContainer}
//                     hideNavBar={false}
//                     titleStyle={styles.titleStyleProductList}
//                   />

//                   {/* Scan */}
//                   <Scene
//                     key={Routing.scan}
//                     title={strings('title.scan')}
//                     component={ScanContainer}
//                     hideNavBar={false}
//                   />

//                   {/* Scan Recent */}
//                   <Scene
//                     key={Routing.scanRecent}
//                     title={strings('title.recentlyScanned')}
//                     component={ScanRecentContainer}
//                     hideNavBar={false}
//                   />

//                   {/*</Stack>*/}
//                 </Stack>

//                 {/* Brochure */}
//                 <Stack
//                   key={Routing.listsBrochure}
//                   title={strings('drawer.brochure')}
//                   titleStyle={styles.titleStyleLeft}
//                   renderRightButton={() => <NavBarRightIcons />}
//                   icon={renderIconTab}
//                   iconName={localAssets.icBrochure}
//                   size={30}
//                   back={true}>
//                   <Scene
//                     key={Routing.brochure}
//                     title={strings('drawer.brochure')}
//                     component={BrochureContainer}
//                     back={false}
//                   />

//                   <Scene
//                     key={Routing.brochureDetails}
//                     component={BrochureDetailsContainer}
//                   />
//                 </Stack>

//                 {/* Main */}
//                 <Stack
//                   initial
//                   key={Routing.homeGroup}
//                   title={' '}
//                   //renderRightButton={() => (<NavBarRightIcons/>)}
//                   icon={renderIconTabDinosaur}
//                   //navigationBarTitleImage={ localAssets.imgLogo }
//                   showLabel={true}
//                   navBar={NavBarMain}
//                   navigationBarTitleImageStyle={styles.imageMain}
//                   back={true}>
//                   {/* Home */}
//                   <Scene
//                     initial
//                     key={Routing.home}
//                     title={strings('title.home')}
//                     component={HomeContainer}
//                   />

//                   {/* Sponsored */}
//                   <Scene
//                     key={Routing.sponsored}
//                     component={SponsoredContainer}
//                     title={strings('title.sponsored')}
//                   />
//                 </Stack>

//                 {/* Shop Container*/}
//                 <Stack
//                   key={Routing.tabShop}
//                   title={strings('title.store')}
//                   icon={renderIconTab}
//                   iconName={localAssets.icShop}
//                   size={30}
//                   back={true}
//                   //backToInitial={true}
//                 >
//                   <Scene
//                     key={Routing.shopHome}
//                     title={strings('shopHome.shopHomeTop.shopPurchase')}
//                     component={ShopHome}
//                     back={false}
//                   />

//                   {/* Shops */}
//                   <Scene
//                     key={Routing.shop}
//                     title={strings('title.ourShops')}
//                     component={ShopContainer}
//                   />

//                   <Scene
//                     key={Routing.shopMap}
//                     title={strings('title.storeSearch')}
//                     component={ShopMapContainer}
//                   />

//                   <Scene
//                     key={Routing.shopMapDetail}
//                     title={strings('title.storeSearch')}
//                     component={ShopMapDetailsContainer}
//                   />

//                   <Scene
//                     animationEnabled={true} // it's necessary to animate when press tabs
//                     swipeEnabled={true}
//                     tabs={true}
//                     key={Routing.myAccountCoupons}
//                     onRight={() => {
//                       Routing.route(Routing.myAccountCouponsAddCouponSelect);
//                     }}
//                     rightButtonImage={localAssets.icMore}
//                     rightTitle={strings('button.add')}
//                     rightButtonTextStyle={{ color: Color.second }}
//                     tabBarComponent={renderTabBarCoupon}
//                     tabBarPosition={'top'}
//                     title={strings('title.myCoupons')}>
//                     <Scene
//                       key={Routing.myAccountActiveCoupons}
//                       component={ActiveCouponsContainer}
//                     />
//                     <Scene
//                       key={Routing.myAccountDisableCoupons}
//                       component={DisableCouponsContainer}
//                     />
//                   </Scene>

//                   <Scene
//                     key={Routing.myAccountCouponsAddCouponData}
//                     title={strings('title.myCoupons')}
//                     component={CouponsAddCouponDataContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountCouponsAddCouponSelect}
//                     title={strings('title.myCoupons')}
//                     component={CouponsAddCouponSelectContainer}
//                   />
//                   <Scene
//                     renderLeftButton={<View />}
//                     key={Routing.myAccountCouponsAddCouponSuccess}
//                     title={strings('title.myCoupons')}
//                     component={CouponsAddCouponSuccessContainer}
//                   />

//                   <Scene
//                     key={Routing.myAccountWallet}
//                     title={strings('title.myCards')}
//                     component={WalletCardListContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardType}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardTypeContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardSelect}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardSelectContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardData}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardDataContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardSuccess}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardSuccessContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletMyCardList}
//                     title={strings('title.myCards')}
//                     component={WalletMyCardListContainer}
//                     rightButtonImage={localAssets.icMore}
//                     rightTitle={strings('button.addCard')}
//                     rightButtonTextStyle={{ color: Color.second }}
//                     onRight={() => {
//                       Routing.route(Routing.myAccountWalletAddCardType);
//                     }}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletCardQrDetail}
//                     title={strings('title.cardDetail')}
//                     component={WalletQrCardContainer}
//                   />
//                 </Stack>

//                 {/* My Account */}
//                 <Stack
//                   key={Routing.myAccountGroup}
//                   title={strings('title.more')}
//                   icon={renderIconTab}
//                   iconName={localAssets.icMore}
//                   size={20}
//                   backToInitial={true}
//                   duration={0}
//                   animationEnabled={false}
//                   back={true}>
//                   <Scene
//                     initial
//                     key={Routing.myAccount}
//                     title={strings('title.more')}
//                     component={MyAccountContainer}
//                     back={false}
//                   />
//                   <Scene
//                     key={Routing.alert}
//                     title={strings('title.myAlerts')}
//                     component={AlertContainer}
//                   />

//                   {/* My anniversary Scratches */}
//                   <Scene
//                     animationEnabled={true}
//                     key={Routing.anniversaryWinModal}
//                     component={WinModal}
//                   />
//                   <Scene
//                     animationEnabled={true}
//                     key={Routing.anniversaryContainer}
//                     component={AnniversaryScratches}
//                   />
//                   <Scene
//                     animationEnabled={true}
//                     key={Routing.pendingScratches}
//                     component={PendingScratches}
//                     title={strings('title.pendingScratches')}
//                   />
//                   <Scene
//                     animationEnabled={true}
//                     key={Routing.scratchesList}
//                     component={ScratchesList}
//                     title={strings('title.scratchesList')}
//                   />
//                   <Scene
//                     animationEnabled={true}
//                     key={Routing.registerCodeForRaffle}
//                     component={RegisterCodeForRaffle}
//                     title={strings('title.registerCodeForRaffle')}
//                   />

//                   {/* My Dinitos */}
//                   <Scene
//                     animationEnabled
//                     key={Routing.myAccountMyDinitos}
//                     title={strings('title.myDinitos')}
//                     component={MyDinitos}
//                   />
//                   {/*<Scene
//                     key={Routing.login}
//                     title={strings('title.identify')}
//                     component={LoginContainer}
//                   />

//                   <Scene
//                     key={Routing.loginPassword}
//                     title={strings('title.identify')}
//                     component={LoginPasswordContainer}
//                   />

//                   <Scene
//                     key={Routing.register}
//                     title={strings('title.register')}
//                     component={RegisterContainer}
//                   />
//                   <Scene
//                     key={Routing.rememberPassword}
//                     component={RememberPasswordContainer}

//                   />*/}
//                   <Scene
//                     key={Routing.myAccountUserLogged}
//                     title={strings('title.myAccount')}
//                     component={MyAccountUserLogged}
//                   />
//                   <Scene
//                     key={Routing.accessData}
//                     title={strings('title.accessData')}
//                     component={AccessDataContainer}
//                     navigationBarStyle={styles.navigationBarStyle}
//                   />
//                   <Scene
//                     key={Routing.addresses}
//                     title={strings('title.myAddresses')}
//                     component={AddressesContainer}
//                     navigationBarStyle={styles.navigationBarStyle}
//                   />
//                   <Scene
//                     key={Routing.address}
//                     title={strings('title.myAddresses')}
//                     component={AddressContainer}
//                     navigationBarStyle={styles.navigationBarStyle}
//                   />
//                   <Scene
//                     key={Routing.contactSuccess}
//                     component={ContactSuccessContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWallet}
//                     title={strings('title.myCards')}
//                     component={WalletCardListContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardType}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardTypeContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardSelect}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardSelectContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardData}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardDataContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletAddCardSuccess}
//                     title={strings('title.myCards')}
//                     component={WalletAddCardSuccessContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletMyCardList}
//                     title={strings('title.myCards')}
//                     component={WalletMyCardListContainer}
//                     rightButtonImage={localAssets.icMore}
//                     rightTitle={strings('button.addCard')}
//                     rightButtonTextStyle={{ color: Color.second }}
//                     onRight={() => {
//                       Routing.route(Routing.myAccountWalletAddCardType);
//                     }}
//                   />
//                   <Scene
//                     key={Routing.myAccountWalletCardQrDetail}
//                     title={strings('title.cardDetail')}
//                     component={WalletQrCardContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountDinoBP}
//                     title={strings('title.dinoBPPlan')}
//                     component={DinoBPContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountDinoBPCard}
//                     title={strings('title.dinoBPPlan')}
//                     component={DinoBPCardContainer}
//                     // navigationBarStyle={styles.navigationBarStyle}
//                   />
//                   <Scene
//                     key={Routing.myAccountDinoBPMovements}
//                     title={strings('title.dinoBPMovements')}
//                     component={DinoBPCardMovementsContainer}
//                     // navigationBarStyle={styles.navigationBarStyle}
//                   />
//                   <Scene
//                     key={Routing.myAccountDinoBPMovementsDetail}
//                     component={DinoBPCardMovementsDetailContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountGiftCard}
//                     title={strings('title.giftCard')}
//                     component={GiftCardContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountGiftCardAdd}
//                     title={strings('title.giftCardAdd')}
//                     component={GiftCardAddContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountGiftCardDetail}
//                     title={strings('title.giftCard')}
//                     component={GiftCardDetailContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountGiftCardMovements}
//                     title={strings('title.giftCardMovements')}
//                     component={GiftCardMovementsContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountGiftCards}
//                     title={strings('title.giftCards')}
//                     component={GiftCardsContainer}
//                   />
//                   <Scene
//                     key={Routing.notifications}
//                     title={strings('title.notifications')}
//                     component={MyNotificationsContainer}
//                     navigationBarStyle={styles.navigationBarStyle}
//                   />
//                   <Scene
//                     key={Routing.paymentData}
//                     title={strings('title.myPaymentData')}
//                     component={PaymentDataContainer}
//                     navigationBarStyle={styles.navigationBarStyle}
//                   />
//                   <Scene
//                     key={Routing.orders}
//                     title={strings('title.myOrders')}
//                     component={OrdersContainer}
//                   />
//                   <Scene
//                     key={Routing.ordersDetail}
//                     title={strings('title.purchaseDetail')}
//                     component={OrdersDetailContainer}
//                   />
//                   <Scene
//                     key={Routing.replacementCriteria}
//                     title={strings('title.replacementCriteria')}
//                     component={ReplacementCriteriaContainer}
//                     navigationBarStyle={styles.navigationBarStyle}
//                   />

//                   <Scene
//                     key={Routing.brochure}
//                     title={strings('drawer.brochure')}
//                     component={BrochureContainer}
//                   />

//                   <Scene
//                     key={Routing.brochureDetails}
//                     component={BrochureDetailsContainer}
//                   />

//                   {/* cms */}
//                   <Scene
//                     key={Routing.cms}
//                     title={strings('recipes.information')}
//                     component={CmsContainer}
//                   />

//                   {/* Job */}
//                   <Scene
//                     key={Routing.job}
//                     title={strings('title.job')}
//                     component={JobContainer}
//                   />

//                   {/* News */}
//                   <Scene
//                     key={Routing.news}
//                     title={strings('title.news')}
//                     component={NewsContainer}
//                   />

//                   <Scene
//                     key={Routing.newsDetails}
//                     title={strings('title.news')}
//                     component={NewsDetailsContainer}
//                   />

//                   {/* Scan */}
//                   <Scene
//                     key={Routing.scan}
//                     title={strings('title.scan')}
//                     component={ScanContainer}
//                     hideNavBar={false}
//                   />

//                   {/* Shops */}
//                   <Scene
//                     key={Routing.shop}
//                     title={strings('title.ourShops')}
//                     component={ShopContainer}
//                   />

//                   {/* Shop */}
//                   <Scene
//                     key={Routing.shopDetails}
//                     title={strings('title.storeInformation')}
//                     component={ShopDetailsContainer}
//                   />

//                   <Scene
//                     key={Routing.shopMap}
//                     title={strings('title.storeSearch')}
//                     component={ShopMapContainer}
//                   />

//                   <Scene
//                     key={Routing.shopMapDetail}
//                     title={strings('title.storeSearch')}
//                     component={ShopMapDetailsContainer}
//                   />

//                   {/* Sponsored */}
//                   <Scene
//                     key={Routing.sponsored}
//                     component={SponsoredContainer}
//                   />

//                   <Scene
//                     key={Routing.contact}
//                     title={strings('title.contact')}
//                     component={ContactContainer}
//                   />

//                   {/* App Version */}
//                   <Scene
//                     key={Routing.appVersion}
//                     title={strings('title.appVersion')}
//                     component={AppVersionContainer}
//                   />

//                   {/* myAccountCoupons */}
//                   {/* Tabs */}
//                   <Scene
//                     animationEnabled={true} // it's necessary to animate when press tabs
//                     swipeEnabled={true}
//                     tabs={true}
//                     key={Routing.myAccountCoupons}
//                     onRight={() => {
//                       Routing.route(Routing.myAccountCouponsAddCouponSelect);
//                     }}
//                     rightButtonImage={localAssets.icMore}
//                     rightTitle={strings('button.add')}
//                     rightButtonTextStyle={{ color: Color.second }}
//                     tabBarComponent={renderTabBarCoupon}
//                     tabBarPosition={'top'}
//                     title={strings('title.myCoupons')}>
//                     <Scene
//                       key={Routing.myAccountActiveCoupons}
//                       component={ActiveCouponsContainer}
//                     />
//                     <Scene
//                       key={Routing.myAccountDisableCoupons}
//                       component={DisableCouponsContainer}
//                     />
//                   </Scene>
//                   <Scene
//                     key={Routing.myAccountCouponsAddCouponData}
//                     title={strings('title.myCoupons')}
//                     component={CouponsAddCouponDataContainer}
//                   />
//                   <Scene
//                     key={Routing.myAccountCouponsAddCouponSelect}
//                     title={strings('title.myCoupons')}
//                     component={CouponsAddCouponSelectContainer}
//                   />
//                   <Scene
//                     renderLeftButton={<View />}
//                     key={Routing.myAccountCouponsAddCouponSuccess}
//                     title={strings('title.myCoupons')}
//                     component={CouponsAddCouponSuccessContainer}
//                   />
//                   <Scene
//                     animationEnabled
//                     key={Routing.myAccountDeleteAccount}
//                     title={strings('title.deleteAccount')}
//                     component={DeleteAccountContainer}
//                   />
//                 </Stack>
//               </Scene>

//               {/* Lists */}

//               {/* List Select */}
//               <Scene
//                 key={Routing.listSelect}
//                 component={ListSelectContainer}
//                 navBar={NavBarCloseButton}
//                 hideNavBar={false}
//               />

//               <Scene
//                 key={Routing.listsGroup}
//                 hideNavBar={false}
//                 navBar={NavBarLists}>
//                 <Scene
//                   key={Routing.lists}
//                   title={strings('title.lists')}
//                   component={ListsContainer}
//                   hideNavBar={true}
//                 />

//                 {/* List Share */}
//                 <Scene
//                   key={Routing.listShare}
//                   component={ListShareContainer}
//                   hideNavBar={true}
//                   navBar={NavBarCloseButton}
//                 />

//                 {/* Lists HD*/}
//                 <Scene
//                   key={Routing.listsHD}
//                   title={strings('title.listsHD', {
//                     appName: strings('global.appName'),
//                   })}
//                   component={ListsHDContainer}
//                   hideNavBar={true}
//                 />

//                 {/* Lists Detail*/}
//                 <Scene
//                   key={Routing.listDetail}
//                   title={strings('title.myLists')}
//                   component={ListDetailContainer}
//                   hideNavBar={true}
//                 />

//                 {/* List Select */}
//                 <Scene
//                   key={Routing.listSelect}
//                   component={ListSelectContainer}
//                   hideNavBar={true}
//                   navBar={NavBarCloseButton}
//                 />
//               </Scene>

//               <Scene
//                 key={Routing.recipes}
//                 component={RecipesContainer}
//                 title={strings('title.recipes')}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />
//               <Scene
//                 key={Routing.recipesDetails}
//                 component={RecipesDetailsContainer}
//                 title={strings('title.recipes')}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               {/* Options */}
//               <Scene
//                 key={Routing.options}
//                 title={strings('title.options')}
//                 component={MoreInfoContainer}
//                 navigationBarStyle={styles.navigationBarStyle}
//                 hideNavBar={false}
//                 renderLeftButton={renderLeftButton}
//               />

//               {/* Maps */}
//               <Scene
//                 key={Routing.mapsTrackingDelivery}
//                 component={MapDeliveryContainer}
//                 hideNavBar={true}
//               />

//               {/* News */}
//               <Scene
//                 key={Routing.notices}
//                 title={strings('title.notices')}
//                 component={NotificationsContainer}
//                 navigationBarStyle={styles.navigationBarStyle}
//                 hideNavBar={false}
//                 renderLeftButton={renderLeftButton}
//               />

//               {/* Postal Code */}
//               <Scene
//                 key={Routing.postalCode}
//                 title={strings('title.introduceYourPostalCode')}
//                 component={PostalCodeContainer}
//                 hideNavBar={false}
//                 navBar={NavBarCloseButton}
//               />

//               {/* Products Detail */}
//               <Scene
//                 key={Routing.productDetail}
//                 component={ProductContainer}
//                 // navBar={NavBarCloseButton}
//                 hideNavBar={true}
//               />
//               <Scene
//                 key={Routing.productGallery}
//                 component={ProductGalleryContainer}
//                 hideNavBar={true}
//               />

//               {/* Products Lists */}
//               <Scene
//                 key={Routing.productsFilters}
//                 hideNavBar
//                 component={ProductsFiltersContainer}
//               />

//               {/* Schedule */}
//               <Scene
//                 key={Routing.scheduleReservation}
//                 title={strings('title.scheduleReservation')}
//                 component={ScheduleReservationContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />
//               <Scene
//                 key={Routing.shopCheckout}
//                 title={strings('title.ourShops')}
//                 component={ShopCheckoutContainer}
//                 navigationBarStyle={styles.navigationBarStyle}
//                 hideNavBar={true}
//                 renderLeftButton={renderLeftButton}
//               />

//               {/* CMS */}
//               <Scene
//                 key={Routing.cmsFullScreen}
//                 component={CmsContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 onBack={this.props.onBack ? this.props.onBack() : Routing.pop()}
//               />

//               <Scene
//                 key={Routing.orders}
//                 title={strings('title.myOrders')}
//                 component={OrdersContainer}
//                 hideNavBar={false}
//               />
//               <Scene
//                 key={Routing.ordersDetail}
//                 title={strings('title.purchaseDetail')}
//                 component={OrdersDetailContainer}
//                 hideNavBar={false}
//               />

//               {/* Coupons */}
//               <Scene
//                 key={Routing.couponsGroup}
//                 title={strings('title.myCoupons')}
//                 component={ActiveCouponsContainer}
//                 hideNavBar={false}
//                 rightButtonImage={localAssets.icMore}
//                 rightTitle={strings('button.add')}
//                 rightButtonTextStyle={{ color: Color.second }}
//                 onRight={() => {
//                   Routing.route(Routing.myAccountCouponsAddCouponSelect);
//                 }}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               <Scene
//                 key={Routing.appliedCoupons}
//                 title={strings('title.myCoupons')}
//                 component={AppliedCouponsContainer}
//                 hideNavBar={false}
//                 rightButtonImage={localAssets.icMore}
//                 rightTitle={strings('button.add')}
//                 rightButtonTextStyle={{ color: Color.second }}
//                 onRight={() => {
//                   Routing.route(Routing.myAccountCouponsAddCouponSelect);
//                 }}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               <Scene
//                 key={Routing.myAccountCouponsAddCouponData}
//                 title={strings('title.myCoupons')}
//                 component={CouponsAddCouponDataContainer}
//                 hideNavBar={false}
//               />
//               <Scene
//                 key={Routing.myAccountCouponsAddCouponSelect}
//                 title={strings('title.myCoupons')}
//                 component={CouponsAddCouponSelectContainer}
//                 hideNavBar={false}
//               />
//               <Scene
//                 key={Routing.myAccountCouponsAddCouponSuccess}
//                 title={strings('title.myCoupons')}
//                 component={sceneProps => (
//                   <CouponsAddCouponSuccessContainer
//                     {...sceneProps}
//                     isOutOfMyAccountStack={true}
//                   />
//                 )}
//                 hideNavBar={false}
//                 renderLeftButton={<View />}
//               />

//               {/* Digital Ticket */}
//               <Scene
//                 key={Routing.digitalTicket}
//                 title={strings('title.myShopping')}
//                 hideNavBar={false}
//                 component={DigitalTicketContainer}
//                 renderRightButton={<DigitalTicketButtonBar />}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 onBack={refreshOnBack}
//               />

//               {/* Paper Ticket */}
//               <Scene
//                 key={Routing.paperTicket}
//                 title={strings('digitalTicket.title')}
//                 hideNavBar={false}
//                 component={PaperTicketContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               {/* Digital Ticket Detail  */}
//               <Scene
//                 key={Routing.digitalTicketDetail}
//                 title={strings('title.purchaseDetail')}
//                 backTitle={strings('title.back')}
//                 component={DigitalTicketDetailContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//               />

//               {/* Digital Ticket Detail Tabs */}
//               <Scene
//                 key={Routing.digitalTicketGroup}
//                 title={strings('title.myShopping')}
//                 backTitle={strings('title.back')}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 inactiveTintColor={Color.primaryText}
//                 activeTintColor={Color.primary}
//                 tabBarStyle={styles.tabTicket}
//                 indicatorStyle={{ backgroundColor: Color.primary }}
//                 hideNavBar={false}>
//                 <Scene
//                   key={Routing.tabsDigitalTicket}
//                   tabBarPosition={'top'}
//                   tabs={true}
//                   hideNavBar={true}
//                   upperCaseLabel={false}
//                   wrap={false}
//                   tabBarOnPress={props => {
//                     const { defaultHandler, navigation } = props;
//                     defaultHandler();

//                     if (navigation.state.key === Routing.digitalTicketDetail) {
//                       this.props.analytics360({
//                         tag: TagsAnalytics.AnalyticsEventHomeDeliverySectionAccess,
//                       });
//                     } else {
//                       this.props.analytics360({
//                         tag: TagsAnalytics.AnalyticsEventHomeDeliverySummaryClick,
//                       });
//                     }
//                   }}>
//                   <Scene
//                     key={Routing.digitalTicketDetail}
//                     component={DigitalTicketDetailContainer}
//                     title={strings('title.purchaseDetail')}
//                     hideNavBar={true}
//                   />

//                   <Scene
//                     key={Routing.digitalTicketTrackingDelivery}
//                     component={TrackingDeliveryContainer}
//                     title={strings('homeDelivery.title')}
//                     hideNavBar={true}
//                   />
//                 </Scene>
//               </Scene>

//               {/* Orders Detail Tabs */}
//               <Scene
//                 key={Routing.ordersGroup}
//                 title={strings('title.myOrderDetail')}
//                 backTitle={strings('title.back')}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 inactiveTintColor={Color.primaryText}
//                 activeTintColor={Color.primary}
//                 tabBarStyle={styles.tabTicket}
//                 indicatorStyle={{ backgroundColor: Color.primary }}
//                 hideNavBar={false}
//                 //tabStyle={[styles.tabTicket, Platform.OS === 'ios' ? {borderBottomWidth: 1}:{borderBottomWidth: 0}]}
//               >
//                 <Scene
//                   key={Routing.tabsOrders}
//                   tabBarPosition={'top'}
//                   tabs={true}
//                   hideNavBar={true}
//                   upperCaseLabel={false}
//                   wrap={false}
//                   tabBarOnPress={props => {
//                     const { defaultHandler, navigation } = props;
//                     defaultHandler();

//                     if (navigation.state.key === Routing.ordersDetail) {
//                       this.props.analytics360({
//                         tag: TagsAnalytics.AnalyticsEventHomeDeliverySectionAccess,
//                       });
//                     } else {
//                       this.props.analytics360({
//                         tag: TagsAnalytics.AnalyticsEventHomeDeliverySummaryClick,
//                       });
//                     }
//                   }}>
//                   <Scene
//                     key={Routing.ordersDetail}
//                     component={OrdersDetailContainer}
//                     title={strings('title.purchaseDetail')}
//                     hideNavBar={true}
//                   />

//                   <Scene
//                     key={Routing.orderTrackingDelivery}
//                     component={TrackingDeliveryContainer}
//                     title={strings('homeDelivery.title')}
//                     hideNavBar={true}
//                   />
//                 </Scene>
//               </Scene>

//               {/* DinoTurn */}
//               <Scene
//                 key={Routing.dinoTurn}
//                 title={strings('dinoTurn.title')}
//                 hideNavBar={false}
//                 component={DinoTurnContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />
//               <Scene
//                 key={Routing.dinoTurnFullView}
//                 hideNavBar={true}
//                 component={DinoTurnFullViewContainer}
//               />

//               {/* OnBoarding */}
//               <Scene
//                 key={Routing.onBoardingDigitalTicket}
//                 title={strings('title.myShopping')}
//                 hideNavBar={false}
//                 component={OnBoardingDigitalTicketContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               {/* OnBoarding */}
//               <Scene
//                 key={Routing.onBoardingCoupons}
//                 title={strings('title.myCoupons')}
//                 hideNavBar={false}
//                 component={OnBoardingCouponsContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               {/* OnBoarding */}
//               <Scene
//                 key={Routing.sustainabilityConsent}
//                 title={strings('title.myShopping')}
//                 hideNavBar={false}
//                 component={SustainabilityConsentContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               {/* Rating */}
//               <Stack
//                 key={Routing.ratingGroup}
//                 title={strings('title.ratingShop')}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 onBack={() => {
//                   Routing.pop();
//                   this.props.analytics360({
//                     tag: TagsAnalytics.EventoPurchaseRatingRefused,
//                   });
//                 }}>
//                 <Scene
//                   key={Routing.rating}
//                   component={RatingContainer}
//                   hideNavBar={true}
//                 />
//                 <Scene
//                   key={Routing.ratingResult}
//                   component={RatingResultContainer}
//                   hideNavBar={true}
//                 />
//               </Stack>

//               {/* Rating Home Service */}
//               <Stack
//                 key={Routing.ratingGroupRatingHomeService}
//                 title={strings('title.rateTheHomeService')}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}>
//                 <Scene
//                   key={Routing.ratingHomeService}
//                   component={RatingHomeServiceContainer}
//                   hideNavBar={true}
//                 />
//                 <Scene
//                   key={Routing.ratingHomeServiceResult}
//                   component={RatingResultHomeServiceContainer}
//                   hideNavBar={true}
//                 />
//               </Stack>

//               <Scene
//                 key={Routing.ratingGallery}
//                 title={strings('title.ratingShop')}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 component={RatingGalleryContainer}
//                 onBack={() => {
//                   Routing.pop();
//                   this.props.analytics360({
//                     tag: TagsAnalytics.EventoPurchaseRatingRefused,
//                   });
//                 }}
//               />

//               <Scene
//                 key={Routing.ratingShowResult}
//                 title={strings('title.ratingFinished')}
//                 hideNavBar={false}
//                 component={RatingShowResultContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               {/* Request Invoice */}
//               <Stack
//                 key={Routing.requestInvoiceGroup}
//                 title={strings('requestInvoice.title')}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}>
//                 <Scene
//                   key={Routing.requestInvoice}
//                   component={RequestInvoiceDniContainer}
//                   hideNavBar={true}
//                 />
//                 <Scene
//                   key={Routing.requestInvoiceForm}
//                   component={RequestInvoiceContainer}
//                   hideNavBar={true}
//                 />
//                 <Scene
//                   key={Routing.requestInvoiceResult}
//                   component={RequestInvoiceResultContainer}
//                   hideNavBar={true}
//                 />
//               </Stack>

//               {/* Scan */}
//               <Scene
//                 key={Routing.scan}
//                 title={strings('title.scan')}
//                 component={ScanContainer}
//               />

//               {/* Shop */}
//               <Scene
//                 key={Routing.shopMap}
//                 title={strings('title.storeSearch')}
//                 component={ShopMapContainer}
//                 hideNavBar={false}
//               />

//               <Scene
//                 key={Routing.shopMapDetail}
//                 title={strings('title.storeSearch')}
//                 component={ShopMapDetailsContainer}
//                 hideNavBar={false}
//               />

//               {/* User */}
//               <Scene
//                 key={Routing.user}
//                 component={UserContainer}
//                 hideNavBar={true}
//               />

//               {/* WalletAssignCardAmount */}
//               <Scene
//                 key={Routing.myAccountWalletAssignCardList}
//                 title={strings('title.applyOnThisPurchase')}
//                 component={WalletAssignCardListContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               <Scene
//                 key={Routing.myAccountWalletAssignCardForm}
//                 title={strings('title.applyOnThisPurchase')}
//                 component={WalletAssignCardAmountContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />
//               <Scene
//                 key={Routing.myAccountWalletItemRestrictions}
//                 title={strings('title.cardRestrictions')}
//                 component={WalletItemRestrictionsListContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />
//               <Scene
//                 key={Routing.myAccountDinoBPCardAdd}
//                 title={strings('title.addCard')}
//                 component={DinoBPCardAddContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               <Scene
//                 key={Routing.myAccountSecurity}
//                 title={strings('title.security')}
//                 component={SecurityContainer}
//                 hideNavBar={false}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//               />

//               {/* Wifi */}
//               <Scene
//                 key={Routing.wifi}
//                 // title={strings('wifi.title')}
//                 hideNavBar={false}
//                 component={WifiContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 title={strings('wifi.title')}
//                 onBack={refreshOnBack}
//               />

//               <Scene
//                 key={Routing.customerModalAlerts}
//                 // title={strings('wifi.title')}
//                 hideNavBar={true}
//                 component={ModalAlertsContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 onBack={refreshOnBack}
//               />

//               <Scene
//                 key={Routing.codePin}
//                 hideNavBar={true}
//                 component={CodePinContainer}
//                 backButtonTintColor={Color.second}
//                 backButtonTextStyle={{ color: Color.second }}
//                 backTitle={strings('title.back')}
//                 onBack={refreshOnBack}
//               />

//               <Scene
//                 hideNavBar={true}
//                 key={Routing.addressRegister}
//                 title={strings('title.myAddresses')}
//                 component={AddressContainer}
//               />
//             </Scene>

//             {/* lightBox */}
//             <Scene
//               key={Routing.lightBoxDeleteCardModal}
//               hideNavBar
//               component={LightBoxDeleteCardModalContainer}
//             />
//             <Scene
//               key={Routing.lightBoxCouponConditions}
//               hideNavBar
//               component={LightBoxCouponConditionsContainer}
//             />
//             <Scene
//               key={Routing.lightBoxNotification}
//               hideNavBar
//               component={NotificationContainer}
//             />
//             <Scene
//               key={Routing.lightBoxPassword}
//               hideNavBar
//               component={LightBoxPasswordContainer}
//             />
//             <Scene
//               key={Routing.lightBoxProduct}
//               hideNavBar
//               component={LightBoxProductContainer}
//             />
//             <Scene
//               key={Routing.lightBoxScheduleReservationInfo}
//               hideNavBar
//               component={LightBoxScheduleReservationInfo}
//             />
//             <Scene
//               key={Routing.lightBoxRGPD}
//               hideNavBar
//               component={LightBoxRGPDContainer}
//             />
//             <Scene
//               key={Routing.lightBoxConsentMode}
//               hideNavBar
//               component={LightBoxConsentModeContainer}
//             />
//             <Scene
//               key={Routing.lightBoxPromotionCart}
//               hideNavBar
//               component={LightBoxPromotionCart}
//             />
//             <Scene
//               key={Routing.lightBoxQrCode}
//               hideNavBar
//               component={LightBoxQrCodeContainer}
//             />
//             <Scene
//               key={Routing.lightBoxScheduleReservationRenew}
//               hideNavBar
//               component={LightBoxScheduleReservationRenew}
//             />
//             <Scene
//               key={Routing.lightBoxSelector}
//               hideNavBar
//               component={LightBoxSelector}
//             />
//             <Scene
//               key={Routing.lightBoxShops}
//               hideNavBar
//               component={LightBoxShopsContainer}
//             />
//             <Scene
//               key={Routing.lightBoxSubscribeList}
//               hideNavBar
//               component={LightBoxSubscribeList}
//             />
//             <Scene
//               key={Routing.lightBoxUniversalLinks}
//               hideNavBar
//               component={UniversalLinksContainer}
//             />
//             <Scene
//               key={Routing.lightBoxTrackingDelivery}
//               hideNavBar
//               component={LightBoxTrackingDeliveryContainer}
//             />
//             <Scene
//               key={Routing.lightBoxShopInfo}
//               hideNavBar
//               component={LightBoxShopInfoContainer}
//             />
//             <Scene
//               key={Routing.lightBoxWifi}
//               hideNavBar
//               component={LightBoxWifiContainer}
//             />
//           </Lightbox>
//         </Modal>
//       </Router>
//     );
//   }
// }

// const renderIconTab = ({ iconName, focused, size }) => {
//   return (
//     <Image
//       style={[
//         {
//           width: size,
//           height: size,
//           tintColor: focused ? Color.second : Color.primaryText,
//         },
//       ]}
//       source={iconName}
//       resizeMode={'contain'}
//     />
//   );
// };

// const renderTabBarCoupon = props => {
//   const { jumpTo } = props; // the method to switch between tabs with swipe effect
//   const { state } = props.navigation;
//   const { index, routes } = state;

//   return (
//     <View style={[styles.tabs]}>
//       <View style={[styles.tabsContainer]}>
//         {routes.map((route, routePosition) => {
//           const isFocused = index === routePosition;
//           const backgroundColor = isFocused ? Color.primary : Color.white;
//           const textColor = isFocused ? Color.white : Color.primary;
//           const borderStyle =
//             routePosition === 0
//               ? { borderTopLeftRadius: 10, borderBottomLeftRadius: 10 }
//               : {
//                   borderTopRightRadius: 10,
//                   borderBottomRightRadius: 10,
//                 };
//           const buttonText =
//             routePosition === 0
//               ? strings('coupon.current')
//               : strings('coupon.consumed');
//           return (
//             <TouchableOpacity
//               key={route.key}
//               onPress={() => jumpTo(route.key)}
//               style={[
//                 { backgroundColor: backgroundColor },
//                 styles.buttonTab,
//                 borderStyle,
//               ]}>
//               <Text style={{ color: textColor, fontWeight: 'bold' }}>
//                 {buttonText}
//               </Text>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </View>
//   );
// };

// const renderIconTabDinosaur = ({ focused }) => {
//   return (
//     <View
//       style={[
//         styles.containerIconTabDinosaur,
//         { borderColor: focused ? Color.second : Color.primaryText },
//       ]}>
//       <Image
//         style={styles.iconTabDinosaur}
//         source={localAssets.imgDinosaur}
//         //resizeMode={ 'contain' }
//       />
//     </View>
//   );
// };

// const renderIconTabFromIcon = ({ iconName, focused }) => {
//   return (
//     <Icon
//       style={{ color: focused ? Color.second : Color.primaryText }}
//       name={iconName}
//       size={25}
//     />
//   );
// };

// const refreshOnBack = () => {
//   NavigationService.goBack();
//   /*setTimeout(() => {
//     Routing.refresh()
//   }, 100);
//   */
// };

// const styles = StyleSheet.create({
//   buttonTab: {
//     display: 'flex',
//     width: '50%',
//     height: 50,
//     borderWidth: 1,
//     borderColor: Color.primary,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   container: {
//     backgroundColor: 'yellow',
//   },
//   containerIconTabDinosaur: {
//     width: 45,
//     height: 45,
//     borderRadius: 45 / 2,
//     position: 'relative',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     marginTop: 15,
//   },
//   navBarImage: {
//     width: width / 2,
//     height: '100%',
//     alignSelf: 'center',
//     resizeMode: 'contain',
//     backgroundColor: 'white',
//   },
//   navigationBarStyle: {
//     backgroundColor: 'white',
//     borderBottomColor: 'white',
//     borderBottomWidth: 0,
//     //iOS -> Shadow
//     shadowOpacity: 0,
//     shadowRadius: 0,
//     shadowOffset: {
//       height: 0,
//       width: 0,
//     },
//     //Android -> Shadow
//     elevation: 0,
//   },
//   router: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
//   tabBarStyle: {
//     backgroundColor: Color.lightGrey,
//     borderBottomWidth: 1,
//     borderBottomColor: Color.lightGrey,
//   },
//   titleStyle: {
//     fontSize: Style.FONT_SIZE_TITLE,
//     color: Color.primaryText,
//     backgroundColor: 'white',
//     alignSelf: 'center',
//   },
//   titleStyleProductList: {
//     width: Platform.OS === 'ios' ? '100%' : '65%',
//     maxWidth: Platform.OS === 'ios' ? 150 : '65%',
//   },
//   titleStyleLeft: {
//     flex: 0.6,
//   },
//   iconTabDinosaur: {
//     width: 42,
//     height: 42,
//   },
//   imageMain: {
//     width: 120,
//     height: 60,
//     resizeMode: Platform.OS === 'ios' ? 'contain' : 'center',
//     marginLeft: Platform.OS === 'ios' ? 0 : 20,
//     paddingLeft: Platform.OS === 'ios' ? 0 : 20,
//   },
//   tabs: {
//     width: Style.DEVICE_WIDTH,
//     marginTop: Style.PADDING,
//     paddingHorizontal: Style.PADDING,
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   tabsContainer: {
//     width: '85%',
//     display: 'flex',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   tabTicket: {
//     backgroundColor: Color.white,
//     borderColor: Color.primaryText,
//     borderRightWidth: 1,
//   },
// });

// const mapStateToPropsAction = {
//   onPressTabBar,
//   analytics360,
// };

// export default connect(null, mapStateToPropsAction)(RouterComponent);
