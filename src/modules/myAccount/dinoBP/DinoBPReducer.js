import * as Types from './Types';

const INITIAL_STATE = {
  cardNumber: '',
  dataCards: [],
  dataCardMovements: [],
  username: '',
  password: '',
  error: null,
  isLoadingDinoBP: false,
  isLoadingDinoBPCheckBox: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_DINO_BP:
      return { ...INITIAL_STATE, dataCards: state.dataCards };


    /** CARDS **/
    case Types.DINO_BP_CARDS_FAILED:
      return { ...state };

    case Types.DINO_BP_CARDS_SUCCESS:
      return { ...state, dataCards: action.payload.bp_cards };


    /** CARD MOVEMENTS **/
    case Types.DINO_BP_MOVEMENTS_FAILED:
      return { ...state, error: action.payload };

    case Types.DINO_BP_MOVEMENTS_SUCCESS:
      return { ...state, dataCardMovements: action.payload.bp_card_movements };


    /** LOGIN **/
    case Types.DINO_BP_LOGIN_FAILED:
      return { ...state, error: action.payload };

    case Types.DINO_BP_LOGIN_SUCCESS:
      return { ...state };


    /** UPDATE STATE **/
    case Types.SET_LOADING_DINO_BP:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_DATA_DINO_BP_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}