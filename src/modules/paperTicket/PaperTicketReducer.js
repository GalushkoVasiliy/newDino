import * as Types from './Types';

const INITIAL_STATE = {
  dataPaperTickets: [],
  error: '',
  isLoading: false,
  isLoadingReOrder: false,
  showInfo: true,
  selectShop: null
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** DIGITAL TICKET **/
    case Types.GET_PAPER_TICKET_BY_ID_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_PAPER_TICKET_BY_ID_SUCCESS:
      return { ...state, dataPaperTickets: action.payload };

    /** UPDATE STATE **/
    case Types.SET_LOADING_PAPER_TICKET:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}