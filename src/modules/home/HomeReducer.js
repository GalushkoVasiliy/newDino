import Types from "./Types";

const INITIAL_STATE = {
  data: [],
  error: '',
  isLoading: false,
  loadApiHomes: true,
  loadApiCart: true
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** GET HOMES **/
    case Types.CLEAR_DATA_HOMES:
      return { ...INITIAL_STATE };

    /** GET HOMES **/
    case Types.GET_HOMES_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_HOMES_START:
      return { ...state, error: '' };

    case Types.GET_HOMES_SUCCESS:
      return {
        ...state,
        data: action.payload.homes.sort( (a, b) => a.position - b.position) // Sort by position (ASC)
      };


    /** UPDATE STATE **/
    case Types.SET_LOADING_HOMES:
      return { ...state, isLoading: action.payload };

    case Types.SET_DATA_HOME:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}
