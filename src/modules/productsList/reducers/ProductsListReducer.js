import Types from '../Types';

const INITIAL_STATE = {
  data: [],
  dataParent: [],
  dataSearchHistory: [],
  error: '',
  isLoading: false,
  searchRecommended: '',
  showSeeMore: false,
  lastSearch: '',
  reloadList: 0,
};

export default (state = INITIAL_STATE, action) => {
  let newItems;

  switch (action.type) {
    /** CLEAR DATA **/
    case Types.DELETE_DATA_PRODUCT_LIST:
      return {
        ...state,
        data: [],
        dataParent: [],
        showSeeMore: false,
        lastSearch: '',
        reloadList: 0,
      };

    case Types.DELETE_DATA_SEARCH_HISTORY:
      return { ...state, dataSearchHistory: [] };

    /** PRODUCT LIST **/
    case Types.GET_PRODUCT_LIST_SUCCESS:
      if (!action.payload.products) {
        return {
          ...state,
        };
      }

      newItems = action.payload.products.map(item => {
        return { ...item, loading: false };
      });
      let dataFilter = newItems.sort((a, b) => a.position - b.position); // Sort by position (ASC)

      return {
        ...state,
        data: dataFilter,
        dataParent: dataFilter,
        showSeeMore: action.payload.show_see_more
          ? action.payload.show_see_more
          : false,
      };

    /** UPDATE STATE **/
    case Types.SET_LOADING_ITEM_LIST:
      const newState = { ...state };
      newItems = newState.data.map(item => {
        return item.product_id === action.payload.productId
          ? { ...item, loading: action.payload.value }
          : item;
      });
      return { ...state, data: newItems };

    case Types.SET_DATA_PRODUCT_LIST:
      return {
        ...state,
        data: action.payload,
        reloadList: state.reloadList + 1,
      };

    case Types.SET_PRODUCT_LIST_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_PRODUCT_LIST:
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
};
