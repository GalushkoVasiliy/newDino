import Routing from '../../../../Routing';
import { localAssets } from '../../../../resources/assets/assets';
import { strings } from '../../../../resources/locales/i18n';

export const UserDrawer = [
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
    secured: true,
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
];
