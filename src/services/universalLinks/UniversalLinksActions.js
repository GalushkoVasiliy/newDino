// Actions
import {set360StoreCode, userLocalized} from '../beacons/BeaconsActions';
import {getShopByOfflineStoreCode} from 'modules/shop/ShopActions';
import {getShopDinoTurnEnabled} from '../../modules/shopHome/ShopHomeActions';
import {getX360Enable} from '../../modules/shopHome/managers/ShopHomeManager';

// Resources
import Routing from 'Routing';
import {UniversalLinksManager} from './UniversalLinksManager';
import {
  apiGetDigitalTicketById,
  setDigitalTicketState,
  setShopSelected
} from '../../modules/digitalTicket/DigitalTicketActions';
import {apiGetCustomerOrder} from '../../modules/myAccount/orders/OrdersActions';
import {apiPostLoginToken} from "../../modules/login/actions/LoginActions";


export const getUniversalLink = (url) => async(dispatch, getState) => {

  const { data } = getState().ShopReducer;
  const params = getParametersUrl(url);
  const path = getViewUrl(url);


  if (path === UniversalLinksManager.DINO_TURN){
    const shop = getShopByOfflineStoreCode(params.offline_store_code, data);
    const x360Enable = getX360Enable(shop);
    const dinoTurn   = getShopDinoTurnEnabled(shop);

    if(x360Enable && dinoTurn){
      return dispatch(userLocalizatedUniversalLink(params.offline_store_code,true));
    }

    if(x360Enable){
      return dispatch(userLocalizatedUniversalLink(params.offline_store_code,false));
    }
  }

  if (path === UniversalLinksManager.RATE_SAD) {
    const { accessToken } = getState().UserReducer;
    const {id, type} = params;

    if (accessToken && accessToken.length > 0) {
      if (type === "1") {
        dispatch(setDigitalTicketState('idDigitalTicket', id))
        dispatch(apiGetDigitalTicketById(id))
        return Routing.route(Routing.digitalTicketGroup, {type: 'push'});
      }
      dispatch(apiGetCustomerOrder({...this.props, incrementId: id}))

      return Routing.route(Routing.ordersGroup, {type: 'push'});
    }
    return Routing.route(Routing.register);
  }

  if (path === UniversalLinksManager.HD_LOGIN){
    const {hash, user} = params;
    dispatch(apiPostLoginToken({hash, user}))

    return Routing.route(Routing.drawer);
  }
};

const userLocalizatedUniversalLink = (offlineStoreCode, goDinoTurn) => async(dispatch, ) => {
  dispatch(userLocalized());
  dispatch(set360StoreCode(offlineStoreCode));

  let IdInterval = setInterval(() => dispatch(routingUser(goDinoTurn, IdInterval)),500);
};

const routingUser = (goDinoTurn, IdInterval) => async(dispatch, getState) => {
  const { accessToken } = getState().UserReducer;
  const { appIsReady } = getState().AppReducer;

  if (!appIsReady){
    return;
  }
  clearInterval(IdInterval);

  if(!accessToken && !accessToken.length > 0){
    return Routing.route(Routing.authScene)
  }

  if(goDinoTurn){
    return Routing.route(Routing.dinoTurn);
  }

  return Routing.route(Routing.tabShop);
};


/** Private methods **/

const getParametersUrl = (url) => {

  let regex = /[?&]([^=#]+)=([^&#]*)/g, params = {}, match;
  while (match = regex.exec(url)) {
    params[match[1]] = match[2];
  }

  return params;
};

const getViewUrl= (url) => {
  const uriComponents = url.split('/');
  console.log("PASO1", uriComponents)
  return  uriComponents[3]
};
