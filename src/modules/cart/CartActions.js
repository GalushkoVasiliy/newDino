import Types from './Types';

// Actions
import {
  getProductItemType,
  setProductState,
} from 'modules/product/ProductActions';
import { setLoadingItemListState } from 'modules/productsList/actions/ProductsListActions';

// Managers
import { ItemType, MeasureUnit } from 'modules/product/managers/AttributeTypes';
import CartManager from 'modules/cart/managers/CartManager';
import DialogManager from 'utils/managers/DialogManager';
import ProductManager from 'modules/product/managers/ProductManager';

// Resources
import { strings } from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import {
  getCart,
  getCartConditions,
  postCartProducts,
  postCartProductsRemove,
  postCartProductsRemoveAll,
  putCartProducts,
} from 'services/api/API';
import Tags from 'services/api/Tags';

import { getProductInCart } from '../filters/ManagerFilter';
import { hideLoader, showLoader } from '../globalLoader/redux';

const TIMEOUT_QUANTITY = 1000; // 1 seconds
let timeoutQuantity = null;

export const apiGetCart = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getCart(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCart - Error: ', response);
        }
        dispatch({ type: Types.GET_CART_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCart - Success: ', response);
        }

        if (
          Routing.currentScene() === Routing.checkout &&
          response.items.length === 0
        ) {
          Routing.route(Routing.drawer, { type: 'reset' });
          setTimeout(() => {
            DialogManager.singleAlert(strings('cart.emptyCart'));
          }, 2000);
        }

        dispatch({
          type: Types.GET_CART_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiGetCartConditions = callbackOnSuccess => async dispatch => {
  dispatch(setLoadingConditions(true));
  await dispatch(
    getCartConditions(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCartConditions - Error: ', response);
        }

        if (response?.code && response?.code === '-1' && response?.message) {
          DialogManager.singleAlert(response.message);
          return;
        }
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCartConditions - Success: ', response);
        }

        callbackOnSuccess && callbackOnSuccess();
      },
    ),
  );
  dispatch(setLoadingConditions(false));
};

export const apiPostCartProducts =
  (props, productId, products, data, reCalculateCart = false) =>
  async dispatch => {
    productId
      ? dispatch(setLoadingItemListState(productId, true))
      : dispatch(setLoadingState(true));

    await dispatch(
      postCartProducts(
        props,
        products,
        reCalculateCart,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartProducts - Error: ', response);
          }
          dispatch({ type: Types.POST_CART_PRODUCTS_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartProducts - Success: ', response);
          }
          dispatch({
            type: Types.POST_CART_PRODUCTS_SUCCESS,
            payload: response,
          });
          dispatch(responseSuccess(tag, response, false, data));
        },
      ),
    );
    productId
      ? dispatch(setLoadingItemListState(productId, false))
      : dispatch(setLoadingState(false));
  };

export const apiPostCartProductsFromRecipe =
  (props, products, reCalculateCart = true) =>
  async dispatch => {
    dispatch(setLoadingState(true));
    await dispatch(
      postCartProducts(
        props,
        products,
        reCalculateCart,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartProducts - Error: ', response);
          }
          dispatch({ type: Types.POST_CART_PRODUCTS_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartProducts - Success: ', response);
          }
          dispatch({
            type: Types.POST_CART_PRODUCTS_SUCCESS,
            payload: response,
          });
          dispatch(responseSuccess(tag, response, true));
        },
      ),
    );
    dispatch(setLoadingState(false));
  };

export const apiPostCartProductsRemove =
  (props, products) => async dispatch => {
    dispatch(setLoadingState(true));
    await dispatch(
      postCartProductsRemove(
        props,
        products,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartProductsRemove - Error: ', response);
          }
          dispatch({ type: Types.POST_CART_PRODUCTS_REMOVE_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCartProductsRemove - Success: ', response);
          }
          dispatch({
            type: Types.POST_CART_PRODUCTS_REMOVE_SUCCESS,
            payload: response,
          });
          dispatch(responseSuccess(tag, response));
        },
      ),
    );
    dispatch(setLoadingState(false));
  };

export const apiPostCartProductsRemoveAll = () => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    postCartProductsRemoveAll(
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCartProductsRemoveAll - Error: ', response);
        }
        dispatch({ type: Types.POST_CART_PRODUCTS_REMOVE_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCartProductsRemoveAll - Success: ', response);
        }
        dispatch({
          type: Types.POST_CART_PRODUCTS_REMOVE_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiPutCartProducts =
  (props, productId, products, reCalculateCart) => async dispatch => {
    productId
      ? dispatch(setLoadingItemState(productId, true))
      : dispatch(setLoadingState(true));

    await dispatch(
      putCartProducts(
        props,
        products,
        reCalculateCart,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPutCartProducts - Error: ', response);
          }
          dispatch({ type: Types.PUT_CART_PRODUCTS_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPutCartProducts - Success: ', response);
          }
          dispatch({
            type: Types.PUT_CART_PRODUCTS_SUCCESS,
            payload: response,
          });
          dispatch(responseSuccess(tag, response));
        },
      ),
    );
    productId
      ? dispatch(setLoadingItemState(productId, false))
      : dispatch(setLoadingState(false));
  };

export const addToCart =
  (productId, reCalculateCart) => async (dispatch, getState) => {
    const accessToken = getState().UserReducer.accessToken;
    const propsProduct = getState().ProductReducer;
    const props = getState().UserReducer;
    const { cart } = getState().CartReducer;

    if (!accessToken) {
      // DialogManager.singleAlertTwoButtons(
      //   strings('title.login'),
      //   strings('login.message'),
      //   strings('button.cancel'),
      //   strings('button.accept'),
      //   () => {},
      //   () => {Routing.route(Routing.authScene, { closeAfterSuccess: true })}
      // );closeAfter
      Routing.route(Routing.authScene, {
        addCart: true,
        productId: productId,
      });
      return;
    }

    const { data } = propsProduct;
    const itemType = getProductItemType(data);
    const cartItems = getCartItems(cart);
    const productCart = getProductInCart(data, cartItems);

    if (__DEV__) {
      console.log('productCart', productCart);
    }

    // Update product from cart
    if (itemType === ItemType.CART && productCart) {
      const products = ProductManager.getJsonProductsFromCart(propsProduct);
      dispatch(apiPutCartProducts(props, '', products, reCalculateCart));
      return;
    }

    // Add product to cart
    const products = ProductManager.getJsonProducts(propsProduct);
    if (products === null) {
      if (__DEV__) {
        console.log('Error getting JSON Products');
      }
      return;
    }
    if (__DEV__) {
      console.log('addToCart - Products JSON: ', products);
    }
    dispatch(
      apiPostCartProducts(
        props,
        productId,
        products,
        propsProduct,
        reCalculateCart,
      ),
    );
  };

export const addToCartFromRecipe = items => async (dispatch, getState) => {
  const accessToken = getState().UserReducer.accessToken;
  const storeCode = getState().UserReducer.storeCode;
  const props = getState().UserReducer;

  if (!accessToken) {
    Routing.route(Routing.authScene, { closeAfterSuccess: true });
    return;
  }

  const products = ProductManager.getJsonProductsFromRecipe(items, storeCode);
  dispatch(apiPostCartProductsFromRecipe(props, products));
};

export const clearDataCart = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_CART });
};

export const getCartAnniversary = cart => {
  return CartManager.getAnniversary(cart);
};

export const getCartAnniversaryInfo = cart => {
  return CartManager.getAnniversaryInfo(cart);
};

export const getCartAppliedCoupons = cart => {
  return CartManager.getCartAppliedCoupons(cart);
};

export const getBlackFriday = cart => {
  return CartManager.getBlackFriday(cart);
};

export const getBlackFridayInfo = cart => {
  return CartManager.getBlackFridayInfo(cart);
};

export const getCartCouponCode = cart => {
  return CartManager.getCouponCode(cart);
};

export const getCartCouponCodeHispamer = cart => {
  return CartManager.getCouponCodeHispamer(cart);
};

export const getCartCouponCodeHispamerDiscountAmount = cart => {
  return CartManager.getCouponCodeHispamerDiscountAmount(cart);
};

export const getCartCouponCodeHispamerUse = cart => {
  return CartManager.getCouponCodeHispamerUse(cart);
};

export const getCartCustomOptions = cart => {
  return CartManager.getCustomOptions(cart);
};

export const getCartCustomOptionsLabel = data => {
  const customOptions = getCartCustomOptions(data);
  let label = '';

  // One value
  if (customOptions && customOptions.length === 1) {
    customOptions.map(item => {
      label = item.value;
    });

    return label;
  }

  // Multiples values
  customOptions &&
    customOptions.map((item, index) => {
      label = index === 0 ? item.value + ' - ' : label + item.value;
    });

  return label;
};

export const getGiftCardDiscount = cart => {
  return CartManager.getGiftCartDiscount(cart);
};

export const getGiftCardDescription = cart => {
  return CartManager.getGiftCartDescription(cart);
};

export const getCartDiscount = cart => {
  return CartManager.getDiscountAmount(cart);
};

export const getCartDiscountDescription = cart => {
  return CartManager.getDiscountDescription(cart);
};

export const getCartHomaiCouponsList = cart => {
  return CartManager.getCartHomaiCouponsList(cart);
};

export const getCartItems = cart => {
  return CartManager.getCartItems(cart);
};

export const getCartName = cart => {
  return CartManager.getName(cart);
};

export const getDinitosQuantity = cart => {
  return CartManager.getDinitosQuantity(cart);
};

export const getMinOrderQty = cart => {
  return CartManager.getMinOrderQty(cart);
};

export const getCartPrice = cart => {
  return CartManager.getPrice(cart);
};

export const getCartProductDinitos = cart => {
  return CartManager.getProductDinitos(cart);
};

export const getCartProductHasDinitos = cart => {
  return CartManager.getProductHasDinitos(cart);
};

export const getCartProductPromotion = cart => {
  return CartManager.getProductPromotion(cart);
};

export const getCartProductId = cart => {
  return CartManager.getProductId(cart);
};

export const getCartProductImage = cart => {
  return CartManager.getMainImage(cart);
};

export const getCartProductItemId = cart => {
  return CartManager.getItemId(cart);
};

export const getCartProductMeasureUnit = cart => {
  return ProductManager.getMeasureUnit(cart);
};

export const getCartProductMoreInfo = cart => {
  return ProductManager.getMoreInfo(cart);
};

export const getCartQuantity = cart => {
  return CartManager.getQty(cart);
};

export const getCartQuantityLabel = data => {
  const customOptions = getCartCustomOptions(data);
  const measureUnit = getCartProductMeasureUnit(data);
  const quantity = getCartQuantity(data);

  if (
    (!customOptions || customOptions.length === 0) &&
    measureUnit !== MeasureUnit.KG
  ) {
    return '';
  }

  if (measureUnit === MeasureUnit.UN) {
    if (quantity === '1') {
      return strings('label.unit.one');
    }
    return strings('label.unit.other', { qty: quantity });
  }

  const kgs = CartManager.getQtyKgs(quantity);
  const grs = CartManager.getQtyGrs(quantity);
  return kgs && kgs > 0
    ? `${strings('cart.kgs', { count: kgs })} ${strings('cart.grs', {
        grs: grs,
      })}`
    : `${strings('cart.grs', { grs: grs })}`;
};

export const getCartRowTotal = cart => {
  return CartManager.getRowTotal(cart);
};

export const getCartShipping = cart => {
  return CartManager.getShippingAmount(cart);
};

export const getCartShowUnit = cart => {
  return ProductManager.getShowUnit(cart);
};

export const getCartSpecialPrice = cart => {
  return CartManager.getSpecialPrice(cart);
};

export const getCartSubtotal = cart => {
  return CartManager.getSubtotal(cart);
};

export const getCartSubtotalWithDiscount = cart => {
  return CartManager.getSubtotalWithDiscount(cart);
};

export const getCartTotal = cart => {
  return CartManager.getGrandTotal(cart);
};

export const getCartTotalDiscount = cart => {
  return CartManager.getDiscountTotalAmount(cart);
};

export const getCartTotalItems = cart => {
  return CartManager.getTotalItemsQty(cart);
};

export const getCartBPBalanceInfo = cart => {
  return CartManager.getDinoBPBalanceInfo(cart);
};

export const getCartBPBurnBPCard = cart => {
  return CartManager.getDinoBPBurnBPCard(cart);
};

export const getCartBPCanBurnBPCard = cart => {
  return CartManager.getDinoBPCanBurnBPCard(cart);
};

export const getCartBPCard = cart => {
  return CartManager.getDinoBPCard(cart);
};

export const getCartBPDiscountAmount = cart => {
  return CartManager.getDinoBPDiscountAmount(cart);
};

export const getCartBPUseBPCard = cart => {
  return CartManager.getDinoBPUseBPCard(cart);
};

export const quantityUpdate = (data, qty) => async dispatch => {
  const { item_id, measure_unit, min_order_qty, product_id } = data;
  let qtyValue =
    measure_unit === MeasureUnit.UN ? parseInt(qty) : parseFloat(qty);
  let minOrderValue =
    measure_unit === MeasureUnit.UN
      ? parseInt(min_order_qty)
      : parseFloat(min_order_qty);
  let quantity;

  // If exist timeout -> Cancel and continue decreasing before send request
  if (timeoutQuantity !== null) {
    clearTimeout(timeoutQuantity);
  }

  // No quantity changes => You are in the min value
  if (minOrderValue === qtyValue) {
    return;
  }

  // Update quantity
  quantity = CartManager.quantity(qtyValue, min_order_qty, measure_unit);
  dispatch(setQuantityState(product_id, quantity));
  dispatch(setQuantity(item_id, product_id, quantity));
};

export const quantityDecrease = data => async dispatch => {
  const { item_id, measure_unit, min_order_qty, product_id, qty } = data;
  let qtyValue =
    measure_unit === MeasureUnit.UN ? parseInt(qty) : parseFloat(qty);
  let minOrderValue =
    measure_unit === MeasureUnit.UN
      ? parseInt(min_order_qty)
      : parseFloat(min_order_qty);
  let quantity;

  // If exist timeout -> Cancel and continue decreasing before send request
  if (timeoutQuantity !== null) {
    clearTimeout(timeoutQuantity);
  }

  // No quantity changes => You are in the min value
  if (minOrderValue === qtyValue) {
    return;
  }

  // Update quantity
  quantity = CartManager.quantityDecrease(
    qtyValue,
    min_order_qty,
    measure_unit,
  );
  dispatch(setQuantityState(product_id, quantity));
  dispatch(setQuantity(item_id, product_id, quantity));
};

export const quantityIncrease = data => async dispatch => {
  const { item_id, measure_unit, product_id, qty } = data;
  let qtyValue =
    measure_unit === MeasureUnit.UN ? parseInt(qty) : parseFloat(qty);
  let quantity;

  // If exist timeout -> Cancel and continue increasing before send request
  if (timeoutQuantity !== null) {
    clearTimeout(timeoutQuantity);
  }

  // Update quantity
  quantity = CartManager.quantityIncrease(qtyValue, measure_unit);
  dispatch(setQuantityState(product_id, quantity));
  dispatch(setQuantity(item_id, product_id, quantity));
};

export const removeProducts = data => async (dispatch, getState) => {
  const props = getState().UserReducer;
  const items = getProductsId(data);
  dispatch(apiPostCartProductsRemove(props, items));
};

export const responseError = (tag, response) => async (dispatch, getState) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) {
    return;
  }

  switch (tag) {
    case Tags.POST_CART_PRODUCTS:
    case Tags.POST_CART_PRODUCTS_REMOVE:
    case Tags.POST_CART_PRODUCTS_REMOVE_ALL:
    case Tags.PUT_CART_PRODUCTS:
      let msg = strings('error.server400');
      if (
        code !== null &&
        code !== undefined &&
        code === '-1' &&
        message.length > 0
      ) {
        msg = message;
      }
      DialogManager.singleAlert(msg);

      dispatch({
        type: Types.GET_CART_SUCCESS,
        payload: response,
      });
      // TODO Update cart with the response of the api call???
      break;
  }
};

export const responseSuccess =
  (tag, response, isRecipe, data) => async dispatch => {
    const { code, message } = response;

    switch (tag) {
      case Tags.POST_CART_PRODUCTS:
        dispatch({
          type: Types.GET_CART_SUCCESS,
          payload: response,
        });

        if (isRecipe) {
          DialogManager.singleAlert(strings('recipes.productsAddedToCart'));
          return;
        }

        if (Routing.currentScene() === Routing.productDetail) {
          const messageLightBox = getLightBoxMessage(data);
          if (__DEV__) {
            console.log('messageLightBox:', messageLightBox);
          }
          Routing.route(Routing.lightBoxProduct, { message: messageLightBox });
        }
        break;

      case Tags.POST_CART_PRODUCTS_REMOVE:
      case Tags.POST_CART_PRODUCTS_REMOVE_ALL:
        dispatch({
          type: Types.GET_CART_SUCCESS,
          payload: response,
        });

        // TODO Show lightBox with message??
        break;

      case Tags.PUT_CART_PRODUCTS:
        dispatch({
          type: Types.GET_CART_SUCCESS,
          payload: response,
        });
        // messageLightBox = getLightBoxMessage(getState().ProductReducer);
        break;
    }
  };

export const setCartInfo = data => async dispatch => {
  dispatch({
    type: Types.GET_CART_SUCCESS,
    payload: data,
  });
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_CART,
    payload: value,
  });
};

export const setLoadingConditions = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_CONDITIONS,
    payload: value,
  });
};

export const setLoadingItemState = (productId, value) => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_ITEM_CART,
    payload: { productId, value },
  });
};

export const setQuantityState = (productId, quantity) => async dispatch => {
  dispatch({
    type: Types.SET_QUANTITY_STATE,
    payload: { productId, quantity },
  });
};

export const setQuantity =
  (itemId, productId, quantity) => async (dispatch, getState) => {
    const props = getState().UserReducer;
    let products = [];

    // if (timeoutQuantity !== null) {
    //   clearTimeout(timeoutQuantity);
    // }

    // If use touch increase/decrease before 0.5 seconds, we dismiss the action and reset the timeout
    timeoutQuantity = setTimeout(() => {
      if (__DEV__) {
        console.log('Update quantity into server');
      }
      products.push({
        item_id: itemId,
        product_id: productId,
        qty: quantity.toString(),
        options: [],
      });
      dispatch(apiPutCartProducts(props, productId, products));
      clearTimeout(timeoutQuantity);
    }, TIMEOUT_QUANTITY);
  };

export const setCartItemState =
  ({ prop, value }) =>
  async dispatch => {
    dispatch({
      type: Types.SET_CART_STATE,
      payload: { prop, value },
    });
    return;
  };

/** *************** **/
/** PRIVATE METHODS **/
/** *************** **/
const getLightBoxMessage = props => {
  const { data, quantityKgs, quantityGrs, quantityUn, checkBoxUnits } = props;
  const product = ProductManager.getName(data);
  const groupedOptions = ProductManager.getGroupedOptions(data);
  let measureUnit = ProductManager.getMeasureUnit(data);

  if (groupedOptions && groupedOptions.length > 0 && checkBoxUnits) {
    return strings('cart.addedUn', { count: quantityUn, product });
  }

  if (measureUnit === MeasureUnit.KG) {
    if (quantityKgs !== 0) {
      return strings('cart.addedKg.kgs', {
        kgr: quantityKgs,
        grs: quantityGrs,
        product,
      });
    }
    return strings('cart.addedKg.grs', { grs: quantityGrs, product });
  }

  return strings('cart.addedUn', { count: quantityUn, product });
};

const getProductsId = data => {
  let items = [];
  let itemId;

  if (data instanceof Object) {
    itemId = getCartProductItemId(data);
    if (itemId !== '') {
      items.push(itemId);
    }
  }

  if (data instanceof Array) {
    data.map(item => {
      itemId = getCartProductItemId(item);
      items.push(itemId);
    });
  }

  return items;
};
