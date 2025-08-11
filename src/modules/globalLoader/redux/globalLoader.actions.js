import { GlobalLoaderTypes } from './globalLoader.types';

export const showLoader = () => dispatch => {
  dispatch({ type: GlobalLoaderTypes.SHOW_LOADER });
};

export const hideLoader = () => dispatch => {
  dispatch({ type: GlobalLoaderTypes.HIDE_LOADER });
};
