import Types from './Types';

const INITIAL_STATE = {
  idSelect: 0,
  isLoadingPublitasBrochures: false,
  publitasBrouchures: { brochures: [] },
  error: null,
  currentPublitasBrochure: {
    view: '',
    title: '',
  },
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case Types.SET_BROCHURE_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_PUBLITAS_BROCHURES_IS_LOADING:
      return { ...state, isLoadingPublitasBrochures: action.payload };
    case Types.GET_PUBLITAS_BROCHURE_SUCCESS:
      return { ...state, publitasBrouchures: action.payload };
    case Types.GET_PUBLITAS_BROCHURE_FAILED:
      return { ...state, error: action.payload };
    case Types.CLEAR_PUBLITAS_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};
