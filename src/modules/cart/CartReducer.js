import Types from './Types';

const INITIAL_STATE = {
  cart: null,
  isLoading: false,
  loadApiCart: true,
  isLoadingCondtions: false,
  dinitosToRedeem: [],
  dinitosMissingToRedeem: [],
};

export default (state = INITIAL_STATE, action) => {
  let newState;
  let items;
  let newItems;

  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_DATA_CART:
      return { ...INITIAL_STATE };

    /** CART **/
    case Types.GET_CART_FAILED:
      return { ...state };

    case Types.GET_CART_SUCCESS:
      newItems = action.payload.items.map(item => {
        return { ...item, loading: false };
      });
      return { ...state, cart: { ...action.payload, items: newItems } };

    /** UPDATE STATE **/
    case Types.SET_LOADING_CART:
      return { ...state, isLoading: action.payload };
    case Types.SET_LOADING_CONDITIONS:
      return { ...state, isLoadingCondtions: action.payload };

    case Types.SET_LOADING_ITEM_CART:
      newState = { ...state };
      items =
        newState && newState.cart && newState.cart.items
          ? newState.cart.items
          : [];
      newItems = items.map(item => {
        return item.product_id === action.payload.productId
          ? { ...item, loading: action.payload.value }
          : item;
      });
      return { ...state, cart: { ...newState.cart, items: newItems } };

    case Types.SET_QUANTITY_STATE:
      newState = { ...state };
      items =
        newState && newState.cart && newState.cart.items
          ? newState.cart.items
          : [];
      newItems = items.map(item => {
        return item.product_id === action.payload.productId
          ? { ...item, qty: action.payload.quantity.toString() }
          : item;
      });

      return { ...state, cart: { ...newState.cart, items: newItems } };

    case Types.SET_CART_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
