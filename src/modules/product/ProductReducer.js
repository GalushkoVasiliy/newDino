import Types from './Types';

const INITIAL_STATE = {
  data: null,
  dataCustomOptions: [],
  dataCustomOptionsValues: [],
  selected: '',
  quantityKgs: 0,
  quantityGrs: 150,
  quantityUn: 1,
  quantityKgsDefault: 0,
  quantityGrsDefault: 150,
  quantityUnDefault: 1,
  checkBoxUnits: false,
  checkBoxWeight: false,
  isLoading: false,
  productsInCart: [],
  customOptionsInCart: [],
  buttonActionText: '',
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_DATA_PRODUCT:
      return { ...state, ...INITIAL_STATE };

    /** PRODUCT **/
    case Types.PRODUCT_FAILED:
      return { ...state, error: action.payload };

    case Types.PRODUCT_SUCCESS:
      return { ...state, data: action.payload };

    /** UPDATE STATE **/
    case Types.SET_CUSTOM_OPTION_INIT:
      return {
        ...state,
        dataCustomOptions: action.payload,
        dataCustomOptionsValues: [
          ...Array(action.payload.length)
            .fill()
            .map((v, i) => ''),
        ], // Init array with N empty('') positions
      };

    case Types.SET_CUSTOM_OPTION_VALUE:
      const newArray = [...state.dataCustomOptionsValues];
      newArray.splice(action.payload.index, 1, action.payload.value); //Replace value into array
      return { ...state, dataCustomOptionsValues: newArray };

    case Types.SET_LOADING_PRODUCT:
      return { ...state, isLoading: action.payload };

    case Types.SET_PRODUCT_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_PRODUCT_DETAILS_STATE:
      return {
        ...state,
        data: { ...state.data, [action.payload.prop]: action.payload.value },
      };

    case Types.SET_QUANTITY_DEFAULT_STATE:
      return {
        ...state,
        quantityUn: action.payload.quantityUn,
        quantityUnDefault: action.payload.quantityUnDefault,
        quantityKgs: action.payload.quantityKgs,
        quantityGrs: action.payload.quantityGrs,
        quantityKgsDefault: action.payload.quantityKgsDefault,
        quantityGrsDefault: action.payload.quantityGrsDefault,
      };

    case Types.SET_PRODUCTS_IN_CART:
      return {
        ...state,
        productsInCart: action.payload.productsInCart,
        customOptionsInCart: action.payload.customOptionsInCart,
      };

    case Types.SET_BUTTON_ACTION_TEXT:
      return {
        ...state,
        buttonActionText: action.payload,
      };
    default:
      return state;
  }
};
