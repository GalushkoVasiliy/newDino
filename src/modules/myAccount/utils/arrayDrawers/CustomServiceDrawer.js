import Routing from '../../../../Routing';
import { localAssets } from '../../../../resources/assets/assets';
import { strings } from '../../../../resources/locales/i18n';
import { PagesCms } from '../../../cms/CmsType';

export const CustomerServiceDrawer = [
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
    image: localAssets.icWarning,
    title: strings('label.deviceIdentifiersNotice'),
    onPress: () =>
      Routing.route(Routing.lightBoxConsentMode, {
        openOptions: true,
        hiddenClose: true,
        callbackSuccess: () => {},
      }),
    secured: false,
  },
  {
    id: 5,
    image: 'bubble',
    title: strings('drawer.contact'),
    onPress: () => Routing.route(Routing.contact),
    secured: false,
  },
];
