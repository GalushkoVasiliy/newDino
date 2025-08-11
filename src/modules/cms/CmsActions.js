import Types from './Types';
import { getCms, getCmsBlock } from 'services/api/API';

export const apiGetCms = props => async dispatch => {
  dispatch(setCmsState({ prop: 'isLoadingCms', value: true }));
  await dispatch(
    getCms(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCms - Error: ', response);
        }
        dispatch({ type: Types.GET_CMS_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCms - Success: ', response);
        }
        dispatch({
          type: Types.GET_CMS_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setCmsState({ prop: 'isLoadingCms', value: false }));
};

export const apiGetCmsBlock = props => async dispatch => {
  dispatch(setCmsState({ prop: 'isLoadingCmsBlock', value: true }));
  await dispatch(
    getCmsBlock(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCms - Error: ', response);
        }
        dispatch({ type: Types.GET_CMS_BLOCK_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetCms - Success: ', response);
        }
        dispatch({
          type: Types.GET_CMS_BLOCK_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setCmsState({ prop: 'isLoadingCmsBlock', value: false }));
};

export const setCmsState =
  ({ prop, value }) =>
  async dispatch => {
    dispatch({
      type: Types.SET_CMS_STATE,
      payload: { prop, value },
    });
  };
