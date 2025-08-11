import * as Types from './Types';

const INITIAL_STATE = {
  cardNumber: '',
  dataGiftCards: [],
  dataGiftCardMovements: [],
  giftCardSelected: null,
  error: null,
  isLoading: false,
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_GIFT_CARD_ADD:
      return { ...state, cardNumber: '' };


    /** GIFT CARDS **/
    case Types.GIFT_CARDS_FAILED:
      return { ...state, error: action.payload };

    case Types.GIFT_CARDS_SUCCESS:
      return { ...state, dataGiftCards: action.payload.gift_cards };

    case Types.GIFT_CARD_ADD_FAILED:
      return { ...state, error: action.payload };

    case Types.GIFT_CARD_ADD_SUCCESS:
      return { ...state };

    case Types.GIFT_CARD_MOVEMENTS_FAILED:
      return { ...state, error: action.payload };

    case Types.GIFT_CARD_MOVEMENTS_SUCCESS:
      return { ...state, dataGiftCardMovements: action.payload.movements };


    /** UPDATE STATE **/
    case Types.SET_LOADING_GIFT_CARD:
      return { ...state, isLoading: action.payload };

    case Types.SET_STATE_GIFT_CARD:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}