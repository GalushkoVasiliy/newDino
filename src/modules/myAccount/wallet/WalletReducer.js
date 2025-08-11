import CardDataForm from './components/CardDataForm';
import Types from './Types';

const INITIAL_STATE = {
  appliedCards: [],
  appliedCardsWithRestrictions: [],
  cardAmountToApply: '',
  cardId: '',
  cardName: '',
  cardNumber: '',
  cardTransactions: [],
  cardType: '',
  cardTypesData: [],
  cardsData: [],
  cardsWithRestrictions: [],
  checkoutInfo: '',
  error: [],
  isCardNumberFromScanning: false,
  isDinoBP: false,
  isLoading: false,
  isLoadingGetCardRestricts: false,
  isLoadingGetCards: false,
  isLoadingGetCardTypes: false,
  isLoadingGetCheckoutInfo: false,
  isLoadingGetOneTypeUserCards: false,
  isLoadingGetTransactions: false,
  isLoadingGetUserCardTypes: false,
  isLoadingPostAssignCard: false,
  isLoadingPostApplyCardAmount: false,
  isLoadingPostDelete: false,
  isLoadingPostRemoveCardAmount: false,
  isLoadingPostRemoveProducts: false,
  password: '',
  restrictedProductsData: [],
  totalDiscount: '',
  totalDiscountFormatted: '',
  userCards: [],
  userCardTypes: [],
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_WALLET_DATA:
      return { ...INITIAL_STATE };

    case Types.CLEAR_WALLET_CHECKOUT_DATA:
      return { ...state, checkoutInfo: '' };

    case Types.CLEAR_DATA_CARD_TYPE:
      return { ...state, cardType: '' };

    case Types.CLEAR_FORM_DATA:
      return {
        ...state,
        cardNumber: '',
        password: '',
        error: [],
        isCardNumberFromScanning: false,
      };

    /** WALLET DATA **/
    case Types.GET_WALLET_CARD_TRANSACTIONS_FAILED:
      return { ...state };

    case Types.GET_WALLET_CARD_TRANSACTIONS_SUCCESS:
      return {
        ...state,
        cardTransactions: [...state.cardTransactions, action.payload],
      };

    case Types.GET_WALLET_CARDS_FAILED:
      return { ...state };

    case Types.GET_WALLET_CARDS_SUCCESS:
      return { ...state, userCards: action.payload.items };

    case Types.GET_WALLET_CARDS_WITH_RESTRICTIONS_SUCCESS:
      return { ...state, cardsWithRestrictions: action.payload.items };

    case Types.GET_WALLET_ONE_TYPE_USER_CARDS_FAILED:
      return { ...state };

    case Types.GET_WALLET_ONE_TYPE_USER_CARDS_SUCCESS:
      return { ...state, cardsData: action.payload.items };

    case Types.GET_WALLET_CARD_TYPES_FAILED:
      return { ...state };

    case Types.GET_WALLET_CARD_TYPES_SUCCESS:
      return { ...state, cardTypesData: action.payload.items };

    case Types.GET_WALLET_CHECKOUT_INFO_SUCCESS:
      return {
        ...state,
        checkoutInfo: action.payload,
        appliedCards: action.payload.applied_cards,
        appliedCardsWithRestrictions: action.payload.card_restrictions,
        totalDiscount: action.payload.total_discount,
        totalDiscountFormatted: action.payload.total_discount_formatted,
      };

    case Types.GET_WALLET_USER_CARD_TYPES_FAILED:
      return { ...state };

    case Types.GET_WALLET_USER_CARD_TYPES_SUCCESS:
      return { ...state, userCardTypes: action.payload.items };

    case Types.POST_WALLET_ASSIGN_CARD_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_WALLET_ASSIGN_CARD_SUCCESS:
      return { ...state };

    case Types.POST_WALLET_APPLY_CARD_AMOUNT_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_WALLET_APPLY_CARD_AMOUNT_SUCCESS:
      return { ...state };

    /** UPDATE STATE **/
    case Types.SET_WALLET_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_GET_WALLET_CARDS_TYPES:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_GET_WALLET_ONE_TYPE_USER_CARDS:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_GET_WALLET_CARD_TRANSACTIONS:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_POST_ASSIGN_CARD:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
