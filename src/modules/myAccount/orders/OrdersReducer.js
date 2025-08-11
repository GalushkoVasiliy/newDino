import Types from './Types';
import {getOrderId} from './OrdersActions';

const INITIAL_STATE = {
  orders: [],
  order: [],
  orderId: '',
  orderInfo: '',
  incrementId: '',
  isLoading: false,
  isLoadingCancel: false,
  isLoadingOrder: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {
    
    case Types.CLEAR_DATA_ORDERS:
      return { ...INITIAL_STATE };

    /** ORDERS **/
    case Types.GET_CUSTOMER_ORDERS_FAILED:
      return { ...state };

    case Types.GET_CUSTOMER_ORDER_SUCCESS:
      return { ...state, order: action.payload };

    case Types.GET_CUSTOMER_ORDERS_SUCCESS:
      let orderSelect = '';
      if (state.orderId !== ''){
        action.payload.orders.find((order) => {
          if (getOrderId(order) === state.orderId){
            return orderSelect = order
          }
        })
      }

      return {
        ...state,
        orders: action.payload.orders.sort((a, b) => { //orders sorts by date
          let aDate = a.created_at.substring(0, a.created_at.search(" ")).split('/').reverse().join('');
          let bDate = b.created_at.substring(0, b.created_at.search(" ")).split('/').reverse().join('');
          if (aDate === bDate ) {
            aDate = a.created_at.substring(a.created_at.search(" ") + 1, a.created_at.length).split(':').join('');
            bDate = b.created_at.substring(b.created_at.search(" ") + 1, a.created_at.length).split(':').join('');
            return aDate < bDate ? 1 : aDate > bDate ? -1 : 0;
          }
          return aDate < bDate ? 1 : aDate > bDate ? -1 : 0;
        }),
        order: orderSelect
      };

    case Types.GET_CUSTOMER_ORDER_SUCCESS:
      return { ...state, order: action.payload };

    case Types.GET_ORDER_INFO_SUCCESS:
      return { ...state, orderInfo: action.payload };

    /** UPDATE STATE **/
    case Types.SET_LOADING_ORDERS:
      return { ...state, isLoading: action.payload };

    case Types.SET_ORDERS_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
}