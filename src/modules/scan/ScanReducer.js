import Types from './Types';

const INITIAL_STATE = {
  scanRecentData: [],
  error: '',
  isLoading: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** SCAN **/
    case Types.GET_SCAN_SUCCESS:
      const productId = action.payload && action.payload.product_id ? action.payload.product_id : null;
      let newArray    = [...state.scanRecentData];

      newArray.map((item, index) => {
        if (item.product_id === productId) {  // Remove item if already exist into scanRecentData
          return [...newArray.splice(index, 1)];
        }
      });
      newArray.splice(0, 0, action.payload);  // Add new product scanned to the first position

      return { ...state, scanRecentData: newArray };


    /** UPDATE STATE **/
    case Types.SET_LOADING_SCAN:
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
}