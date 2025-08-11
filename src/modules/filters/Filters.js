import { strings } from '../../resources/locales/i18n';

export const FilterSortEnum = {
  NAME_ASC: 'name_asc',
  NAME_DESC: 'name_desc',
  PRICE_ASC: 'price_asc',
  PRICE_DESC: 'price_desc',
  DINITOS_ASC: 'dinitos_asc',
  DINITOS_DESC: 'dinitos_desc',
  DEFAULT: 'position',
};

export const filterSortArray = [
  {
    value: '0',
    label: strings('filteringOptions.order.default'),
    position: '1',
    enable: true,
    title_native: FilterSortEnum.DEFAULT,
    is_active: false,
  },
  {
    value: '1',
    label: strings('filteringOptions.order.SortByAscendingName'),
    position: '1',
    enable: false,
    title_native: FilterSortEnum.NAME_ASC,
    is_active: false,
  },
  {
    value: '2',
    label: strings('filteringOptions.order.SortByFallingName'),
    position: '1',
    enable: false,
    title_native: FilterSortEnum.NAME_DESC,
    is_active: false,
  },
  {
    value: '3',
    label: strings('filteringOptions.order.priceFromLowestToHighest'),
    position: '1',
    enable: false,
    title_native: FilterSortEnum.PRICE_ASC,
    is_active: false,
  },
  {
    value: '4',
    label: strings('filteringOptions.order.priceFromHighestTolowest'),
    position: '1',
    enable: false,
    title_native: FilterSortEnum.PRICE_DESC,
    is_active: false,
  },
  {
    value: '5',
    label: strings('filteringOptions.order.dinitoByFallin'),
    position: '1',
    enable: false,
    title_native: FilterSortEnum.DINITOS_ASC,
    is_active: false,
  },
  {
    value: '6',
    label: strings('filteringOptions.order.dinitoByAscendin'),
    position: '1',
    enable: false,
    title_native: FilterSortEnum.DINITOS_DESC,
    is_active: false,
  },
];

export const returnFilterArrayDefault = (filterArray = []) => {
  return filterArray?.map(filter => ({
    ...filter,
    enable: filter?.value === '0',
  }));
};
