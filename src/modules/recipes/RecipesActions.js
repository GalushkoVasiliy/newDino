import Types from './Types';

// Resources
import {MeasureUnit} from 'modules/product/managers/AttributeTypes';
import CartManager from 'modules/cart/managers/CartManager';
import ProductManager from 'modules/product/managers/ProductManager';

// Services
import {getRecipes, getRecipesDetails} from 'services/api/API';

// Utils
import Utils from 'utils/Utils';


export const apiGetRecipes = (props) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getRecipes(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetRecipes - Error: ', response);
      dispatch({ type: Types.GET_RECIPES_DETAILS_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetRecipes - Success: ', response);
      dispatch({
        type: Types.GET_LIST_RECIPES_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiGetRecipesDetails = (props) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getRecipesDetails(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetRecipesDetails - Error: ', response);
      dispatch({ type: Types.GET_RECIPES_DETAILS_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetRecipesDetails - Success: ', response);
      dispatch({
        type: Types.GET_RECIPES_DETAILS_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const clearDataRecipes = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_RECIPES })
};

export const clearDataRecipesDetail = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_RECIPES_DETAIL })
};

export const getDateTimeRecipes = (item) => {
  const date  = getRecipesPublishedAt(item);
  // const time  = Utils.getDateFormattedFromParam(date, 'HH:mm');
  const day   = Utils.getDayFromParam(date, 'DD/MM/YYYY');
  const month = Utils.getMonthFromParam(date, 'DD/MM/YYYY');
  const year  = Utils.getYearFromParam(date, 'DD/MM/YYYY');

  return `${day} ${month} ${year}`;
};

export const getRecipePreparation = (data) => {
  return data && data.recipe_preparation
    ? data.recipe_preparation : '';
};

export const getRecipeProducts = (data) => {
  return data && data.recipe_products
    ? data.recipe_products : '';
};

export const getRecipesContent = (data) => {
  return data && data.content
    ? data.content : '';
};

export const getRecipesContentHtmlAddingTitle = (data) => {
  const title   = getRecipesTitle(data);
  const content = data ? data.content : '';

  // Add title to the html content
  return title
    ?'<h1 style="font-size: 20px; color: #1c752c;">'+title+'</h1>' + content
    : content;
};

export const getRecipesImage = (item) => {
  return item ? item.image : '';
};

export const getRecipesPostId = (item) => {
  return item ? item.post_id : '';
};

export const getRecipesPublishedAt = (item) => {
  return item ? item.published_at : ''
};

export const getRecipesTitle = (data) => {
  return data ? data.title : '';
};

export const getRecipesTime = (data) => {
  return data ? data.recipe_preparation_time : '';
};

export const getRecipesDifficulty = (data) => {
  return data ? data.recipe_difficulty : '';
};

export const getRecipesServes = (data) => {
  return data ? data.recipe_serves : '';
};


export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_RECIPES,
    payload: value
  })
};

export const setRecipesDataState = ({ prop, value }) => ({
  type: Types.SET_DATA_RECIPES,
  payload: { prop, value }
});

export const setUncheckDataFilter = () => ({
  type: Types.UNCHECK_DATA_RECIPES_FILTER,
});

export const updateRecipeList = () => async(dispatch, getState) =>{
  const { dataRecipesParent, dataRecipesFilter } = getState().RecipesReducer;

  const filterApplied = dataRecipesFilter.find((item) => {
    if (item.enable === true) {
      return item
    }
  });

  const dataRecipes = [];

  if ( filterApplied ) {
    dataRecipesParent.map((element) => {
      if (element.categories.includes(filterApplied.label)) {
        dataRecipes.push(element)
      }
    });
    return dispatch(setRecipesDataState({prop: 'dataRecipes', value: dataRecipes}))
  }
  dispatch(setRecipesDataState({prop: 'dataRecipes', value: dataRecipesParent}))
};

export const quantityDecrease = (data) => async(dispatch) => {
  const { measure_unit, min_order_qty, product_id, qty } = data;
  let qtyValue      = measure_unit === MeasureUnit.UN ? parseInt(qty) : parseFloat(qty);
  let minOrderValue = measure_unit === MeasureUnit.UN ? parseInt(min_order_qty) : parseFloat(min_order_qty);
  let quantity;


  // No quantity changes => You are in the min value
  if (minOrderValue === qtyValue) {
    return
  }

  // Update quantity
  quantity = CartManager.quantityDecrease(qtyValue, min_order_qty, measure_unit);
  dispatch(setQuantityState(product_id, quantity));
};


export const quantityIncrease = (data) => async(dispatch) => {
  const { measure_unit, product_id, qty } = data;
  let qtyValue = measure_unit === MeasureUnit.UN ? parseInt(qty) : parseFloat(qty);
  let quantity;


  // Update quantity
  quantity = CartManager.quantityIncrease(qtyValue, measure_unit);
  dispatch(setQuantityState(product_id, quantity));
};


export const quantityModifyConfigurable = (data) => async(dispatch, getState) => {
  const { measure_unit, min_order_qty, product_id, qty } = data;
  const { quantityGrs, quantityKgs, quantityUn } = getState().ProductReducer;

  let quantity = measure_unit === MeasureUnit.KG
    ? ProductManager.getQuantityWeight(quantityKgs, quantityGrs)
    : quantityUn;

  dispatch(setQuantityState(product_id, quantity));
};


export const setQuantityState = (productId, quantity) => async(dispatch) => {
  dispatch({
    type: Types.SET_QUANTITY_STATE_RECIPES,
    payload: { productId, quantity }
  })
};
