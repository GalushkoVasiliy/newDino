import React from 'react';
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
import HomeContainer from '../modules/home/HomeContainer';
import CartContainer from '../modules/cart/containers/CartContainer';
import CheckoutContainer from '../modules/checkout/container/CheckoutContainer';
import MyAccountContainer from '../modules/myAccount/MyAccountContainer';
import MyAccountUserLogged from '../modules/myAccount/MyAccountUserLoggedContainer';
import DigitalTicketContainer from '../modules/digitalTicket/container/DigitalTicketContainer';
import OrdersContainer from '../modules/myAccount/orders/containers/OrdersContainer';
import ShopContainer from '../modules/shop/container/ShopContainer';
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
import LightBoxTrackingDeliveryContainer from '../modules/trackingDelivery/container/LightBoxTrackingDeliveryContainer';
import CmsContainer from '../modules/cms/CmsContainer';
import NotificationsContainer from '../modules/notifications/NotificationsContainer';
import UserContainer from '../services/user/UserContainer';
import NotificationContainer from '../services/notifications/NotificationContainer';
import UniversalLinksContainer from '../services/universalLinks/UniversalLinksContainer';
import AppVersionContainer from '../modules/myAccount/appVersion/containers/AppVersionContainer';
import WinModal from '../components/WinModal';
import ModalAlertsContainer from '../modules/modalAlerts/ModalAlertsContainer';
import { Image, View } from 'react-native';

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

// Tab Navigator
function TabNavigator() {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: Color.second,
        tabBarInactiveTintColor: Color.primaryText,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Color.white,
          borderTopColor: Color.lightGrey,
          borderTopWidth: 1,
          elevation: 0,
          shadowOpacity: 0,
          shadowRadius: 0,
          shadowOffset: { height: 0, width: 0 },
          paddingTop: 10,
          paddingBottom: 10,
          height: 80,
          paddingHorizontal: 20,
        },
        tabBarItemStyle: {
          paddingVertical: 5,
          paddingHorizontal: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 5,
          textAlign: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 5,
        },
        tabBarIconStyle: {
          marginTop: 5,
          marginBottom: 5,
          paddingHorizontal: 5,
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
        },
      }}
    >
      <Tab.Screen 
        name="Shop" 
        component={ShopHome}
        options={{
          tabBarLabel: strings('title.toBuy'),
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
          tabBarLabel: strings('title.home'),
          tabBarIcon: ({ focused, color, size }) => (
            <View style={{ justifyContent: 'center', alignItems: 'center', paddingHorizontal: 5 }}>
              <Image
                source={localAssets.icDino}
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
            header: () => <NavBarBackAndCloseButton />,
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

        {/* My Account */}
        <Stack.Screen 
          name="MyAccount" 
          component={MyAccountContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
            title: strings('title.myAccount'),
          }}
        />
        <Stack.Screen 
          name="MyAccountUserLogged" 
          component={MyAccountUserLogged}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
            title: strings('title.myAccount'),
          }}
        />

        {/* Categories */}
        <Stack.Screen 
          name="Categories" 
          component={CategoriesContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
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
            header: () => <NavBarTitle />,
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
            header: () => <NavBarTitle />,
          }}
        />

        {/* Scan */}
        <Stack.Screen 
          name="Scan" 
          component={ScanContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="ScanRecent" 
          component={ScanRecentContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Contact */}
        <Stack.Screen 
          name="Contact" 
          component={ContactContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="ContactSuccess" 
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
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="NewsDetails" 
          component={NewsDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Recipes */}
        <Stack.Screen 
          name="Recipes" 
          component={RecipesContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RecipesDetails" 
          component={RecipesDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Rating */}
        <Stack.Screen 
          name="Rating" 
          component={RatingContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RatingResult" 
          component={RatingResultContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RatingShowResult" 
          component={RatingShowResultContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RatingGallery" 
          component={RatingGalleryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RatingHomeService" 
          component={RatingHomeServiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RatingHomeServiceResult" 
          component={RatingResultHomeServiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Fast Pass */}
        <Stack.Screen 
          name="FastPassAffluence" 
          component={FastPassAffluenceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
            title: strings('title.affluence'),
          }}
        />
        <Stack.Screen 
          name="FastPassQR" 
          component={FastPassQrContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
            title: strings('title.fastPass'),
          }}
        />
        <Stack.Screen 
          name="FastPassReservation" 
          component={FastPassReservationContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
            title: strings('title.fastPass'),
          }}
        />
        <Stack.Screen 
          name="FastPassShop" 
          component={FastPassShopContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
            title: strings('title.storeSearch'),
          }}
        />

        {/* Dino Turn */}
        <Stack.Screen 
          name="DinoTurn" 
          component={DinoTurnContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="DinoTurnFullView" 
          component={DinoTurnFullViewContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Digital Ticket */}
        <Stack.Screen 
          name="DigitalTicketDetail" 
          component={DigitalTicketDetailContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Brochure */}
        <Stack.Screen 
          name="Brochure" 
          component={BrochureContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="BrochureDetails" 
          component={BrochureDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Anniversary */}
        <Stack.Screen 
          name="Anniversary" 
          component={AnniversaryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
            title: strings('title.anniversary'),
          }}
        />
        <Stack.Screen 
          name="AnniversaryTerms" 
          component={AnniversaryTermsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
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
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="ShopDetails" 
          component={ShopDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="ShopMap" 
          component={ShopMapContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="ShopMapDetails" 
          component={ShopMapDetailsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="Sponsored" 
          component={SponsoredContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />

        {/* Other screens */}
        <Stack.Screen 
          name="Job" 
          component={JobContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="MoreInfo" 
          component={MoreInfoContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="PostalCode" 
          component={PostalCodeContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="ScheduleReservation" 
          component={ScheduleReservationContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="TrackingDelivery" 
          component={TrackingDeliveryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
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
          name="CodePin" 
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
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RequestInvoice" 
          component={RequestInvoiceContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RequestInvoiceDni" 
          component={RequestInvoiceDniContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="RequestInvoiceResult" 
          component={RequestInvoiceResultContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="LightBoxTrackingDelivery" 
          component={LightBoxTrackingDeliveryContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="Cms" 
          component={CmsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
          }}
        />
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsContainer}
          options={{
            headerShown: true,
            header: () => <NavBarTitle />,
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
          name="AppVersion" 
          component={AppVersionContainer}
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

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator; 