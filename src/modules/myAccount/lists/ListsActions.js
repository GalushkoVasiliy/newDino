import moment from 'moment';
import Types from './Types';

// Actions
import { apiGetCart, getCartItems } from 'modules/cart/CartActions';
import { getProductId, setProductState } from 'modules/product/ProductActions';

// Managers
import { ItemType, MeasureUnit } from 'modules/product/managers/AttributeTypes';
import DialogManager from 'utils/managers/DialogManager';
import FormValidationManager from 'utils/managers/FormValidationManager';
import ListsManager from 'modules/myAccount/lists/managers/ListsManager';
import ProductManager from 'modules/product/managers/ProductManager';

// Resources
import { strings } from 'resources/locales/i18n';
import {
  dataDay,
  dataDayArray,
  ListType,
} from 'modules/myAccount/lists/managers/ListsTypes';
import { getRecipeProducts } from 'modules/recipes/RecipesActions';
import CartManager from 'modules/cart/managers/CartManager';
import Routing from 'Routing';

// Services
import {
  delWishList,
  getWishLists,
  getWishListsHD,
  postWishListCreate,
  postWishListHDItemsCart,
  postWishListHDRetrieve,
  postWishListItems,
  postWishListItemsCart,
  postWishListItemsRemove,
  postWishListShare,
  postWishListSubscribe,
  postWishListUnsubscribe,
} from 'services/api/API';
import Tags from 'services/api/Tags';
import { hideLoader, showLoader } from '../../globalLoader/redux';

export const ALL_ITEMS = '-1';
export const NEW_LIST_ID = '-1';

export const apiDelWishList = (props, wishListId) => async dispatch => {
  dispatch(showLoader());
  dispatch(setLoadingState(true));
  await dispatch(
    delWishList(
      props,
      wishListId,
      (tag, response) => {
        if (__DEV__) console.log('apiDelWishList - Error: ', response);
        dispatch({ type: Types.DEL_LIST_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiDelWishList - Success: ', response);
        dispatch({ type: Types.DEL_LIST_SUCCESS });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(hideLoader());
  dispatch(setLoadingState(false));
};

export const apiGetWishLists = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getWishLists(
      props,
      (tag, response) => {
        if (__DEV__) console.log('getWishLists - Error: ', response);
        dispatch({ type: Types.GET_LISTS_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('getWishLists - Success: ', response);
        dispatch({
          type: Types.GET_LISTS_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiGetWishListsHD = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getWishListsHD(
      props,
      (tag, response) => {
        if (__DEV__) console.log('apiGetWishListsHD - Error: ', response);
        dispatch({ type: Types.GET_LISTS_HD_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiGetWishListsHD - Success: ', response);
        dispatch({
          type: Types.GET_LISTS_HD_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiPostWishListCreate = props => async dispatch => {
  const { listName } = props;

  // --- 1. Validate form
  const error = await FormValidationManager.formWishListCreate(listName);
  if (error !== null) {
    return dispatch({
      type: Types.POST_LIST_CREATE_FAILED,
      payload: error,
    });
  } else {
    dispatch(setListState({ prop: 'error', value: null }));
  }

  // -- 2. Request
  dispatch(showLoader());
  dispatch(setLoadingState(true));
  await dispatch(
    postWishListCreate(
      props,
      (tag, response) => {
        if (__DEV__) console.log('apiPostWishListCreate - Error: ', response);
        dispatch({ type: Types.POST_LIST_CREATE_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostWishListCreate - Success: ', response);
        dispatch({
          type: Types.POST_LIST_CREATE_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
  dispatch(hideLoader());
};

export const apiPostWishListHDItemsCart = (props, items) => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    postWishListHDItemsCart(
      props,
      items,
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostWishListHDItemsCart - Error: ', response);
        dispatch({ type: Types.POST_LIST_HD_ITEMS_CART_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostWishListHDItemsCart - Success: ', response);
        dispatch({
          type: Types.POST_LIST_HD_ITEMS_CART_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiPostWishListHDRetrieve =
  (props, itemsId, targetList) => async dispatch => {
    dispatch(setLoadingState(true));
    await dispatch(
      postWishListHDRetrieve(
        props,
        itemsId,
        targetList,
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostWishListHDRetrieve - Error: ', response);
          dispatch({ type: Types.POST_LIST_HD_RETRIEVE_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostWishListHDRetrieve - Success: ', response);
          dispatch({
            type: Types.POST_LIST_HD_RETRIEVE_SUCCESS,
            payload: response,
          });
          dispatch(responseSuccess(tag, response, props));
        },
      ),
    );
    dispatch(setLoadingState(false));
  };

export const apiPostWishListItems = (props, items) => async dispatch => {
  dispatch(showLoader());
  dispatch(setLoadingState(true));
  await dispatch(
    postWishListItems(
      props,
      items,
      (tag, response) => {
        if (__DEV__) console.log('apiPostWishListItems - Error: ', response);
        dispatch({ type: Types.POST_LIST_ITEMS_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostWishListItems - Success: ', response);
        dispatch({
          type: Types.POST_LIST_ITEMS_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
  dispatch(hideLoader());
};

export const apiPostWishListItemsCart = (props, items) => async dispatch => {
  dispatch(showLoader());
  dispatch(setLoadingState(true));
  await dispatch(
    postWishListItemsCart(
      props,
      items,
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostWishListItemsCart - Error: ', response);
        dispatch({ type: Types.POST_LIST_ITEMS_CART_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostWishListItemsCart - Success: ', response);
        dispatch({
          type: Types.POST_LIST_ITEMS_CART_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
  dispatch(hideLoader());
};

export const apiPostWishListItemsRemove = (props, items) => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    postWishListItemsRemove(
      props,
      items,
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostWishListItemsRemove - Error: ', response);
        dispatch({ type: Types.POST_LIST_ITEMS_REMOVE_FAILED });
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__)
          console.log('apiPostWishListItemsRemove - Success: ', response);
        dispatch({
          type: Types.POST_LIST_ITEMS_REMOVE_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiPostWishListShare = props => async dispatch => {
  const { emailToShare } = props;

  // --- 1. Validate form
  const error = await FormValidationManager.formWishListShare(emailToShare);
  if (error !== null) {
    return dispatch({
      type: Types.POST_LIST_SHARE_FAILED,
      payload: error,
    });
  } else {
    dispatch(setListState({ prop: 'error', value: null }));
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(
    postWishListShare(
      props,
      (tag, response) => {
        if (__DEV__) console.log('apiPostWishListShare - Error: ', response);
        dispatch(responseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostWishListShare - Success: ', response);
        dispatch({
          type: Types.POST_LIST_SHARE_SUCCESS,
          payload: response,
        });
        dispatch(responseSuccess(tag, response, props));
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiPostWishListSubscribe =
  (props, wishListId, success) => async dispatch => {
    // --- 1. Validate form
    const error = await FormValidationManager.formWishListSubscribe(props);
    if (error !== null) {
      return dispatch({
        type: Types.POST_LIST_SUBSCRIBE_FAILED,
        payload: error,
      });
    } else {
      dispatch(setListState({ prop: 'error', value: null }));
    }

    // -- 2. Request
    dispatch(setLoadingSubscribeState(true));
    await dispatch(
      postWishListSubscribe(
        props,
        wishListId,
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostWishListSubscribe - Error: ', response);
          dispatch({ type: Types.POST_LIST_SHARE_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostWishListSubscribe - Success: ', response);
          dispatch({
            type: Types.POST_LIST_SUBSCRIBE_SUCCESS,
            payload: response,
          });
          dispatch(responseSuccess(tag, response, props, success));
        },
      ),
    );
    dispatch(setLoadingSubscribeState(false));
  };

export const apiPostWishListUnsubscribe =
  (props, wishListId, success) => async dispatch => {
    // -- 1. Request
    dispatch(setLoadingSubscribeState(true));
    await dispatch(
      postWishListUnsubscribe(
        props,
        wishListId,
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostWishListUnsubscribe - Error: ', response);
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__)
            console.log('apiPostWishListUnsubscribe - Success: ', response);
          dispatch(responseSuccess(tag, response, props, success));
        },
      ),
    );
    dispatch(setLoadingSubscribeState(false));
  };

export const addProductToList =
  (props, targetList) => async (dispatch, getState) => {
    const { itemType } = props;

    // Add products to the list from the Cart
    if (itemType === ItemType.CART) {
      const cart = getState().CartReducer.cart;
      const cartItems = getCartItems(cart);
      const products = getJsonProductsFromCart(cartItems, targetList);
      dispatch(apiPostWishListItems(props, products));
      return;
    }

    // Add products to the list from ListsHD
    if (itemType === ItemType.LISTS_HD) {
      const { listSelected } = props;
      const dataListHD = getState().ListsReducer.dataListHD;
      const allItemsId = getArrayItemIdFromWishList(dataListHD, listSelected);
      dispatch(apiPostWishListHDRetrieve(props, allItemsId, targetList));
      return;
    }

    // Add products to the list from Recipes
    if (itemType === ItemType.RECIPES) {
      const detailRecipe = getState().RecipesReducer.dataRecipesDetails;
      const productsRecipe = getRecipeProducts(detailRecipe);
      const products = getJsonProductsFromRecipes(productsRecipe, targetList);
      dispatch(apiPostWishListItems(props, products));
      return;
    }

    // Add products to the list
    const product = getState().ProductReducer;
    const products = ProductManager.getJsonProducts(product, targetList);
    if (products === null) {
      console.log('Error getting JSON Products');
      return;
    }

    dispatch(apiPostWishListItems(props, products));
  };

export const addProductsToCart = (props, selectedItems) => async dispatch => {
  const { listType } = props;
  const items = selectedItems.filter(item => item !== ALL_ITEMS); // Remove ALL_ITEMS value

  // Add product to list from ListsHD
  if (listType === ListType.LISTS_HD) {
    dispatch(apiPostWishListHDItemsCart(props, items));
    return;
  }

  // Add product to list from ListsUser
  dispatch(apiPostWishListItemsCart(props, items));
};

export const addToList = (props, targetList) => async dispatch => {
  const { dataList } = props;

  // Create list and add product to this new list
  if (!dataList || dataList.length === 0 || targetList === NEW_LIST_ID) {
    dispatch(apiPostWishListCreate(props));
    return;
  }

  // No list selected
  if (!targetList) {
    DialogManager.singleAlert(strings('lists.selectList'));
    return;
  }

  // Add products to the list
  dispatch(addProductToList(props, targetList));
};

export const getArrayPickerLists = array => {
  const newArray = [{ value: '-1', label: strings('title.listSelect') }];
  let wishListId, itemCounts, wishListName;

  array.map(item => {
    wishListId = getWishListId(item);
    wishListName = getWishListName(item);
    itemCounts = getWishListItemsCount(item);

    newArray.push({
      label: `${wishListName} (${itemCounts})`,
      value: wishListId,
    });
  });

  return newArray;
};

export const getArrayItemIdFromWishList = (dataList, listSelected) => {
  const items = getItemsFromWishListId(dataList, listSelected);
  let result = [];
  let itemId;

  items.map(item => {
    itemId = getWishListItemId(item);
    result.push(itemId);
  });

  return result;
};

export const getItemsFromWishListId = (dataList, listSelected) => {
  let wishListId;

  const item =
    dataList &&
    dataList.find(item => {
      wishListId = getWishListId(item);
      return wishListId === listSelected;
    });

  return item ? item.items : [];
};

export const getItemsToRemoveProduct = item => {
  let items = [];
  const itemId = getWishListItemId(item);

  items.push(itemId);

  return items;
};

export const getArrayProductsIdFromRecipe = dataList => {
  let items = [];
  let productId;

  dataList.map(item => {
    productId = getProductId(item);
    items.push(productId);
  });

  return items;
};

export const getWishListFromWishListId = (dataList, listSelected) => {
  let wishListId;

  const item =
    dataList &&
    dataList.find(item => {
      wishListId = getWishListId(item);
      return wishListId === listSelected;
    });

  return item ? item : {};
};

export const getWishListCategory = data => {
  return ListsManager.getCategory(data);
};

export const getWishListId = data => {
  return ListsManager.getId(data);
};

export const getWishListItemId = data => {
  return ListsManager.getItemId(data);
};

export const getWishListItems = data => {
  return ListsManager.getItems(data);
};

export const getWishListItemsCount = data => {
  return ListsManager.getItemsCount(data);
};

export const getWishListName = data => {
  return ListsManager.getName(data);
};

export const getWishListSubscribed = data => {
  return ListsManager.getSubscribed(data);
};

export const getWishListSubsFrequency = data => {
  return ListsManager.getSubsFrequency(data);
};

export const getWishListSubsRefresh = data => {
  return ListsManager.getWishListSubsRefresh(data);
};

export const getWishListsHDGrouped = data => {
  let category;
  let object;
  let result = [];

  data.map(item => {
    category = getWishListCategory(item);
    object = result.find(o => {
      return o.key === category;
    });

    if (object) {
      object.value = [...object.value, item]; // Add new item to the values
    } else {
      result = [...result, { key: category, value: [item] }]; // Add new object
    }
  });

  return result;
};

export const quantityDecrease = data => async dispatch => {
  const { measure_unit, min_order_qty, product_id, qty } = data;
  let qtyValue =
    measure_unit === MeasureUnit.UN ? parseInt(qty) : parseFloat(qty);
  let minOrderValue =
    measure_unit === MeasureUnit.UN
      ? parseInt(min_order_qty)
      : parseFloat(min_order_qty);
  let quantity;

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
};

export const quantityIncrease = data => async dispatch => {
  const { item_id, measure_unit, product_id, qty } = data;
  let qtyValue =
    measure_unit === MeasureUnit.UN ? parseInt(qty) : parseFloat(qty);
  let quantity;

  // Update quantity
  quantity = CartManager.quantityIncrease(qtyValue, measure_unit);

  dispatch(setQuantityState(product_id, quantity));
  //dispatch(setQuantity(item_id, product_id, quantity));
};

export const quantityModifyConfigurable =
  data => async (dispatch, getState) => {
    const { measure_unit, product_id } = data;
    const { quantityGrs, quantityKgs, quantityUn } = getState().ProductReducer;

    let quantity =
      measure_unit === MeasureUnit.KG
        ? ProductManager.getQuantityWeight(quantityKgs, quantityGrs)
        : quantityUn;

    dispatch(setQuantityState(product_id, quantity));
  };

export const openAddToLists =
  (listType, data) => async (dispatch, getState) => {
    const accessToken = getState().UserReducer.accessToken;

    if (!accessToken) {
      Routing.route(Routing.authScene, { closeAfterSuccess: true });
      return;
    }

    // Add to lists from Cart
    if (listType === ListType.LISTS_CART) {
      Routing.route(Routing.listSelect, { itemType: ItemType.CART });
      return;
    }

    // Add to lists from ListsHD
    if (listType === ListType.LISTS_HD) {
      Routing.route(Routing.listSelect, { itemType: ItemType.LISTS_HD });
      return;
    }

    // Add to lists from Recipes
    if (listType === ListType.LISTS_RECIPES) {
      Routing.route(Routing.listSelect, { itemType: ItemType.RECIPES });
      return;
    }

    // Add to lists from ProductList
    data && dispatch(setProductState({ prop: 'data', value: data })); // Copy item to ProductReducer
    Routing.route(Routing.listSelect);
  };

export const responseError = (tag, response) => async dispatch => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500)) return;

  switch (tag) {
    default:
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
      break;
  }
};

export const responseSuccess =
  (tag, response, props, callbackSuccess) => async dispatch => {
    const { code, message } = response;
    let msg;

    switch (tag) {
      case Tags.DEL_WISHLIST:
        dispatch(setListState({ prop: 'listSelected', value: '-1' }));
        dispatch(apiGetWishLists(props));
        break;

      case Tags.GET_WISHLISTS:
        if (Routing.currentScene() === Routing.listDetail) {
          if (response.wishlists.length === 0) {
            Routing.route(Routing.lists, { type: 'replace' });
          }
        }
        break;

      case Tags.POST_WISHLIST_HD_RETRIEVE:
      case Tags.POST_WISHLIST_ITEMS:
        msg = strings('lists.addedToWishList');
        if (
          code !== null &&
          code !== undefined &&
          code === '0' &&
          message.length > 0
        ) {
          msg = message;
        }
        DialogManager.singleAlertOneButton('', msg, () => {
          Routing.pop();
        });
        break;

      case Tags.POST_WISHLIST_HD_ITEMS_CART:
      case Tags.POST_WISHLIST_ITEMS_CART:
        msg = strings('lists.addedToCart');
        if (
          code !== null &&
          code !== undefined &&
          code === '0' &&
          message.length > 0
        ) {
          msg = message;
        }
        DialogManager.singleAlertTwoButtons(
          '',
          msg,
          strings('button.accept'),
          strings('button.goToCart'),
          () => {},
          () => {
            Routing.route(Routing.cart);
          },
        );
        dispatch(apiGetCart(props));
        break;

      case Tags.POST_WISHLIST_ITEMS_REMOVE:
        msg = strings('lists.deletedFromList');
        if (
          code !== null &&
          code !== undefined &&
          code === '0' &&
          message.length > 0
        ) {
          msg = message;
        }
        dispatch(apiGetWishLists(props));
        DialogManager.singleAlert(msg);
        break;

      case Tags.POST_WISHLIST_CREATE:
        dispatch(apiGetWishLists(props));
        dispatch(addProductToList(props, message)); // Message = wishListId of the new list created
        break;

      case Tags.POST_WISHLIST_SHARE:
        msg = strings('lists.sharedList');
        if (
          code !== null &&
          code !== undefined &&
          code === '0' &&
          message.length > 0
        ) {
          msg = message;
        }
        DialogManager.singleAlertOneButton('', msg, () => {
          Routing.pop();
        });
        break;

      case Tags.POST_WISHLIST_SUBSCRIBE:
      case Tags.POST_WISHLIST_UNSUBSCRIBE:
        if (code === '0' && code.message !== '') {
          DialogManager.singleAlert(message);
          callbackSuccess();
        }
        dispatch(apiGetWishLists(props));
        break;
    }
  };

export const getArrayDay = () => {
  const dataDay = dataDayArray.slice();
  let today = moment().weekday();

  if (today === 0) {
    //Sunday
    today = 7;
  }

  dataDay.map((value, index) => {
    if (index === today - 1) {
      //Today
      dataDay.splice(index, 1, {
        value: (index + 1).toString(),
        label: strings('days.today'),
      });
    }

    if (index === today || (index === 0 && today === 7)) {
      //tomorrow
      dataDay.splice(index, 1, {
        value: (index + 1).toString(),
        label: strings('days.tomorrow'),
      });
    }
  });

  dataDay.sort((a, b) => {
    let parseIntA = parseInt(a.value);
    let parseIntB = parseInt(b.value);

    if (today < parseIntA) {
      if (parseIntA > parseIntB) return -1;
      if (parseIntA < parseIntB) return 1;
    }
    return 0;
  });

  dataDay.sort((a, b) => {
    let parseIntA = parseInt(a.value);
    let parseIntB = parseInt(b.value);

    if (parseIntA === today) {
      return -1;
    }

    if (parseIntA === today + 1 && parseIntB !== today) {
      return -1;
    }

    if (today < parseIntA && today < parseIntB) {
      if (
        parseIntA < parseIntB &&
        parseIntA !== today &&
        parseIntB !== today &&
        parseIntA !== today + 1 &&
        parseIntB !== today + 1
      ) {
        return -1;
      }
    }
    return 0;
  });

  dataDay.unshift({ value: '0', label: strings('days.selectDay') });

  return dataDay;
};

export const setListState = ({ prop, value }) => ({
  type: Types.SET_LIST_DATA_STATE,
  payload: { prop, value },
});

export const setQuantityState = (productId, quantity) => async dispatch => {
  dispatch({
    type: Types.SET_QUANTITY_STATE_LIST,
    payload: { productId, quantity },
  });
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_LIST,
    payload: value,
  });
};

export const setLoadingSubscribeState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_LIST_SUBCRIBE,
    payload: value,
  });
};

/** PRIVATE METHODS **/
const getJsonProductsFromCart = (cartItems, wisListId) => {
  let items = [];
  let options = [];

  cartItems.map(item => {
    options = ProductManager.getCustomOptionsFromRecipes(item.custom_options);
    items.push({
      item_id: '',
      parent_id: wisListId,
      product_id: item.product_id,
      qty: item.qty,
      options: options,
    });
  });

  return items;
};

const getJsonProductsFromRecipes = (cartItems, wisListId) => {
  let items = [];
  let options = [];

  cartItems.map(item => {
    options = ProductManager.getCustomOptionsFromRecipes(item.custom_options);
    items.push({
      item_id: '',
      parent_id: wisListId,
      product_id: item.product_id,
      qty: item.qty,
      options: options,
    });
  });

  return items;
};
