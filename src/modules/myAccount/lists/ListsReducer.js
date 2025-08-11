import Types from './Types';

const INITIAL_STATE = {
  dataList: [],
  dataListHD: [],
  emailToShare: '',
  error: null,
  isLoadingList: false,
  isLoadingListSubscribe: false,
  listName: '',
  listSelected: '',
  optionDaySelected: "0",
  optionSubscribeSelect: "0"
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    case Types.CLEAR_DATA_LIST:
      return { ...INITIAL_STATE };

    /** LISTS **/
    case Types.GET_LISTS_FAILED:
    case Types.GET_LISTS_HD_FAILED:
      return { ...state };

    case Types.GET_LISTS_SUCCESS:
      return { ...state, dataList: action.payload.wishlists };

    case Types.GET_LISTS_HD_SUCCESS:
      return { ...state, dataListHD: action.payload.wishlists };


    case Types.POST_LIST_CREATE_FAILED:
    case Types.POST_LIST_SHARE_FAILED:
    case Types.POST_LIST_SUBSCRIBE_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_LIST_CREATE_SUCCESS:
      return { ...state, listName: '' };

    case Types.POST_LIST_SHARE_SUCCESS:
      return { ...state, emailToShare: '' };

    case Types.POST_LIST_SUBSCRIBE_SUCCESS:
      return { ...state, optionDaySelected: "0", optionSubscribeSelect: "0" };

    /** UPDATE STATE **/
    case Types.SET_LOADING_LIST:
      return { ...state, isLoadingList: action.payload };

    case Types.SET_LOADING_LIST_SUBCRIBE:
      return { ...state, isLoadingListSubscribe: action.payload };

    case Types.SET_LIST_DATA_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_QUANTITY_STATE_LIST:
      const newState = {...state};
      let indexItem = 0;

      newState.dataList.find((list, index) => {
        if (list.wishlist_id === newState.listSelected){
          indexItem = index;
          return list;
        }
      });

      const newItems = newState.dataList[indexItem].items.map((item) => {
        return (item.product_id === action.payload.productId)
          ? { ...item, qty: action.payload.quantity.toString() }
          : item;
      });

      newState.dataList[indexItem].items = newItems;


      return { ...state, dataList: newState.dataList };


    default:
      return state;
  }
}