import { strings } from '../../../resources/locales/i18n';
import { UserArrayTypes } from './DrawerArrayTypes';

export const imageType = ({ item, assets, isAnAsset = true }) => {
  return typeof item?.image === 'number' || item?.hasUrlImage
    ? item.image
    : assets?.[item?.image];
};
export const isMyDinitos = item =>
  item?.id === UserArrayTypes.MY_DINITOS &&
  item?.title === strings('title.myDinitos');
