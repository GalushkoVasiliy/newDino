import Types, { COUPONS_TYPES, PropTypeByCoupon } from './Types.js';

// Actions
import { apiGetCart } from '../../cart/CartActions.js';

// Managers

// Resources
import DialogManager from '../../../utils/managers/DialogManager.js';
import FormValidationManager from '../../../utils/managers/FormValidationManager';
import Routing from '../../../Routing.js';
import Tags from '../../../services/api/Tags.js';

// Services
import {
  getCoupons,
  postActivateCoupon,
  postAssignCoupon,
} from '../../../services/api/API';
import { returnCurrentCouponsData } from './utils/index.js';

export const apiGetCoupons =
  (used, checkout = false) =>
  async (dispatch, useState) => {
    const isLoadingGetCoupons = used
      ? 'isLoadingGetDisableCoupons'
      : 'isLoadingGetActiveCoupons';
    dispatch(setCouponsState({ prop: isLoadingGetCoupons, value: true }));
    await dispatch(
      getCoupons(
        used,
        checkout,
        { hasParam: false, value: false },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetWalletCardTypes - Error: ', response);
          }
          dispatch({ type: Types.GET_COUPONS_FAILED });
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetWalletCardTypes - Success: ', response);
          }
          dispatch({
            type: Types.GET_COUPONS_SUCCESS,
            payload: { response, used },
          });
        },
      ),
    );
    dispatch(setCouponsState({ prop: isLoadingGetCoupons, value: false }));
  };

export const apiGetAppliedCoupons =
  (applied, checkout = true) =>
  async dispatch => {
    dispatch(setCouponsState({ prop: 'error', value: [] }));
    dispatch(setLoadingAppliedOrNot({ value: true, applied }));

    await dispatch(
      getCoupons(
        false,
        checkout,
        { hasParam: true, value: applied },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetWalletCardTypes - Error: ', response);
          }
          dispatch({
            type: applied
              ? Types.GET_APPLIED_COUPONS_FAILED
              : Types.GET_NOT_APPLIED_COUPONS_FAILED,
          });
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetWalletCardTypes - Success: ', response);
          }
          dispatch({
            type: applied
              ? Types.GET_APPLIED_COUPONS_SUCCESS
              : Types.GET_NOT_APPLIED_COUPONS_SUCCESS,
            payload: { response },
          });
        },
      ),
    );

    dispatch(setLoadingAppliedOrNot({ value: false, applied }));
  };

export const apiPostCouponsActivateCoupon =
  (couponNumber, couponActivateStatus, couponsType = COUPONS_TYPES.ACTIVE) =>
  async dispatch => {
    dispatch(
      setCouponsState({ prop: 'isLoadingPostActivateCoupon', value: true }),
    );
    await dispatch(
      postActivateCoupon(
        couponNumber,
        couponActivateStatus,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCouponsActivateCoupon - Error: ', response);
          }
          dispatch({ type: Types.POST_COUPONS_ACTIVATE_FAILED });
          dispatch(
            setActiveCoupon({
              couponNumber,
              activateStatus: false,
              couponsType,
            }),
          );
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPostCouponsActivateCoupon - Success: ', response);
          }
          dispatch({ type: Types.POST_COUPONS_ACTIVATE_SUCCESS });
          dispatch(
            apiResponseSuccess(tag, response, {
              couponNumber,
              couponsType,
            }),
          );
        },
      ),
    );
    dispatch(
      setCouponsState({ prop: 'isLoadingPostAssignCoupon', value: false }),
    );
  };

export const apiPostCouponsAssignCoupon = () => async (dispatch, useState) => {
  const { couponNumber } = useState().CouponsReducer;

  // --- 1. Validate form
  const error = await FormValidationManager.formAddCoupon({ couponNumber });
  if (error !== null) {
    return dispatch({
      type: Types.POST_COUPONS_ASSIGN_FAILED,
      payload: error,
    });
  }
  dispatch(setCouponsState({ prop: 'error', value: [] }));

  // -- 2. Request
  dispatch(setCouponsState({ prop: 'isLoadingPostAssignCoupon', value: true }));
  await dispatch(
    postAssignCoupon(
      couponNumber,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCouponsAssignCoupon - Error: ', response);
        }
        dispatch({ type: Types.POST_COUPONS_ASSIGN_FAILED });
        // dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiPostCouponsAssignCoupon - Success: ', response);
        }
        dispatch({ type: Types.POST_COUPONS_ASSIGN_SUCCESS });
        dispatch(apiResponseSuccess(tag, response));
      },
    ),
  );
  dispatch(
    setCouponsState({ prop: 'isLoadingPostAssignCoupon', value: false }),
  );
};

export const clearCouponFormData = () => async dispatch => {
  dispatch({ type: Types.CLEAR_COUPON_FORM });
};

export const apiResponseSuccess =
  (tag, response, props) => async (dispatch, getState) => {
    const { code, message } = response;

    if (code === '-1' && message) {
      DialogManager.singleAlert(message);

      if (Tags.POST_ACTIVE_COUPON) {
        const { couponNumber, couponsType = COUPONS_TYPES.ACTIVE } = props;
        dispatch(
          setActiveCoupon({
            couponNumber,
            activateStatus: false,
            couponsType,
          }),
        );
      }

      return;
    }

    if (code === '0' && tag === Tags.POST_ASSIGN_COUPON) {
      const { accessToken, storeCode } = getState().UserReducer;
      const { fromCheckout } = getState().CouponsReducer;
      await dispatch(apiGetCart({ accessToken, storeCode }));
      fromCheckout && (await dispatch(apiGetAppliedCoupons(true, true)));
      fromCheckout && (await dispatch(apiGetAppliedCoupons(false, true)));
      Routing.route(Routing.myAccountCouponsAddCouponSuccess);
    }

    if (code === '0' && tag === Tags.POST_ACTIVE_COUPON) {
      const { accessToken, storeCode } = getState().UserReducer;
      dispatch(apiGetCart({ accessToken, storeCode }));
    }
  };

export const setActiveCoupon =
  ({ couponNumber, activateStatus, couponsType = COUPONS_TYPES.ACTIVE }) =>
  async (dispatch, getState) => {
    if (!couponNumber || !couponsType) {
      return;
    }

    const { couponsActiveData, couponsApplied, couponsNotApplied } =
      getState().CouponsReducer;

    const currentCouponArray = returnCurrentCouponsData({
      couponsActiveData,
      couponsApplied,
      couponsNotApplied,
      couponsType,
    });

    const couponsDataCopy = [...currentCouponArray];

    if (couponsDataCopy?.length) {
      couponsDataCopy?.map(coupon => {
        if (coupon?.coupon_code === couponNumber) {
          coupon.manual_selection = activateStatus;
        }
        return coupon;
      });
      dispatch(
        setCouponsState({
          prop: PropTypeByCoupon[couponsType],
          value: couponsDataCopy,
        }),
      );
    }
  };

export const setCouponsState = ({ prop, value }) => ({
  type: Types.SET_COUPONS_STATE,
  payload: { prop, value },
});

export const setLoadingAppliedOrNot =
  ({ value, applied }) =>
  async dispatch => {
    dispatch(
      setCouponsState({
        prop: applied
          ? 'isLoadingGetAppliedCoupons'
          : 'isLoadingGetNotAppliedCoupons',
        value,
      }),
    );
  };
