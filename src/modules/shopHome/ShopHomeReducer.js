import * as Types from './Types';

const INITIAL_STATE = {
  shop: null
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** SHOP **/
    case Types.SET_SHOP:
      return { ...state, shop: action.payload };

    default:
      return state;
  }
}