import { strings } from '../../../resources/locales/i18n';
import { UserArrayTypes } from './DrawerArrayTypes';

export const imageType = ({ item, assets, isAnAsset = true }) => {
  // If item has a number image or URL image, return it directly
  if (typeof item?.image === 'number' || item?.hasUrlImage) {
    return item.image;
  }
  
  // If assets are not loaded yet, return null
  if (!assets || !item?.image) {
    console.warn('Assets not loaded or item image missing:', { itemImage: item?.image, assetsKeys: assets ? Object.keys(assets) : 'undefined' });
    return null;
  }
  
  // Try to get icon from assets
  const icon = assets[item.image];
  if (!icon) {
    console.warn('Icon not found in assets:', { itemImage: item.image, availableAssets: Object.keys(assets) });
    return null; // Return null so ItemMyHome can show placeholder
  }
  
  return icon;
};
export const isMyDinitos = item =>
  item?.id === UserArrayTypes.MY_DINITOS &&
  item?.title === strings('title.myDinitos');
