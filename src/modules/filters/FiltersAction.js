import Types from './Types';
import { setProductList } from '../productsList/actions/ProductsListActions';
import {
  getOldPriceIfExistsSpecialPrice,
  getProductPrice,
  getProductPriceSpecial,
  getPromotion,
} from 'modules/product/ProductActions';
import { strings } from '../../resources/locales/i18n';
import { filter, typeFilter } from './Atribute';
import { filterSortArray, returnFilterArrayDefault } from './Filters';

export const deleteDataFilter = () => async (dispatch, getState) => {
  const { is_active } = getState().AppReducer.catalogConfig;
  const { baseCustomDataOrder } = getState().FiltersReducer;

  dispatch({
    type: Types.DELETE_DATA_FILTER,
    payload: is_active ? returnFilterArrayDefault(baseCustomDataOrder) : [],
  });
};

export const setDataOrderByConfig = () => async (dispatch, getState) => {
  const { custom_filters } = getState().AppReducer.catalogConfig;

  if (!custom_filters?.length) {
    return dispatch({
      type: Types.SET_DATA_ORDER_BY_CONFIG,
      payload: [],
    });
  }
  const newCustomFilterArray = filterSortArray
    .map(baseFilter => {
      let newCustomFilter = baseFilter;
      custom_filters?.forEach((customFilter, index) => {
        if (customFilter.title_native === baseFilter.title_native) {
          newCustomFilter = {
            ...baseFilter,
            is_active: true,
            label: customFilter?.title_custom,
            index,
          };
        }
      });

      return newCustomFilter;
    })
    .filter(({ is_active }) => Boolean(is_active))
    .sort((a, b) => a.index - b.index);

  dispatch({
    type: Types.SET_DATA_ORDER_BY_CONFIG,
    payload: newCustomFilterArray,
  });
};

export const deleteDataFilterAndBrand = () => async (dispatch, getState) => {
  const { is_active } = getState().AppReducer.catalogConfig;
  const { baseCustomDataOrder } = getState().FiltersReducer;
  dispatch({
    type: Types.DELETE_DATA_FILTER_AND_BRAND,
    payload: is_active ? returnFilterArrayDefault(baseCustomDataOrder) : [],
  });
};

export const uncheckDataFilter = type => async dispatch => {
  dispatch({
    type: type,
  });
};

export const uncheckAllFilter = data => async (dispatch, getState) => {
  const { is_active } = getState().AppReducer.catalogConfig;
  const { baseCustomDataOrder } = getState().FiltersReducer;

  dispatch({ type: Types.UNCHECK_DATA_BRAND_FILTER });
  dispatch({ type: Types.UNCHECK_DATA_CATEGORIES_FILTER });
  dispatch({ type: Types.UNCHECK_DATA_FILTER_FILTER });
  dispatch({
    type: Types.UNCHECK_DATA_ORDER_FILTER,
    payload: is_active ? returnFilterArrayDefault(baseCustomDataOrder) : [],
  });
  dispatch(setProductList(data));
};

export const getFiltersProductListOrBrand =
  (type, dataProduct, dataGlobalConfig) => async dispatch => {
    const option_values = [];
    let productsIsOffer = false;
    const typeFilterSelect =
      type === Types.SET_DATA_FILTER_FILTER ? 'product_tags' : 'brand';

    const product_tags = dataGlobalConfig.find(data => {
      if (data.code === typeFilterSelect) return data;
    });

    dataProduct.map(product => {
      if (product.attributes.length !== 0) {
        product.attributes.map(attribute => {
          if (attribute.attribute_id === product_tags.id) {
            attribute.option_values.map(data => {
              if (!option_values.includes(data)) {
                option_values.push(data);
              }
            });
          }
        });
      }

      if (!productsIsOffer && typeFilterSelect === 'product_tags') {
        if (
          getOldPriceIfExistsSpecialPrice(
            getProductPrice(product),
            getProductPriceSpecial(product),
          ) ||
          getPromotion(product)
        ) {
          productsIsOffer = true;
        }
      }
    });

    const dataFilters = [];
    product_tags.options.filter(options => {
      if (option_values.indexOf(options.value) !== -1) {
        dataFilters.push({ ...options, enable: false });
      }
    });

    if (productsIsOffer) {
      dataFilters.push({
        value: filter.offer,
        label: strings('product.offer'),
        enable: false,
      });
    }

    dispatch({
      type: type,
      payload: dataFilters,
    });
  };

export const getFiltersCategories = childrenCategories => async dispatch => {
  const dataCategoriesFilter = [];

  childrenCategories.map(dataCategories => {
    let data = {
      category_id: dataCategories.category_id,
      label: dataCategories.name,
      enable: false,
    };
    dataCategoriesFilter.push(data);
  });

  dataCategoriesFilter.sort((a, b) => {
    if (a.label < b.label) return -1;
    if (a.label > b.label) return 1;
    return 0;
  });

  dispatch({
    type: Types.SET_DATA_CATEGORIES_FILTER,
    payload: dataCategoriesFilter,
  });
};

export const getFiltersCategoriesBanner =
  (childrenCategories, bannerIncludeFilters, bannerCategoriesFilters) =>
  async dispatch => {
    if (!bannerIncludeFilters) {
      return dispatch(getFiltersCategories(childrenCategories));
    }

    const dataCategoriesFilter = [];
    let optionValuesCategories = [];

    bannerCategoriesFilters.map(element => {
      if (element.attribute_id === typeFilter.category) {
        optionValuesCategories = element.option_values;
      }
    });

    childrenCategories.map(dataCategories => {
      let data = {
        category_id: dataCategories.category_id,
        label: dataCategories.name,
        enable: optionValuesCategories.includes(dataCategories.category_id),
      };
      dataCategoriesFilter.push(data);
    });

    dispatch({
      type: Types.SET_DATA_CATEGORIES_FILTER,
      payload: dataCategoriesFilter,
    });
  };

export const getFiltersFilterBanner =
  (FilterCategories, bannerCategoriesFilters) => async dispatch => {
    const dataFilterFilter = [];
    let optionValuesFilter = [];
    let bannerHasOffer = false;

    bannerCategoriesFilters.find(element => {
      if (element.attribute_id === typeFilter.productTags) {
        optionValuesFilter = element.option_values;
      }

      if (element.attribute_id === typeFilter.specialPrice) {
        bannerHasOffer = true;
      }
    });

    if (bannerCategoriesFilters.length === 0) {
      return;
    }

    FilterCategories.map(item => {
      let data = {
        value: item.value,
        label: item.label,
        position: item.position,
        enable:
          item.value === filter.offer
            ? bannerHasOffer
            : optionValuesFilter.includes(item.value),
      };
      dataFilterFilter.push(data);
    });

    dispatch({
      type: Types.SET_DATA_FILTER_FILTER,
      payload: dataFilterFilter,
    });
  };

export const getBrandFilterBanner =
  (FilterCategories, bannerCategoriesFilters) => async dispatch => {
    const dataBrandFilter = [];
    let optionValuesFilter = [];

    bannerCategoriesFilters.find(element => {
      if (element.attribute_id === 'brand') {
        optionValuesFilter = element.option_values;
      }
    });

    if (bannerCategoriesFilters.length === 0) {
      return;
    }

    FilterCategories.map(item => {
      let data = {
        value: item.value,
        label: item.label,
        position: item.position,
        enable: optionValuesFilter.includes(item.value),
      };
      dataBrandFilter.push(data);
    });

    dispatch({
      type: Types.SET_DATA_BRAND_FILTER,
      payload: dataBrandFilter,
    });
  };

export const updateValueOption = (type, item, index) => async dispatch => {
  dispatch({
    type: type,
    payload: { item, index },
  });
};
