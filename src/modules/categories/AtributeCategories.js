import { strings } from '../../resources/locales/i18n';
import Routing from '../../Routing';
import { PagesCms } from '../cms/CmsType';
import { Linking } from 'react-native';
import Color from '../../resources/values/Color';
import { localAssets } from '../../resources/assets/assets';

export const ArrayDrawer = Object.freeze({
  userArray: [
    {
      id: 0,
      image: 'settings',
      title: strings('title.accessData'),
      description: strings('myAccount.accessDataDesc'),
      onPress: () => Routing.route(Routing.accessData),
      secured: true,
    },
    {
      id: 13,
      image: localAssets.icMyDinitos,
      title: strings('title.myDinitos'),
      description: strings('myAccount.myAnniversaryScratches'),
      onPress: (myDinitosTitle = '') => {
        Routing.route(Routing.myAccountMyDinitos, {
          title: myDinitosTitle,
        });
      },
      hasUrlImage: true,
      secured: false,
    },
    {
      id: 12,
      image: localAssets.icScratchAnniversary,
      title: strings('scratchesList.title'),
      description: strings('myAccount.myAnniversaryScratches'),
      onPress: (anniversaryTitle = '') => {
        Routing.route(Routing.anniversaryContainer, {
          title: anniversaryTitle,
        });
      },
      secured: false,
    },
    {
      id: 7,
      image: localAssets.icCoupon,
      title: strings('title.myCoupons'),
      description: strings('myAccount.dinoBPPlanDesc'),
      onPress: showOnboarding => {
        if (showOnboarding) {
          return Routing.route(Routing.onBoardingCoupons);
        }
        Routing.route(Routing.myAccountCoupons);
      },
      secured: true,
    },
    {
      id: 8,
      image: localAssets.icBell,
      title: strings('title.myAlerts'),
      description: strings('title.myAlerts'),
      onPress: () => {
        Routing.route(Routing.alert);
      },
      secured: true,
    },
    {
      id: 1,
      image: 'location-pin',
      title: strings('title.myAddresses'),
      description: strings('myAccount.myAddressesDesc'),
      onPress: () => Routing.route(Routing.addresses),
      secured: true,
    },
    {
      id: 2,
      image: 'basket-loaded',
      title: strings('title.myShopping'),
      description: strings('myAccount.myOrdersDesc'),
      onPress: () => Routing.route(Routing.digitalTicket),
      secured: true,
    },
    {
      id: 3,
      image: 'credit-card',
      title: strings('title.myPaymentData'),
      description: strings('myAccount.myPaymentDataDesc'),
      onPress: () => Routing.route(Routing.paymentData),
      secured: true,
    },
    {
      id: 5,
      image: 'wallet',
      title: strings('title.myCardsHiperDino'),
      description: strings('myAccount.dinoBPPlanDesc'),
      onPress: () => Routing.route(Routing.myAccountWallet),
      secured: true,
    },
    {
      id: 4,
      image: 'note',
      title: strings('title.notifications'),
      description: strings('myAccount.notificationsDesc'),
      onPress: () => Routing.route(Routing.notifications),
      secured: true,
    },
    {
      id: 6,
      image: localAssets.icCards,
      title: strings('title.dinoBPPlan'),
      description: strings('myAccount.dinoBPPlanDesc'),
      onPress: () => Routing.route(Routing.myAccountDinoBP),
      secured: true,
    },
    {
      id: 11,
      image: localAssets.icSecurity,
      title: strings('title.security'),
      description: '',
      onPress: () => Routing.route(Routing.myAccountSecurity),
      secured: true,
    },
    // {
    //   id: 10,
    //   image: localAssets.icRemoveCustomer,
    //   title: strings('title.deleteAccount'),
    //   description: strings('myAccount.dinoBPPlanDesc'),
    //   onPress: () => Routing.route(Routing.myAccountDeleteAccount),
    //   secured: true,
    // },
    /*{
      "id": 5,
      "image": "present",
      "title": strings('title.giftCard'),
      "description": '',
      "onPress": () => Routing.route(Routing.myAccountGiftCard)
    }*/
  ],
  onlinePurchaseInformationArray: [
    /*{
      "id": 1,
      "image": "basket-loaded",
      "title": strings('title.myOrders'),
      "description": strings('myAccount.myOrdersDesc'),
      "onPress": () => Routing.route(Routing.orders)
    },*/
    {
      id: 2,
      image: 'book-open',
      title: strings('title.myLists'),
      description: strings('myAccount.myListsDesc', {
        appName: strings('global.appName'),
      }),
      onPress: () => Routing.route(Routing.listsGroup),
      secured: true,
    },
    {
      id: 3,
      image: 'refresh',
      title: strings('title.replacementCriteria'),
      description: strings('myAccount.replacementCriteriaDesc'),
      onPress: () => Routing.route(Routing.replacementCriteria),
      secured: true,
    },
    {
      id: 4,
      image: 'cup',
      title: strings('drawer.recipes'),
      onPress: () => Routing.route(Routing.recipes),
      secured: false,
    },
    {
      id: 7,
      image: 'wallet',
      title: strings('drawer.payment'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.PAYMENT,
      secured: false,
    },

    {
      id: 9,
      image: 'reload',
      title: strings('drawer.returns'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.RETURNS,
      secured: false,
    },
    {
      id: 10,
      image: localAssets.icShoppingCart,
      title: strings('label.purchaseConditions'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.PURCHARSECONDITIONS,
      secured: false,
    },
    {
      id: 8,
      image: localAssets.icCar,
      title: strings('drawer.deliveryConditions'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.DELIVERYCONDITIONS,
      secured: false,
    },
  ],
  corporateInformationArray: [
    /*{
      "id": 0,
      "image": 'wallet',
      "title": strings('title.dinoBPPlan'),
      "description": strings('myAccount.dinoBPPlanDesc'),
      "onPress": () => Routing.route(Routing.myAccountDinoBP),
      "secured": true
    },*/
    {
      id: 1,
      image: localAssets.icNews,
      title: strings('drawer.news'),
      onPress: () => Routing.route(Routing.news),
      secured: false,
    },
    // {
    //   "id": 2,
    //   "image": "home",
    //   "title": strings('title.ourShops'),
    //   "onPress": () => Routing.route(Routing.shop),
    //   "secured": false
    // },
    {
      id: 3,
      image: 'briefcase',
      title: strings('drawer.employ'),
      onPress: () => Routing.route(Routing.job),
      secured: false,
    },
    {
      id: 5,
      image: 'credit-card',
      title: strings('drawer.hdCard', { appName: strings('global.appName') }),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.HIPERDINOCARD,
      secured: false,
    },
    {
      id: 6,
      image: 'share',
      title: strings('title.foundationDinosol'),
      onPress: () => {
        Linking.openURL('https://fundaciondinosol.org/');
      },
      secured: false,
    },

    /*{
      "id": 11,
      "image": localAssets.icBrochure,
      "title": strings('drawer.brochure'),
      "onPress": () => Routing.route(Routing.brochure),
      "secured": false
    },*/
  ],
  customerServiceArray: [
    {
      id: 0,
      image: localAssets.icPrivacy,
      title: strings('drawer.privacyPolicy'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.PRIVACYPOLICY,
      secured: false,
    },
    {
      id: 1,
      image: localAssets.icCookies,
      title: strings('drawer.cookiesPolicy'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.COOKIESPOLICY,
      secured: false,
    },
    {
      id: 2,
      image: localAssets.icOrder,
      title: strings('drawer.legalWarning'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.LEGALWARNING,
      secured: false,
    },
    {
      id: 3,
      image: localAssets.icPadlock,
      title: strings('drawer.secureConnection'),
      onPress: () => Routing.route(Routing.cms),
      pageCms: PagesCms.SECURECONNECTION,
      secured: false,
    },
    {
      id: 4,
      image: 'bubble',
      title: strings('drawer.contact'),
      onPress: () => Routing.route(Routing.contact),
      secured: false,
    },
  ],
  socialMedia: [
    {
      id: 0,
      image: 'social-twitter',
      title: strings('drawer.twitter'),
      onPress: () => Linking.openURL('https://twitter.com/HiperDino_'),
      secured: false,
    },
    {
      id: 1,
      image: 'social-facebook',
      title: strings('drawer.facebook'),
      onPress: () =>
        Linking.canOpenURL('fb://page/132032696844286').then(supported => {
          if (supported) {
            return Linking.openURL('fb://page/132032696844286');
          } else {
            return Linking.openURL(
              'https://www.facebook.com/HiperdinoSupermercados.es',
            );
          }
        }),
      secured: false,
    },
    {
      id: 2,
      image: 'social-instagram',
      title: strings('drawer.instagram'),
      onPress: () => Linking.openURL('https://www.instagram.com/hiperdino_'),
      secured: false,
    },
    {
      id: 3,
      image: 'social-pinterest',
      title: strings('drawer.pinterest'),
      onPress: () => Linking.openURL('https://www.pinterest.es/hiperdinosuper'),
      secured: false,
    },
    {
      id: 4,
      image: 'social-youtube',
      title: strings('drawer.youtube'),
      onPress: () =>
        Linking.openURL('https://www.youtube.com/user/Hiperdinomercado'),
      secured: false,
    },
  ],
});

export const OptionsDrawer = Object.freeze({
  categories: '0',
  myAccount: '1',
  corporateInformation: '2',
  onlinePurchaseInformation: '3',
  customerService: '4',
  socialMedia: '5',
  userInformation: '6',
  ourStores: '7',
  appVersion: '8',
});

export const optionalConfigObject = {
  title: strings('touchID.authenticationRequired'), // Android
  imageColor: Color.primary, // Android
  imageErrorColor: Color.redError, // Android
  sensorDescription: strings('touchID.touchSensor'), // Android
  sensorErrorDescription: strings('touchID.touchSensorError'), // Android
  cancelText: strings('button.cancel'), // Android
  fallbackLabel: '', // IOS
  passcodeFallback: true, // IOS
};
