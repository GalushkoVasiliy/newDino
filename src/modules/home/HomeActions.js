import Types from "./Types";

// Services
import {getHomes} from '../../services/api/API';

export const apiGetHome = (props) => async(dispatch) => {
  dispatch({ type: Types.GET_HOMES_START });

  dispatch(setLoadingState(true));
  await dispatch(getHomes(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetHome - Error: ', response);
      dispatch({ type: Types.GET_HOMES_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetHome - Success: ', response);
      dispatch({
        type: Types.GET_HOMES_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const clearDataHome = () => ({
  type: Types.CLEAR_DATA_HOMES,
});

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_HOMES,
    payload: value
  })
};

export const setHomeDataState = ({ prop, value }) => ({
  type: Types.SET_DATA_HOME,
  payload: { prop, value }
});
