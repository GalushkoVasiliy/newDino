import {strings} from '../../../../resources/locales/i18n';

export const LoadingType = Object.freeze({
  ADD: 'add',
  LIST: 'list',
  REMOVE: 'remove'
});

export const ListType = Object.freeze({
  LISTS_CART: 'lists_cart',
  LISTS_HD: 'lists_hd',
  LISTS_RECIPES: 'lists_recipes',
  LISTS_USER: 'lists_user'
});

export const dataDayArray = [
  {
    value: '1',
    label: strings("days.monday"),
  },
  {
    value: '2',
    label: strings("days.tuesday"),
  },
  {
    value: '3',
    label: strings("days.wednesday"),
  },
  {
    value: '4',
    label: strings("days.thursday"),
  },
  {
    value: '5',
    label: strings("days.friday"),
  },
  {
    value: '6',
    label: strings("days.saturday"),
  },
  {
    value: '7',
    label: strings("days.sunday"),
  }
];