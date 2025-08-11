import { GlobalLoaderTypes } from './globalLoader.types';

const GLOBAL_LOADER_INIT_STATE = {
  isLoading: false,
};

export default (state = GLOBAL_LOADER_INIT_STATE, action) => {
  switch (action.type) {
    case GlobalLoaderTypes.SHOW_LOADER:
      return {
        ...state,
        isLoading: true,
      };
    case GlobalLoaderTypes.HIDE_LOADER: {
      return {
        ...state,
        isLoading: false,
      };
    }
    default:
      return state;
  }
};
