import Types from './Types';

const INITIAL_STATE = {
  /* `couponsActiveData` is an array in the state that holds data for active coupons. When the action
  `Types.GET_COUPONS_SUCCESS` is dispatched with `used` set to false, the data from the response
  items is stored in the `couponsActiveData` array in the state. This array likely contains
  information about active coupons that can be applied by the user. */
  couponsActiveData: [],
  couponsDisableData: [],
  couponsApplied: [],
  couponsNotApplied: [],
  couponNumber: '',
  error: [],
  isLoadingGetActiveCoupons: false,
  isLoadingGetDisableCoupons: false,
  isLoadingGetCoupons: false,
  isLoadingPostAssignCoupon: false,
  isLoadingGetAppliedCoupons: false,
  isLoadingGetNotAppliedCoupons: false,
  fromCheckout: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_COUPON_FORM:
      return {
        ...state,
        couponNumber: '',
        error: [],
        isLoadingPostAssignCoupon: false,
      };

    case Types.CLEAR_DATA_COUPONS:
      return { ...INITIAL_STATE };

    /** COUPONS DATA **/
    case Types.GET_COUPONS_FAILED:
      return { ...state };

    case Types.GET_COUPONS_SUCCESS:
      return {
        ...state,
        [action.payload.used ? 'couponsDisableData' : 'couponsActiveData']:
          action.payload.response.items,
      };

    case Types.GET_APPLIED_COUPONS_SUCCESS:
      return {
        ...state,
        couponsApplied: action.payload?.response?.items || [],
      };
    case Types.GET_APPLIED_COUPONS_FAILED:
      return { ...state };

    case Types.GET_NOT_APPLIED_COUPONS_SUCCESS:
      return {
        ...state,
        couponsNotApplied: action.payload?.response?.items || [],
      };
    case Types.GET_NOT_APPLIED_COUPONS_FAILED:
      return {
        ...state,
      };

    /** ASSIGN COUPON **/
    case Types.POST_COUPONS_ASSIGN_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_COUPONS_ASSIGN_SUCCESS:
      return { ...state };

    /** UPDATE STATE **/
    case Types.SET_COUPONS_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
