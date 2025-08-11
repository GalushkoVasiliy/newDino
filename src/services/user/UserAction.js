import Types from './Types';
import AccessDataTypes from '../../modules/myAccount/accessData/Types';
import AddressTypes from '../../modules/myAccount/addresses/Types';
import PaymentDataTypes from '../../modules/myAccount/paymentData/Types';
import OrderTypes from '../../modules/myAccount/orders/Types';
import ListTypes from '../../modules/myAccount/lists/Types';
import LoginTypes from '../../modules/login/Types';
import FastPassTypes from '../../modules/fastPass/Types';
import ExtraInfoTypes from '../../services/userExtraInfo/Types';
import TrackingDeliveryType from '../../modules/trackingDelivery/Types';
import {CLEAR_DATA_DIGITAL_TICKET} from '../../modules/digitalTicket/Types';
import AlertsTypes from '../../modules/myAccount/alerts/Types';

// Actions
import {clearDataCart} from 'modules/cart/CartActions';
import {clearDataCheckout} from 'modules/checkout/CheckoutAction';
import {timeCancel} from 'modules/scheduleReservation/ScheduleReservationAction';
import {apiPostCustomerPushNotification} from '../app/AppActions';

// Resources
import Routing from 'Routing';
import {setCurrentShop} from '../../modules/shopHome/ShopHomeActions';
import AlertsManager from '../../modules/myAccount/alerts/managers/AlertsManager';
import {clearWalletData} from '../../modules/myAccount/wallet/WalletActions';
import {clearDataModalAlerts} from "../../modules/modalAlerts/ModalAlertsActions";

export const setUserAccessToken = (accessToken) => async(dispatch) => {
  dispatch({
    type: Types.SET_USER_ACCESS_TOKEN,
    payload: { accessToken }
  });
};

export const setUserData = (props) => async(dispatch) => {
  dispatch({
    type: Types.SET_USER_DATA,
    payload: { props }
  });
};

export const setUserDataProps = ({ prop, value }) => ({
  type: Types.SET_USER_DATA_PROPS,
  payload: { prop, value }
});

export const setUserLogout = () => async(dispatch, getState) => {
  const { phoneId, tokenPush } = getState().AppReducer;
  dispatch(apiPostCustomerPushNotification(phoneId, tokenPush));
  dispatch(clearDataCart());
  dispatch(clearDataCheckout());
  dispatch(timeCancel(getState().ScheduleReservationReducer.idInterval));

  dispatch(clearWalletData());
  dispatch({ type: Types.SET_USER_LOGOUT });
  dispatch({ type: ExtraInfoTypes.CLEAR_DATA_EXTRA_INFO });
  dispatch({ type: AccessDataTypes.CLEAR_ACCESS_DATA });
  dispatch({ type: AddressTypes.CLEAR_DATA_ADDRESS });
  dispatch({ type: PaymentDataTypes.CLEAR_NEW_DATA_PAYMENT });
  dispatch({ type: OrderTypes.CLEAR_DATA_ORDERS });
  dispatch({ type: ListTypes.CLEAR_DATA_LIST });
  dispatch({ type: LoginTypes.CLEAR_DATA_LOGIN });
  dispatch({ type: LoginTypes.CLEAR_DATA_REGISTER });
  dispatch({ type: FastPassTypes.CLEAR_DATA_FAST_PASS });
  dispatch(setCurrentShop(null));
  dispatch({ type: ExtraInfoTypes.CLEAR_DATA_EXTRA_INFO });
  dispatch({ type: CLEAR_DATA_DIGITAL_TICKET });
  dispatch({ type: AlertsTypes.CLEAR_DATA_ALERTS });
  dispatch({ type: TrackingDeliveryType.CLEAR_DATA_TRACKING_DELIVERY });
  dispatch(clearDataModalAlerts());


  return Routing.route(Routing.drawer, { type: 'reset' });

};

export const setUserStoreCode = (storeCode) => async(dispatch) => {
  dispatch({
    type: Types.SET_USER_STORE_CODE,
    payload: { storeCode }
  });
};
