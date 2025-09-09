import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { setNavigationRef } from './Routing';

// Import all containers
import AppContainer from '../services/app/AppContainer';
import LoginContainer from '../modules/login/containers/LoginContainer';
import LoginPasswordContainer from '../modules/login/containers/LoginPasswordContainer';
import RegisterContainer from '../modules/login/containers/RegisterContainer';
import RememberPasswordContainer from '../modules/login/containers/RememberPasswordContainer';
import RememberPasswordMessageContainer from '../modules/login/containers/RememberPasswordMessageContainer';
import AccessDataContainer from '../modules/myAccount/accessData/AccessDataContainer';
import HomeContainer from '../modules/home/HomeContainer';
import CartContainer from '../modules/cart/containers/CartContainer';
import CheckoutContainer from '../modules/checkout/container/CheckoutContainer';
import MyAccountContainer from '../modules/myAccount/MyAccountContainer';
import MyAccountUserLogged from '../modules/myAccount/MyAccountUserLoggedContainer';
import DigitalTicketContainer from '../modules/digitalTicket/container/DigitalTicketContainer';
import OrdersContainer from '../modules/myAccount/orders/containers/OrdersContainer';
import ListsContainer from '../modules/myAccount/lists/containers/ListsContainer';
import ListSelectContainer from '../modules/myAccount/lists/containers/ListSelectContainer';
import ListsHDContainer from '../modules/myAccount/lists/containers/ListsHDContainer';
import ShopContainerWithAuth from '../modules/shop/container/ShopContainerWithAuth';
import CategoriesContainer from '../modules/categories/containers/CategoriesContainer';
import ProductContainer from '../modules/product/containers/ProductContainer';
import ProductsListContainer from '../modules/productsList/containers/ProductsListContainer';
import SearchContainer from '../modules/search/containers/SearchContainer';
import ScanContainer from '../modules/scan/containers/ScanContainer';
import ContactContainer from '../modules/contact/containers/ContactContainer';
import ContactSuccessContainer from '../modules/contact/containers/ContactSuccessContainer';
import NewsContainer from '../modules/news/containers/NewsContainer';
import NewsDetailsContainer from '../modules/news/containers/NewsDetailsContainer';
import RecipesContainer from '../modules/recipes/containers/RecipesContainer';
import RecipesDetailsContainer from '../modules/recipes/containers/RecipesDetailsContainer';
import RatingContainer from '../modules/rating/containers/RatingContainer';
import RatingResultContainer from '../modules/rating/containers/RatingResultContainer';
import RatingShowResultContainer from '../modules/rating/containers/RatingShowResultContainer';
import RatingGalleryContainer from '../modules/rating/containers/RatingGalleryContainer';
import RatingHomeServiceContainer from '../modules/ratingHomeService/containers/RatingHomeServiceContainer';
import RatingResultHomeServiceContainer from '../modules/ratingHomeService/containers/RatingResultHomeServiceContainer';
import FastPassAffluenceContainer from '../modules/fastPass/containers/FastPassAffluenceContainer';
import FastPassQrContainer from '../modules/fastPass/containers/FastPassQrContainer';
import FastPassReservationContainer from '../modules/fastPass/containers/FastPassReservationContainer';
import FastPassShopContainer from '../modules/fastPass/containers/FastPassShopContainer';
import DinoTurnContainer from '../modules/dinoTurn/containers/DinoTurnContainer';
import DinoTurnFullViewContainer from '../modules/dinoTurn/containers/DinoTurnFullViewContainer';
import DigitalTicketDetailContainer from '../modules/digitalTicket/container/DigitalTicketDetailContainer';
import BrochureContainer from '../modules/brochure/containers/BrochureContainer';
import BrochureDetailsContainer from '../modules/brochure/containers/BrochureDetailsContainer';
import AnniversaryContainer from '../modules/anniversary/containers/AnniversaryContainer';
import AnniversaryTermsContainer from '../modules/anniversary/containers/AnniversaryTermsContainer';

// LightBox imports
import LightBoxSelectorContainer from '../modules/lightBox/LightBoxSelectorContainer';
import LightBoxRGPDContainer from '../modules/lightBox/LightBoxRGPDContainer';
import LightBoxConsentModeContainer from '../modules/lightBox/LightBoxConsentModeContainer';

// MyAccount imports
import CouponsContainer from '../modules/myAccount/coupones/containers/CouponsContainer.js';
import ActiveCouponsContainer from '../modules/myAccount/coupones/containers/ActiveCouponsContainer';
import AddCouponDataContainer from '../modules/myAccount/coupones/containers/CouponsAddCouponDataContainer';
import AddCouponSelectContainer from '../modules/myAccount/coupones/containers/CouponsAddCouponSelectContainer';
import AddCouponSuccessContainer from '../modules/myAccount/coupones/containers/CouponsAddCouponSuccessContainer';
import DinoBPContainer from '../modules/myAccount/dinoBP/containers/DinoBPContainer';
import MyDinitosContainer from '../modules/myAccount/dinitosAccumulation/container/MyDinitos';
import DinoBPCardAddContainer from '../modules/myAccount/dinoBP/containers/DinoBPCardAddContainer';
import DinoBPCardContainer from '../modules/myAccount/dinoBP/containers/DinoBPCardContainer';
import DinoBPCardMovementsContainer from '../modules/myAccount/dinoBP/containers/DinoBPCardMovementsContainer';
import DinoBPCardMovementsDetailContainer from '../modules/myAccount/dinoBP/containers/DinoBPCardMovementsDetailContainer';
import DisableCouponsContainer from '../modules/myAccount/coupones/containers/DisableCouponsContainer';
import DeleteAccountContainer from '../modules/myAccount/deleteAccount/DeleteAccountContainer';
import GiftCardContainer from '../modules/myAccount/giftCard/containers/GiftCardContainer';
import GiftCardAddContainer from '../modules/myAccount/giftCard/containers/GiftCardAddContainer';
import GiftCardDetailContainer from '../modules/myAccount/giftCard/containers/GiftCardDetailContainer';
import GiftCardMovementsContainer from '../modules/myAccount/giftCard/containers/GiftCardMovementsContainer';
import GiftCardsContainer from '../modules/myAccount/giftCard/containers/GiftCardsContainer';
import WalletCardListContainer from '../modules/myAccount/wallet/containers/WalletCardListContainer';
import AddCardTypeContainer from '../modules/myAccount/wallet/containers/WalletAddCardTypeContainer.js';
import AddCardSelectContainer from '../modules/myAccount/wallet/containers/WalletAddCardSelectContainer.js';
import AddCardDataContainer from '../modules/myAccount/wallet/containers/WalletAddCardDataContainer.js';
import AddCardSuccessContainer from '../modules/myAccount/wallet/containers/WalletAddCardSuccessContainer.js';
import AssignCardFormContainer from '../modules/myAccount/wallet/containers/WalletAssignCardAmountContainer';
import AssignCardListContainer from '../modules/myAccount/wallet/containers/WalletAssignCardListContainer.js';
import CardQrDetailContainer from '../modules/myAccount/wallet/containers/WalletQrCardContainer';
import ItemRestrictionsContainer from '../modules/myAccount/wallet/containers/WalletItemRestrictionsListContainer';
import MyCardListContainer from '../modules/myAccount/wallet/containers/WalletMyCardListContainer';
import SecurityContainer from '../modules/myAccount/security/SecurityContainer';
import AlertContainer from '../modules/myAccount/alerts/containers/AlertContainer';
import ReplacementCriteriaContainer from '../modules/myAccount/replacementCriteria/ReplacementCriteriaContainer';
import PaymentDataContainer from '../modules/myAccount/paymentData/containers/PaymentDataContainer';
import OnBoardingContainer from '../modules/onboarding/container/OnBoardingInitAppContainer.js';
import AppliedCouponsContainer from '../modules/myAccount/coupones/containers/AppliedCouponsContainer';
import OrderDetailContainer from '../modules/myAccount/orders/containers/OrdersDetailContainer.js';
import BlackFridayContainer from '../modules/blackFriday/BlackFridayContainer';
import BlackFridayListShopContainer from '../modules/blackFriday/BlackFridayListShopContainer';
import CheckoutListGiftCard from '../modules/checkout/container/CheckoutListGiftCard';
import ShopCheckoutContainer from '../modules/shop/container/ShopCheckoutContainer';
import ShopDetailsContainer from '../modules/shop/container/ShopDetailsContainer';
import ShopMapContainer from '../modules/shop/container/ShopMapContainer';
import ShopMapDetailsContainer from '../modules/shop/container/ShopMapDetailsContainer';
import ShopHome from '../modules/shopHome/ShopHomeContainer';
import SponsoredContainer from '../modules/sponsor/SponsoredContainer';
import JobContainer from '../modules/job/JobContainer';
import MoreInfoContainer from '../modules/moreInfo/MoreInfoContainer';
import PostalCodeContainer from '../modules/postalCode/containers/PostalCodeContainer';
import ProductGalleryContainer from '../modules/product/containers/ProductGalleryContainer';
import ProductsFiltersContainer from '../modules/productsList/containers/ProductsFiltersContainer';
import ScanRecentContainer from '../modules/scan/containers/ScanRecentContainer';
import ScheduleReservationContainer from '../modules/scheduleReservation/containers/ScheduleReservationContainer';
import TrackingDeliveryContainer from '../modules/trackingDelivery/container/TrackingDeliveryContainer';
import MapDeliveryContainer from '../modules/trackingDelivery/container/MapDeliveryContainer';
import WifiContainer from '../modules/wifi/WifiContainer';
import PaperTicketContainer from '../modules/paperTicket/container/PaperTicketContainer';
import CodePinContainer from '../modules/pinCode/PinCodeContainer';
import OnBoardingDigitalTicketContainer from '../modules/onboarding/container/OnBoardingDigitalTicketContainer';
import OnBoardingCouponsContainer from '../modules/onboarding/container/OnBoardingCouponsContainer';
import SustainabilityConsentContainer from '../modules/sustainabilityConsent/SustainabilityConsentContainer';
import RequestInvoiceContainer from '../modules/requestInvoice/containers/RequestInvoiceContainer';
import RequestInvoiceDniContainer from '../modules/requestInvoice/containers/RequestInvoiceDniContainer';
import RequestInvoiceResultContainer from '../modules/requestInvoice/containers/RequestInvoiceResultContainer';
import CmsContainer from '../modules/cms/CmsContainer';
import NotificationsContainer from '../modules/notifications/NotificationsContainer';
import UserContainer from '../services/user/UserContainer';
import NotificationContainer from '../services/notifications/NotificationContainer';
import UniversalLinksContainer from '../services/universalLinks/UniversalLinksContainer';
import AppVersionContainer from '../modules/myAccount/appVersion/containers/AppVersionContainer';
import WinModal from '../components/WinModal';
import ModalAlertsContainer from '../modules/modalAlerts/ModalAlertsContainer';
import { Image, View, Text } from 'react-native';

// Import navigation components
import NavBarCart from '../modules/navigation/NavBarCart';
import NavBarCloseButton from '../modules/navigation/NavBarCloseButton';
import NavBarLogo from '../modules/navigation/NavBarLogo';
import NavBarTitle from '../modules/navigation/NavBarTitle';
import NavBarBackAndCloseButton from '../modules/navigation/NavBarBackAndCloseButton';
import NavBarRightIcons from '../modules/navigation/NavBarRightIcons';
import NavBarMain from '../modules/navigation/NavBarMain';
import NavBarLists from '../modules/navigation/NavBarLists';

// Import resources
import { strings } from '../resources/locales/i18n';
import Color from '../resources/values/Color';
import { localAssets } from '../resources/assets/assets';
import { SafeAreaView } from 'react-native-safe-area-context';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';
import AddressesContainer from '../modules/myAccount/addresses/containers/AddressesContainer.js';
import AddressContainer from '../modules/myAccount/addresses/containers/AddressContainer.js';

const renderIconTabFromIcon = ({ iconName, focused }: { iconName: string; focused: boolean }) => {
  return (
    <SimpleLineIcons name={iconName} color={focused ? Color.second : Color.primaryText} size={25} />
  );
};

function TabNavigator() {
  return (
    <SafeAreaView edges={['top']} style={{flex: 1}}>
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: Color.second,
        tabBarInactiveTintColor: Color.primaryText,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Color.white,
          elevation: 0,
          height: 65,
          paddingHorizontal: 20,
        },
        tabBarItemStyle: {
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          textAlign: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 5,
        },
        tabBarIconStyle: {
          paddingHorizontal: 5,
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
        },
      }}
    >
      <Tab.Screen 
        name="Shop" 
        component={CategoriesContainer}
        options={{
          tabBarLabel: strings('title.toBuy'),
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5, width: 50, height: 50 }}>
              {renderIconTabFromIcon({ iconName: 'basket-loaded', focused })}
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Brochure" 
        component={BrochureContainer}
        options={{
          tabBarLabel: strings('drawer.brochure'),
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5 }}>
              <Image
                source={localAssets.icBrochure}
                style={{
                  width: 30,
                  height: 30,
                  tintColor: focused ? Color.second : Color.primaryText,
                  marginTop: 5,
                }}
                resizeMode="contain"
              />
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Home" 
        component={HomeContainer}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                marginTop: 15,
                backgroundColor: focused ? Color.second : Color.primaryText,
                justifyContent: 'center',
                alignItems: 'center',
                height: 48,
                width: 48,
                borderRadius: 24
              }}>
              <Image
                source={localAssets.imgDinosaur}
                style={{
                  width: 45,
                  height: 45,
                }}
                resizeMode="contain"
              />
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="Store" 
        component={ShopContainerWithAuth}
        options={{
          tabBarLabel: strings('title.store'),
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5 }}>
              <Image
                source={localAssets.icShop}
                style={{
                  width: 30,
                  height: 30,
                  tintColor: focused ? Color.second : Color.primaryText,
                  marginTop: 5,
                }}
                resizeMode="contain"
              />
            </View>
          ),
        }}
      />
      <Tab.Screen 
        name="MyAccount" 
        component={MyAccountContainer}
        options={{
          tabBarLabel: strings('title.more'),
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5 }}>
              <Image
                source={localAssets.icMore}
                style={{
                  width: 30,
                  height: 30,
                  tintColor: focused ? Color.second : Color.primaryText,
                  marginTop: 5,
                }}
                resizeMode="contain"
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
    </SafeAreaView>
  );
}

// Main Stack Navigator
function AppNavigator() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
    <NavigationContainer ref={setNavigationRef}>
      <Stack.Navigator
        initialRouteName="App"
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* App Container */}
        <Stack.Screen name="App" component={AppContainer} />
        
        {/* Auth Screens */}
        <Stack.Screen 
          name="Login" 
          component={LoginContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
            title: strings('title.identify'),
          }}
        />
        <Stack.Screen 
          name="LoginPassword" 
          component={LoginPasswordContainer}
          options={{
            headerShown: true,
            header: () => <NavBarBackAndCloseButton closeButton={false} />,
            title: strings('title.identify'),
          }}
        />
        <Stack.Screen 
          name="Register" 
          component={RegisterContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
            title: strings('title.register'),
          }}
        />
        <Stack.Screen 
          name="RememberPassword" 
          component={RememberPasswordContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
            title: strings('title.rememberPassword'),
          }}
        />
        <Stack.Screen 
          name="RememberPasswordMessage" 
          component={RememberPasswordMessageContainer}
          options={{
            headerShown: true,
            header: () => <NavBarBackAndCloseButton />,
          }}
        />

        {/* Auth Scene Group - для совместимости со старым Routing.js */}
        <Stack.Screen 
          name="authScene" 
          component={LoginContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
            title: strings('title.identify'),
          }}
        />

        {/* Main Tab Navigator */}
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen name="Drawer" component={TabNavigator} />

        {/* Cart */}
        <Stack.Screen 
          name="Cart" 
          component={CartContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCart />,
          }}
        />

        <Stack.Screen 
          name="cart" 
          component={CartContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCart />,
          }}
        />

        {/* Checkout */}
        <Stack.Screen 
          name="Checkout" 
          component={CheckoutContainer}
          options={{
            headerShown: true,
            header: () => <NavBarLogo />,
            title: strings('title.checkout'),
          }}
        />

        {/* checkout (for compatibility) */}
        <Stack.Screen 
          name="checkout" 
          component={CheckoutContainer}
          options={{
            headerShown: true,
            header: () => <NavBarLogo />,
            title: strings('title.checkout'),
          }}
        />

        {/* My Account */}
        <Stack.Screen 
          name="MyAccount" 
          component={MyAccountContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.myAccount')} />,
            title: strings('title.myAccount'),
          }}
        />
        <Stack.Screen 
          name="MyAccountUserLogged" 
          component={MyAccountUserLogged}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.myAccount')} />,
            title: strings('title.myAccount'),
          }}
        />

        {/* Access Data */}
        <Stack.Screen 
          name="accessData" 
          component={AccessDataContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.accessData')} />,
            title: strings('title.accessData'),
          }}
        />

        {/* Notifications */}
        <Stack.Screen 
          name="notifications" 
          component={NotificationsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.notifications')} />,
            title: strings('title.notifications'),
          }}
        />

        {/* Lists Group */}
        <Stack.Screen 
          name="listsGroup" 
          component={ListsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.myAccount')} />,
            title: strings('title.myAccount'),
          }}
        />

        {/* List Select */}
        <Stack.Screen 
          name="listSelect" 
          component={ListSelectContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.listSelect')} />,
          }}
        />

        {/* Lists HD */}
        <Stack.Screen 
          name="listsHD" 
          component={ListsHDContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={ strings('title.listsHD')} />,
            title: strings('title.listsHD'),
          }}
        />

        {/* Categories */}
        <Stack.Screen 
          name="Categories" 
          component={CategoriesContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.categories')} />,
            title: strings('title.categories'),
          }}
        />

        {/* Product */}
        <Stack.Screen 
          name="Product" 
          component={ProductContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="ProductGallery" 
          component={ProductGalleryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Products List */}
        <Stack.Screen 
          name="ProductsList" 
          component={ProductsListContainer}
          options={{
            headerShown: true,
            header: (props) => <NavBarMain canGoBack={true} title={props?.route?.params?.title} />,
          }}
        />
        <Stack.Screen 
          name="ProductsFilters" 
          component={ProductsFiltersContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Search */}
        <Stack.Screen 
          name="Search" 
          component={SearchContainer}
          options={{
            headerShown: true,
            header: (props) => <NavBarMain canGoBack={true} title={props?.route?.params?.title} />,
            title: strings('title.search'),
          }}
        />

        {/* Scan */}
        <Stack.Screen 
          name="Scan" 
          component={ScanContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.scan')} />,
          }}
        />
        <Stack.Screen 
          name="ScanRecent" 
          component={ScanRecentContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.recentlyScanned')} />,
          }}
        />

        {/* Contact */}
        <Stack.Screen 
          name="contact" 
          component={ContactContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.contact')} />,
          }}
        />
        <Stack.Screen 
          name="contactSuccess" 
          component={ContactSuccessContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* News */}
        <Stack.Screen 
          name="News" 
          component={NewsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.news')} />,
          }}
        />
        <Stack.Screen 
          name="NewsDetails" 
          component={NewsDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.news')} />,
          }}
        />

        {/* Recipes */}
        <Stack.Screen 
          name="recipes" 
          component={RecipesContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.recipes')} />,
          }}
        />
        <Stack.Screen 
          name="recipesDetails" 
          component={RecipesDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.recipes')} />,
          }}
        />

        {/* Rating */}
        <Stack.Screen 
          name="rating" 
          component={RatingContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.rating')} />,
          }}
        />
        <Stack.Screen 
          name="ratingResult" 
          component={RatingResultContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.rating')} />,
          }}
        />
        <Stack.Screen 
          name="ratingShowResult" 
          component={RatingShowResultContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.rating')} />,
          }}
        />
        <Stack.Screen 
          name="ratingGallery" 
          component={RatingGalleryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.rating')} />,
          }}
        />
        <Stack.Screen 
          name="ratingHomeService" 
          component={RatingHomeServiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.rating')} />,
          }}
        />
        <Stack.Screen 
          name="ratingHomeServiceResult" 
          component={RatingResultHomeServiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.rating')} />,
          }}
        />

        {/* Fast Pass */}
        <Stack.Screen 
          name="fastPassAffluence" 
          component={FastPassAffluenceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.affluence')} />,
            title: strings('title.affluence'),
          }}
        />
        <Stack.Screen 
          name="fastPassQR" 
          component={FastPassQrContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.fastPass')} />,
            title: strings('title.fastPass'),
          }}
        />
        <Stack.Screen 
          name="fastPassReservation" 
          component={FastPassReservationContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.fastPass')} />,
            title: strings('title.fastPass'),
          }}
        />
        <Stack.Screen 
          name="fastPassShop" 
          component={FastPassShopContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.storeSearch')} />,
            title: strings('title.storeSearch'),
          }}
        />

        {/* Dino Turn */}
        <Stack.Screen 
          name="dinoTurn" 
          component={DinoTurnContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.dinoTurn')} />,
          }}
        />
        <Stack.Screen 
          name="dinoTurnFullView" 
          component={DinoTurnFullViewContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.dinoTurn')} />,
          }}
        />

        {/* Digital Ticket */}
        <Stack.Screen 
          name="digitalTicketDetail" 
          component={DigitalTicketDetailContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.digitalTicket')} />,
          }}
        />

        {/* Brochure */}
        <Stack.Screen 
          name="brochure" 
          component={BrochureContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.brochure')} />,
          }}
        />
        <Stack.Screen 
          name="brochureDetails" 
          component={BrochureDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.brochure')} />,
          }}
        />

        {/* Anniversary */}
        <Stack.Screen 
          name="anniversary" 
          component={AnniversaryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.anniversary')} />,
            title: strings('title.anniversary'),
          }}
        />
        <Stack.Screen 
          name="anniversaryTerms" 
          component={AnniversaryTermsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.anniversary')} />,
            title: strings('title.anniversary'),
          }}
        />

        {/* Black Friday */}
        <Stack.Screen 
          name="BlackFriday" 
          component={BlackFridayContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
          }}
        />
        <Stack.Screen 
          name="BlackFridayListShop" 
          component={BlackFridayListShopContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
          }}
        />

        {/* Gift Cards */}
        <Stack.Screen 
          name="ListGiftCard" 
          component={CheckoutListGiftCard}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
            title: strings('title.giftCard'),
          }}
        />

        {/* Shop */}
        <Stack.Screen 
          name="ShopCheckout" 
          component={ShopCheckoutContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.ourShops')} />,
          }}
        />
        <Stack.Screen 
          name="ShopDetails" 
          component={ShopDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.storeInformation')} />,
          }}
        />
        <Stack.Screen 
          name="shopDetails" 
          component={ShopDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.storeInformation')} />,
          }}
        />
        <Stack.Screen 
          name="ShopMap" 
          component={ShopMapContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.storeSearch')} />,
          }}
        />
        <Stack.Screen 
          name="shopMap" 
          component={ShopMapContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.storeSearch')} />,
          }}
        />
        <Stack.Screen 
          name="ShopMapDetails" 
          component={ShopMapDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.storeSearch')} />,
          }}
        />
        <Stack.Screen 
          name="Sponsored" 
          component={SponsoredContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.sponsored')} />,
          }}
        />

        {/* Other screens */}
        <Stack.Screen 
          name="job" 
          component={JobContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.job')} />,
          }}
        />
        <Stack.Screen 
          name="MoreInfo" 
          component={MoreInfoContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.options')} />,
          }}
        />
        <Stack.Screen 
          name="PostalCode" 
          component={PostalCodeContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.introduceYourPostalCode')} />,
          }}
        />
        <Stack.Screen 
          name="postalCode" 
          component={PostalCodeContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.introduceYourPostalCode')} />,
          }}
        />
        <Stack.Screen 
          name="ScheduleReservation" 
          component={ScheduleReservationContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.scheduleReservation')} />,
          }}
        />
        <Stack.Screen 
          name="scheduleReservation" 
          component={ScheduleReservationContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.scheduleReservation')} />,
          }}
        />
        <Stack.Screen 
          name="TrackingDelivery" 
          component={TrackingDeliveryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('homeDelivery.title')} />,
          }}
        />
        <Stack.Screen 
          name="MapDelivery" 
          component={MapDeliveryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="Wifi" 
          component={WifiContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="PaperTicket" 
          component={PaperTicketContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="codePin" 
          component={CodePinContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="OnBoardingDigitalTicket" 
          component={OnBoardingDigitalTicketContainer}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="Addresses" 
          component={AddressesContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addresses')} />,
            title: strings('title.addresses'),
          }}
        />
        <Stack.Screen 
          name="Address" 
          component={AddressContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.shippingAddress')} />,
            title: strings('title.shippingAddress'),
          }}
        />
        <Stack.Screen 
          name="AddressRegister" 
          component={AddressContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addAddress')} />,
            title: strings('title.addAddress'),
          }}
        />
        
        <Stack.Screen 
          name="OnBoardingCoupons" 
          component={OnBoardingCouponsContainer}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="SustainabilityConsent" 
          component={SustainabilityConsentContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.myShopping')} />,
          }}
        />
        <Stack.Screen 
          name="RequestInvoice" 
          component={RequestInvoiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('requestInvoice.title')} />,
          }}
        />
        <Stack.Screen 
          name="RequestInvoiceDni" 
          component={RequestInvoiceDniContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('requestInvoice.title')} />,
          }}
        />
        <Stack.Screen 
          name="RequestInvoiceResult" 
          component={RequestInvoiceResultContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('requestInvoice.title')} />,
          }}
        />

        <Stack.Screen 
          name="cms" 
          component={CmsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('recipes.information')} />,
          }}
        />
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.notices')} />,
          }}
        />
        <Stack.Screen 
          name="User" 
          component={UserContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="Notification" 
          component={NotificationContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="UniversalLinks" 
          component={UniversalLinksContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="WinModal" 
          component={WinModal}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
        <Stack.Screen 
          name="ModalAlerts" 
          component={ModalAlertsContainer}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />

        {/* LightBox Screens - temporarily removed due to import issues */}
        <Stack.Screen 
          name="lightBoxSelector" 
          component={LightBoxSelectorContainer}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
        <Stack.Screen 
          name="lightBoxRGPD" 
          component={LightBoxRGPDContainer}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
        <Stack.Screen 
          name="LightBoxConsentMode" 
          component={LightBoxConsentModeContainer}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />

        {/* Anniversary Container */}
        <Stack.Screen 
          name="anniversaryContainer" 
          component={AnniversaryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton />,
            title: strings('title.anniversary'),
          }}
        />















        {/* LightBox screens temporarily removed due to import issues */}

        {/* Other missing screens */}
        <Stack.Screen 
          name="DigitalTicketGroup" 
          component={DigitalTicketContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.digitalTicket')} />,
          }}
        />

        <Stack.Screen 
          name="digitalTicket" 
          component={DigitalTicketContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.digitalTicket')} />,
          }}
        />

        {/* MyAccount screens temporarily removed due to import issues */}

        <Stack.Screen 
          name="myAccountGroup" 
          component={MyAccountContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.myAccount')} />,
          }}
        />

        <Stack.Screen 
          name="ratingGroup" 
          component={RatingContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.rating')} />,
          }}
        />

        <Stack.Screen 
          name="ratingGroupRatingHomeService" 
          component={RatingHomeServiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.ratingHomeService')} />,
          }}
        />

        <Stack.Screen 
          name="requestInvoiceGroup" 
          component={RequestInvoiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.requestInvoice')} />,
          }}
        />

        <Stack.Screen 
          name="navigationGroup" 
          component={TabNavigator}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="homeGroup" 
          component={HomeContainer}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="mainGroup" 
          component={TabNavigator}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="brochureGroup" 
          component={BrochureContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.brochure')} />,
          }}
        />

        <Stack.Screen 
          name="shopHome" 
          component={ShopHome}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.shopHome')} />,
          }}
        />

        <Stack.Screen 
          name="shopMapDetail" 
          component={ShopMapDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.shopMapDetail')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountCoupons" 
          component={CouponsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.coupons')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountActiveCoupons" 
          component={ActiveCouponsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.activeCoupons')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountCouponsAddCouponData" 
          component={AddCouponDataContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addCouponData')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountCouponsAddCouponSelect" 
          component={AddCouponSelectContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addCouponSelect')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountCouponsAddCouponSuccess" 
          component={AddCouponSuccessContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addCouponSuccess')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountDinoBP" 
          component={DinoBPContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.dinoBP')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountMyDinitos" 
          component={MyDinitosContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.myDinitos')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountDinoBPCardAdd" 
          component={DinoBPCardAddContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.dinoBPCardAdd')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountDinoBPCard" 
          component={DinoBPCardContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.dinoBPCard')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountDinoBPCardMovements" 
          component={DinoBPCardMovementsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.dinoBPCardMovements')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountDinoBPCardMovementsDetail" 
          component={DinoBPCardMovementsDetailContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.dinoBPCardMovementsDetail')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountDisableCoupons" 
          component={DisableCouponsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.disableCoupons')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountDeleteAccount" 
          component={DeleteAccountContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.deleteAccount')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountGiftCard" 
          component={GiftCardContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.giftCard')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountGiftCardAdd" 
          component={GiftCardAddContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.giftCardAdd')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountGiftCardDetail" 
          component={GiftCardDetailContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.giftCardDetail')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountGiftCardMovements" 
          component={GiftCardMovementsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.giftCardMovements')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountGiftCards" 
          component={GiftCardsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.giftCards')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWallet" 
          component={WalletCardListContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.wallet')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletAddCardType" 
          component={AddCardTypeContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addCardType')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletAddCardSelect" 
          component={AddCardSelectContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addCardSelect')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletAddCardData" 
          component={AddCardDataContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addCardData')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletAddCardSuccess" 
          component={AddCardSuccessContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.addCardSuccess')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletAssignCardForm" 
          component={AssignCardFormContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.assignCardForm')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletAssignCardList" 
          component={AssignCardListContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.assignCardList')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletCardQrDetail" 
          component={CardQrDetailContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.cardQrDetail')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletItemRestrictions" 
          component={ItemRestrictionsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.itemRestrictions')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountWalletMyCardList" 
          component={MyCardListContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.myCardList')} />,
          }}
        />

        <Stack.Screen 
          name="myAccountSecurity" 
          component={SecurityContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.security')} />,
          }}
        />

        {/* <Stack.Screen 
          name="accessData" 
          component={AccessDataContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.accessData')} />,
            title: strings('title.accessData'),
          }}
        /> */}

        <Stack.Screen 
          name="alert" 
          component={AlertContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.alert')} />,
          }}
        />

        <Stack.Screen 
          name="replacementCriteria" 
          component={ReplacementCriteriaContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.replacementCriteria')} />,
          }}
        />

        <Stack.Screen 
          name="paymentData" 
          component={PaymentDataContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.paymentData')} />,
          }}
        />

        <Stack.Screen 
          name="options" 
          component={MoreInfoContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.options')} />,
          }}
        />

        <Stack.Screen 
          name="notices" 
          component={NotificationsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.notices')} />,
          }}
        />

        <Stack.Screen 
          name="cmsFullScreen" 
          component={CmsContainer}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="onBoarding" 
          component={OnBoardingContainer}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="listGifCar" 
          component={CheckoutListGiftCard}
          options={{
            headerShown: true,
            header: () => <NavBarCloseButton title={strings('title.giftCard')} />,
          }}
        />

        <Stack.Screen 
          name="anniversaryOtherRasca" 
          component={AnniversaryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.anniversary')} />,
          }}
        />

        <Stack.Screen 
          name="disableCoupons" 
          component={DisableCouponsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.disableCoupons')} />,
          }}
        />

        <Stack.Screen 
          name="appliedCoupons" 
          component={AppliedCouponsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.appliedCoupons')} />,
          }}
        />

        <Stack.Screen 
          name="menuHome" 
          component={HomeContainer}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="tabHome" 
          component={HomeContainer}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="tabShop" 
          component={ShopHome}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.shop')} />,
          }}
        />

        <Stack.Screen 
          name="tabsDigitalTicket" 
          component={DigitalTicketContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.digitalTicket')} />,
          }}
        />

        <Stack.Screen 
          name="tabsOrders" 
          component={OrdersContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.orders')} />,
          }}
        />

        <Stack.Screen 
          name="main" 
          component={TabNavigator}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen 
          name="menuCategories" 
          component={CategoriesContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.categories')} />,
          }}
        />

        <Stack.Screen 
          name="productDetail" 
          component={ProductContainer}
          options={{
            headerShown: false,
            header: () => <NavBarTitle title={strings('title.productDetail')} />,
          }}
        />

        <Stack.Screen 
          name="productsLists" 
          component={ProductsListContainer}
          options={{
            headerShown: true,
            header: () => <NavBarMain title={strings('title.productsList')} />,
          }}
        />

        <Stack.Screen 
          name="productsFilters" 
          component={ProductsFiltersContainer}
          options={{
            headerShown: false,
            header: () => <NavBarTitle title={strings('title.productsFilters')} />,
          }}
        />

        <Stack.Screen 
          name="scanRecent" 
          component={ScanRecentContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.scanRecent')} />,
          }}
        />

        <Stack.Screen 
          name="newsDetails" 
          component={NewsDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.newsDetails')} />,
          }}
        />

        <Stack.Screen 
          name="ordersDetail" 
          component={OrderDetailContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.orderDetail')} />,
          }}
        /> 

        <Stack.Screen 
          name="orderTrackingDelivery" 
          component={TrackingDeliveryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.trackingDelivery')} />,
          }}
        />

        <Stack.Screen 
          name="mapsTrackingDelivery" 
          component={MapDeliveryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.mapDelivery')} />,
          }}
        />

        <Stack.Screen 
          name="requestInvoiceForm" 
          component={RequestInvoiceDniContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.requestInvoiceForm')} />,
          }}
        />

        <Stack.Screen 
          name="lightBoxTrackingDelivery" 
          component={TrackingDeliveryContainer}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />

        <Stack.Screen 
          name="user" 
          component={UserContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.user')} />,
          }}
        />

        <Stack.Screen 
          name="notification" 
          component={NotificationContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.notification')} />,
          }}
        />

        <Stack.Screen 
          name="universalLinks" 
          component={UniversalLinksContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle title={strings('title.universalLinks')} />,
          }}
        />

        <Stack.Screen 
          name="appVersion" 
          component={AppVersionContainer}
          options={{
            headerShown: true,
            header: () => {
              return <NavBarTitle title={strings('title.appVersion')} />
            },
          }}
        />

        <Stack.Screen 
          name="customerModalAlerts" 
          component={ModalAlertsContainer}
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
    </SafeAreaView>
  );
}

export default AppNavigator; 