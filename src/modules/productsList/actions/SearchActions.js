import Types from '../../search/Types'

// Actions
import {getFiltersCategories} from '../../filters/FiltersAction';

// Services
import {getSearch} from '../../../services/api/API';
import {setProductListState} from './ProductsListActions';
import Analytics from '../../../services/analytics/Analytics';


export const apiGetSearch = (props, search, moreResult, suggest) => async(dispatch) => {
  console.log('apiGetSearch start =====================>', props);
  dispatch(setLoadingState(true));

  await dispatch(getSearch(
    props, search, moreResult,
    (tag, response) => {
      if (__DEV__) console.log('apiGetSearch - Error: ', response);
      console.log('response error =====================>', response);
      dispatch({ type: Types.GET_SEARCH_FAILED });
      dispatch(setLoadingState(false));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetSearch- Success: ', response);

      console.log('response =====================>', response);


      if (response.suggest){
        return dispatch(apiGetSearch(props, response.suggest, moreResult, response.suggest));
      }

      dispatch(setProductListState({prop: "searchRecommended", value: suggest}));
      dispatch(setProductListState({prop: "lastSearch", value: search}));
      dispatch(setProductListState({prop: "showSeeMore", value: response.show_see_more}));

      dispatch(setProductListState({prop: "data", value: []}));

      dispatch({
        type: Types.GET_SEARCH_SUCCESS,
        payload: response
      });

      dispatch(getFiltersCategories(response.categories));
      dispatch(setLoadingState(false));
    }
  ));
};

export const setDataSearchHistory = (data) => async(dispatch, getState) => {
  const {dataSearchHistory} = getState().ProductsListReducer;

  let itemIsFind = false;
  let indexFind = 0;
  dataSearchHistory.find((item, index)=> {
    if (item === data){
      itemIsFind = true;
      indexFind = index;
    }
  });

  if (itemIsFind){
    dataSearchHistory.splice(indexFind, 1);
  }
  dataSearchHistory.unshift(data);
  dispatch(setProductListState({ prop: 'dataSearchHistory', value: dataSearchHistory.slice() }));
};

export const deleteDataSearchHistory = () => async(dispatch) => {
  dispatch({
    type: Types.DELETE_DATA_SEARCH_HISTORY,
  })
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
      type: Types.SET_LOADING_SEARCH,
      payload: value
  })
};
