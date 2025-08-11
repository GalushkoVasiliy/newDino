import Routing from '../../../../Routing';
import { localAssets } from '../../../../resources/assets/assets';
import { strings } from '../../../../resources/locales/i18n';
import { PagesCms } from '../../../cms/CmsType';

export const OnlinePurchaseInfoDrawer = [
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
];
