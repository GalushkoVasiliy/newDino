import Types from './Types';

const INITIAL_STATE = {
  cardCVV: '',
  cardDefault: false,
  cardExpireDate: '',
  cardHolder: '',
  cardNumber: '',
  cardSelected: '',
  data: [],
  error: null,
  isLoading: false,
  code: '',
  initUrl: '',
  successUrl: '',
  failureUrl: ''
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_PAYMENT:
      return { ...INITIAL_STATE };

    case Types.CLEAR_NEW_DATA_PAYMENT:
      return { ...state,
        cardCVV:        '',
        cardDefault:    false,
        cardExpireDate: '',
        cardHolder:     '',
        cardNumber:     '',
        cardSelected:   ''
      };

    /** PAYMENT DATA **/
    case Types.GET_CUSTOMER_CARDS_FAILED:
      return { ...state };

    case Types.GET_CUSTOMER_CARDS_SUCCESS:
      return { ...state, data: action.payload.cards };

    case Types.GET_URL_CARD_SAVE_SUCCESS:

      return {
        ...state,
        code: action.payload.code,
        initUrl: action.payload.init_url,
        successUrl: action.payload.success_url,
        failureUrl: action.payload.failure_url
      };

    /** UPDATE STATE **/
    case Types.SET_LOADING_PAYMENT_DATA:
      return { ...state, isLoading: action.payload };

    case Types.SET_CUSTOMER_CARDS_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
