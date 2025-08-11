import { Linking } from 'react-native';
import Routing from '../../../../Routing';
import { strings } from '../../../../resources/locales/i18n';
import { PagesCms } from '../../../cms/CmsType';
import { localAssets } from '../../../../resources/assets/assets';

export const CorporateInfoDrawer = [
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
];
