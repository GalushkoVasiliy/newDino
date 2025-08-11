import Types from './Types';

const INITIAL_STATE = {
  dataPromotion: [],
  isLoadingPromotion: false,
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    case Types.CLEAR_DATA_PROMOTION:
      return { ...INITIAL_STATE };

    case Types.PROMOTION_SUCCESS:
      return { ...state, dataPromotion: action.payload};

    case Types.SET_LOADING_PROMOTION:
      return { ...state, isLoadingPromotion: action.payload};

    default:
      return state;
  }
};