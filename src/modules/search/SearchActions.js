import Types from './Types'

// Services
import {getSearch} from 'services/api/API';


export const apiGetSearch = (props, search) => async(dispatch) => {

  dispatch({ type: Types.GET_SEARCH_START });
  dispatch(setLoadingState(true));
  await dispatch(getSearch(
    props, search, false,
    (tag, response) => {
      if (__DEV__) console.log('apiGetSearch - Error: ', response);
      dispatch({ type: Types.GET_SEARCH_FAILED });
      dispatch(setLoadingState(false));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetSearch- Success: ', response);
      dispatch({
        type: Types.GET_SEARCH_SUCCESS,
        payload: response
      });
      dispatch(setLoadingState(false));
    }
  ));
};

export  const clearDataSearch = () => async(dispatch) => {
  dispatch({
    type: Types.CLEAR_DATA_SEARCH,
  })
};

export const setLoadingState = (value) => async(dispatch) => {
    dispatch({
        type: Types.SET_LOADING_SEARCH,
        payload: value
    })
};
