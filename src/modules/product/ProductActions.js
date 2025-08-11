import Types from './Types';

// Managers
import {
  ItemType,
  MeasureUnit,
  WeightUnit,
} from 'modules/product/managers/AttributeTypes';
import ProductManager from 'modules/product/managers/ProductManager';
import CartManager from 'modules/cart/managers/CartManager';

// Services
import { getProduct } from 'services/api/API';
import {
  getProductInCart,
  getProductChildrenOnCart,
} from '../filters/ManagerFilter';
import Utils from '../../utils/Utils';
import { strings } from '../../resources/locales/i18n';

const { parseIntBase10 } = Utils;

export const apiGetProduct = (props, id) => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getProduct(
      props,
      id,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetProduct - Error: ', response);
        }
        dispatch({ type: Types.PRODUCT_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetProduct - Success: ', response);
        }
        dispatch(setCustomOptionInit(response));
        dispatch({
          type: Types.PRODUCT_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const clearDataProduct = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_PRODUCT });
};

export const getAtributes = data => {
  return ProductManager.getAtributes(data);
};

export const getDinitos = data => {
  return ProductManager.getDinitos(data);
};

export const getHasDinitos = data => {
  return ProductManager.getHasDinitos(data);
};

export const getProductCartQty = data => {
  return ProductManager.getCartQty(data);
};

export const getProductCustomOptionsFromItemCart = data => {
  return ProductManager.getCustomOptionsFromItemCart(data);
};

export const getProductCustomOptionsByMeasureUnit = (data, measureUnit) => {
  return ProductManager.getCustomOptionsByMeasureUnit(data, measureUnit);
};

export const getProductCustomOptionsValue = (data, isIntoGrouped) => {
  return ProductManager.getCustomOptionsValues(data, isIntoGrouped);
};

export const getProductCustomOptionsValuesSorted = (label, data) => {
  const newArray = [{ value: '', label: label ? label : '' }];
  data.map(item => {
    newArray.push({
      value: item.option_value,
      label: item.option_label,
    });
  });

  return ProductManager.getOptionsSorted(newArray);
};

export const getProductCustomOptionsValuesOneRow = label => {
  return [{ value: '', label: label ? label : '' }];
};

export const getProductGroupedOptions = data => {
  return ProductManager.getGroupedOptions(data);
};

export const getProductHasOptions = data => {
  return ProductManager.getHasOptions(data);
};

export const getProductId = data => {
  return ProductManager.getProductId(data);
};

export const getProductImages = data => {
  return ProductManager.getImages(data);
};

export const getProductItemType = data => {
  return ProductManager.getItemType(data);
};

export const getProductNumericPrice = data => {
  return ProductManager.getNumericPrice(data);
};

export const getProductMainImage = data => {
  return ProductManager.getMainImage(data);
};

export const getProductMeasureUnit = data => {
  return ProductManager.getMeasureUnit(data);
};

export const getProductName = data => {
  return ProductManager.getName(data);
};

export const getProductPrice = data => {
  return ProductManager.getPrice(data);
};

export const getProductPriceSpecial = data => {
  return ProductManager.getSpecialPrice(data);
};

export const getProductPum = data => {
  return ProductManager.getPum(data);
};

export const getProductShowUnit = data => {
  return ProductManager.getShowUnit(data);
};

export const getProductText = data => {
  return ProductManager.getProductText(data);
};

export const getShowUnitOldPrice = (oldPrice, specialPrice, showUnit) => {
  return ProductManager.getShowUnitOldPrice(oldPrice, specialPrice, showUnit);
};

export const getSku = item => {
  return ProductManager.getSku(item);
};

export const getPromotion = data => {
  return ProductManager.getPromotion(data);
};

export const getPromotionDescription = data => {
  return ProductManager.getPromotionDescription(data);
};

export const getOldPriceIfExistsSpecialPrice = (oldPrice, specialPrice) => {
  return ProductManager.getOldPriceIfExistsSpecialPrice(oldPrice, specialPrice);
};

export const loadProductInfo = props => async dispatch => {
  const { data, product_id } = props;

  // Load product info from server when we have product_id passed by props or
  if (product_id) {
    dispatch(apiGetProduct(props, product_id));
    return;
  }

  const hasOptions = getProductHasOptions(data);
  const productId = getProductId(data);

  // Load product info from server when data is null or when the product has "hasOptions = true".
  // const itemType = getProductItemType(data);
  if (product_id || !data || (hasOptions && hasOptions === true)) {
    //} || itemType === ItemType.CART) {
    dispatch(apiGetProduct(props, productId));
  }
};

export const quantityDecrease =
  (quantity, quantityDefault, unit, isQuantityKgs) => async dispatch => {
    let prop;
    if (unit === WeightUnit.KG) {
      prop = 'quantityKgs';
    }
    if (unit === WeightUnit.GRS) {
      prop = 'quantityGrs';
    }
    if (unit === WeightUnit.UN) {
      prop = 'quantityUn';
    }

    const value = ProductManager.quantityDecrease(
      quantity,
      quantityDefault,
      unit,
      isQuantityKgs,
    );
    dispatch(setProductState({ prop, value }));
  };

export const quantityIncrease = (quantity, unit) => async dispatch => {
  let prop;
  if (unit === WeightUnit.KG) {
    prop = 'quantityKgs';
  }
  if (unit === WeightUnit.GRS) {
    prop = 'quantityGrs';
  }
  if (unit === WeightUnit.UN) {
    prop = 'quantityUn';
  }

  const value = ProductManager.quantityIncrease(quantity, unit);
  dispatch(setProductState({ prop, value }));
};

export const quantityUpdate =
  (quantity, quantityUnDefault, unit) => async dispatch => {
    let prop;
    if (unit === WeightUnit.KG) {
      prop = 'quantityKgs';
    }
    if (unit === WeightUnit.GRS) {
      prop = 'quantityGrs';
    }
    if (unit === WeightUnit.UN) {
      prop = 'quantityUn';
    }

    const value = ProductManager.quantity(quantity, quantityUnDefault, unit);
    dispatch(setProductState({ prop, value }));
  };

export const setCustomOptionInit = data => async dispatch => {
  const measureUnit = ProductManager.getMeasureUnit(data);
  const groupedOptions = ProductManager.getGroupedOptions(data);
  let customOptions = ProductManager.getCustomOptions(data); // custom_options into parent product

  // custom_options into grouped_options
  if (
    measureUnit === MeasureUnit.KG &&
    groupedOptions &&
    groupedOptions.length > 0
  ) {
    customOptions = groupedOptions;
  }

  dispatch({
    type: Types.SET_CUSTOM_OPTION_INIT,
    payload: customOptions,
  });
};

export const setCustomOptionValue =
  (index, value) => async (dispatch, getState) => {
    dispatch({
      type: Types.SET_CUSTOM_OPTION_VALUE,
      payload: { index, value },
    });
  };

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_PRODUCT,
    payload: value,
  });
};

export const setProductInfo = data => async (dispatch, getState) => {
  const loggedToken = getState()?.UserReducer?.accessToken;
  const cartItems = getState()?.CartReducer?.cart?.items;
  if (loggedToken && cartItems) {
    const productsInCart = getProductChildrenOnCart(data, cartItems);
    const customOptionsInCart =
      ProductManager.valuesOptionsFromProductsInCart(productsInCart);
    dispatch(
      setProductsInCart({
        productsInCart,
        customOptionsInCart,
      }),
    );
  }
  dispatch(setCustomOptionInit(data));
  dispatch({
    type: Types.PRODUCT_SUCCESS,
    payload: data,
  });
};

export const setProductDetailsState = ({ prop, value }) => ({
  type: Types.SET_PRODUCT_DETAILS_STATE,
  payload: { prop, value },
});

export const setProductState = ({ prop, value }) => ({
  type: Types.SET_PRODUCT_STATE,
  payload: { prop, value },
});

export const setProductsInCart =
  (payload = { customOptionsInCart: [], productsInCart: [] }) =>
  async dispatch => {
    dispatch({
      type: Types.SET_PRODUCTS_IN_CART,
      payload,
    });
  };

export const setQuantityDefault =
  ({
    itemData,
    fromCartWithOptions = false,
    productFromCartWithOptions = null,
    quantityFromCart = false,
  }) =>
  async (dispatch, getState) => {
    const { measure_unit, min_order_qty, qty } = itemData;
    const cart = CartManager.getCartItems(getState().CartReducer.cart);

    let qtyUnDef = 1;
    let qtyKgsDef = 0;
    let qtyGrsDef = 150;
    let qtyUn = qtyUnDef;
    let qtyKgs = qtyKgsDef;
    let qtyGrs = qtyGrsDef;

    const productInCart = quantityFromCart
      ? itemData
      : fromCartWithOptions
      ? productFromCartWithOptions
      : getProductInCart(itemData, cart);

    dispatch(
      setButtonActionText(
        strings(productInCart ? 'button.modify' : 'button.add'),
      ),
    );

    if (measure_unit === MeasureUnit.UN) {
      const { units, defUnits } = ProductManager.setUnitsForProduct({
        productInCart,
        qty,
        min_order_qty,
      });
      qtyUn = units;
      qtyUnDef = defUnits;
    }

    if (measure_unit === MeasureUnit.KG) {
      const { kg, grs, defKg, defGrs } = ProductManager.setKgAndGrsForProduct({
        qty,
        min_order_qty,
        productInCart,
      });
      qtyKgs = kg;
      qtyGrs = grs;
      qtyKgsDef = defKg;
      qtyGrsDef = defGrs;
    }

    dispatch({
      type: Types.SET_QUANTITY_DEFAULT_STATE,
      payload: {
        quantityUn: qtyUn,
        quantityKgs: parseIntBase10(qtyKgs),
        quantityGrs: parseIntBase10(Math.round(qtyGrs)),
        quantityUnDefault:
          qtyUnDef === qtyUn ? parseIntBase10(qtyUn) : parseIntBase10(qtyUnDef),
        quantityKgsDefault:
          qtyKgsDef === qtyKgs
            ? parseIntBase10(qtyKgs)
            : parseIntBase10(qtyKgsDef),
        quantityGrsDefault:
          qtyGrsDef === qtyGrs
            ? parseIntBase10(Math.round(qtyGrs))
            : parseIntBase10(Math.round(qtyGrsDef)),
      },
    });
  };

export const setQuantityFromCustomOptionsState = props => async dispatch => {
  const { checkBoxUnits, checkBoxWeight, dataCustomOptions } = props;
  let newData;

  if (checkBoxUnits && checkBoxUnits === true) {
    newData = ProductManager.getCustomOptionsByMeasureUnit(
      dataCustomOptions,
      MeasureUnit.UN,
    );
  }

  if (checkBoxWeight && checkBoxWeight === true) {
    newData = ProductManager.getCustomOptionsByMeasureUnit(
      dataCustomOptions,
      MeasureUnit.KG,
    );
  }

  dispatch(setQuantityDefault({ itemData: newData }));
};

export const setButtonActionText = text => async dispatch => {
  dispatch({
    type: Types.SET_BUTTON_ACTION_TEXT,
    payload: text,
  });
};
