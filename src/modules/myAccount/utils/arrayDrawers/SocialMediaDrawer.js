import { Linking } from 'react-native';
import { strings } from '../../../../resources/locales/i18n';

export const SocialMediaDrawer = [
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
];
