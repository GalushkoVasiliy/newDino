import { UserArrayTypes } from './DrawerArrayTypes';

export const CustomTitleById = ({
  item,
  anniversaryTitle = '',
  myDinitosTitle = '',
}) => {
  switch (item.id) {
    case UserArrayTypes.ANNIVERSARY:
      return anniversaryTitle || item.title;

    case UserArrayTypes.MY_DINITOS:
      return myDinitosTitle || item.title;
    default:
      return item.title;
  }
};
