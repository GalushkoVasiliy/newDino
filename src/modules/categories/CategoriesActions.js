import Types from "./Types";
import {getCategories} from '../../services/api/API';
import Routing from "../../Routing";

import {getFiltersCategories} from "../filters/FiltersAction";

export const apiGetCategories = (props) => async(dispatch) => {
  dispatch(setLoadingState(true));
  await dispatch(getCategories(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetCategories - Error: ', response);
      dispatch({ type: Types.CATEGORIES_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetCategories - Success: ', response);
      dispatch({
        type: Types.CATEGORIES_SUCCESS,
        payload: response.categories
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const changeScene = (item) => {
  /* if (Routing.productsLists in Actions.refs) {
    Routing.route(Routing.home, { loadApiHomes: false });
  } */

  Routing.route(Routing.productsLists, { idCategory: item.category_id, banner:item.banner, image: item.image, title: item.name, previousScene: 'categories' });
};

export const clearDataCategories = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_CATEGORIES })
};

export const onClickBack = (dataParent) => async(dispatch) => {
  if (dataParent.length === 0) {
    Routing.pop();
    return;
  }

  dispatch(setDataParentCategories());
};

export const onClickOption = (item, index, isChildren) => async(dispatch) => {


  if (item.children.length === 0 || item.children[0].use_for_filter || isChildren ) {
    changeScene(item);
    dispatch(setIdSelectCategories(item.category_id));
    dispatch(getFiltersCategories(item.children));
    return;
  }

  dispatch(setShowCategories(index));
};

export const setDataCategories = (object, name) => async(dispatch) => {
  dispatch({
    type: Types.SET_DATA_CATEGORIES,
    payload: { object, name }
  });
};

export const setShowCategories = (index) => async(dispatch) => {
  dispatch({
    type: Types.SET_SHOW_CATEGORIES,
    payload: index
  });
};

export const setIdSelectCategories = (item) => async(dispatch) => {
  dispatch({
    type: Types.SET_ID_SELECT_CATEGORIES,
    payload: item
  });
};

export const setDataParentCategories = () => async(dispatch) => {
  dispatch({
    type: Types.SET_DATA_PARENT_CATEGORIES,
  });
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_CATEGORIES,
    payload: value
  });
};
