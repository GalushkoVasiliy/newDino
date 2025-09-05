import Types from './Types';

const INITIAL_STATE = {
  dataCategories: [],
  dataProducts: [],
  dataSuggestions:[],
  isLoading: false,
  searchPerformed: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    case Types.CLEAR_DATA_SEARCH:
      return { ...state, ...INITIAL_STATE};

    /** SEARCH **/
    case Types.GET_SEARCH_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_SEARCH_START:
      return { ...state, searchPerformed: true};

    case Types.GET_SEARCH_SUCCESS:
      console.log('=== SearchReducer GET_SEARCH_SUCCESS ===');
      console.log('action.payload:', action.payload);
      console.log('action.payload.products:', action.payload.products);
      console.log('action.payload.products.length:', action.payload.products ? action.payload.products.length : 'undefined');
      return {
        ...state,
        dataCategories: action.payload.categories,
        dataProducts: action.payload.products,
        dataSuggestions: action.payload.suggestions,
      };

    /** UPDATE STATE **/
    case Types.SET_LOADING_SEARCH:
      return { ...state, isLoading: action.payload };


    default:
      return state;
  }
};