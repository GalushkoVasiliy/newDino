import Types from '../Types';
// Actions
import { addToCart } from 'modules/cart/CartActions';
import {
  clearDataProduct,
  getProductHasOptions,
  getProductId,
  getProductMeasureUnit,
  setProductInfo,
  setProductState,
  setQuantityDefault,
} from 'modules/product/ProductActions';
// Managers
import {
  FilterWhitBrandOrFilter,
  FilterWhitCategories,
  orderFilter,
} from '../../filters/ManagerFilter';
import { MeasureUnit } from '../../product/managers/AttributeTypes';
// Resources
import Routing from 'Routing';
// Services
import { getCategoriesId } from 'services/api/API';

export const apiGetCategoriesId = (props, id) => async dispatch => {
  dispatch(setLoadingState(true));
  console.log('apiGetCategoriesId - id: huy', id);
  await dispatch(
    getCategoriesId(
      props,
      id,
      (tag, response) => {
        if (__DEV__) console.log('apiGetCategoriesId - Error: ', response);
        dispatch({ type: Types.GET_PRODUCT_LIST_FAILED });
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetCategoriesId - Success: ', response);
        dispatch({
          type: Types.GET_PRODUCT_LIST_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const addToCartFromList = data => async dispatch => {
  const productId = getProductId(data);
  const hasOptions = getProductHasOptions(data);
  const measureUnit = getProductMeasureUnit(data);

  if (measureUnit === MeasureUnit.UN && hasOptions === false) {
    dispatch(clearDataProduct());
    dispatch(setProductState({ prop: 'data', value: data }));
    dispatch(setQuantityDefault({ itemData: data }));
    dispatch(addToCart(productId, true));
    return;
  }

  dispatch(clearDataProduct());
  dispatch(setProductInfo(data));
  Routing.route(Routing.productDetail);
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_PRODUCT_LIST,
    payload: value,
  });
};

export const deleteDataState = () => async dispatch => {
  dispatch({
    type: Types.DELETE_DATA_PRODUCT_LIST,
  });
};

export const setLoadingItemListState = (productId, value) => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_ITEM_LIST,
    payload: { productId, value },
  });
};

export const updateProductList =
  (
    dataParent,
    attributesGlobalConfig,
    dataBrand,
    dataCategories,
    dataFilter,
    dataOrder,
    hasCustomFilters,
  ) =>
  async dispatch => {
    const typeFilterBrand = 'brand';
    const typeProductFilter = 'product_tags';

    let dataFilteredBrand = FilterWhitBrandOrFilter(
      dataParent,
      attributesGlobalConfig,
      dataBrand,
      typeFilterBrand,
    );

    let dataFilteredFilter = FilterWhitBrandOrFilter(
      dataFilteredBrand,
      attributesGlobalConfig,
      dataFilter,
      typeProductFilter,
    );

    let dataFilteredCategories = FilterWhitCategories(
      dataFilteredFilter,
      dataCategories,
    );

    let dataFilterOrder = orderFilter(
      dataFilteredCategories.slice(),
      dataOrder,
      hasCustomFilters,
    );

    dispatch({
      type: Types.SET_DATA_PRODUCT_LIST,
      payload: dataFilterOrder,
    });
  };

export const setProductList = data => async dispatch => {
  dispatch({
    type: Types.SET_DATA_PRODUCT_LIST,
    payload: data,
  });
};

export const setProductListState = ({ prop, value }) => ({
  type: Types.SET_PRODUCT_LIST_STATE,
  payload: { prop, value },
});
