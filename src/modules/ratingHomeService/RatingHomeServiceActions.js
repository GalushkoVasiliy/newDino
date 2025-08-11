import * as Types from './Types';
import {getShippingRating, getShippingRatingResult, postShippingRating} from '../../services/api/API';
import {getJsonQuestionResults, updateSelectShopRated} from '../rating/RatingActions';
import Tags from '../../services/api/Tags';
import {strings} from '../../resources/locales/i18n';
import DialogManager from '../../utils/managers/DialogManager';
import {apiGetDigitalTicketById, getItemEntityId} from '../digitalTicket/DigitalTicketActions';
import moment from 'moment';
import Routing from '../../Routing';
import {getTicketIsTicket} from '../digitalTicket/managers/DigitalTicketManager';
import {apiGetCustomerOrder, getOrderId, getOrderIncrementId} from '../myAccount/orders/OrdersActions';
import FormValidationManager from "../../utils/managers/FormValidationManager";
import {RATING_HOME_SERVICE_FAILED} from "./Types";
import {analytics360} from "../../services/analytics/AnalyticsActions";
import TagsAnalytics from "../../services/analytics/TagsAnalytics";


export const apiGetShippingRating = (id, isTicket) => async(dispatch) => {

  dispatch(setStateRatingHomeService({prop: 'isLoading', value: true}));
  await dispatch(getShippingRating(
    id, isTicket,
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingRating - Error: ', response);
      dispatch({ type: Types.RATING_HOME_SERVICE_FAILED });
      //dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingRating - Success: ', response);
      dispatch({
        type: Types.RATING_HOME_SERVICE_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setStateRatingHomeService({prop: 'isLoading', value: false}));
};


export const apiPostShippingRating = (props, id, isTicket) => async(dispatch) => {

  // --- 1. Validate form
  const error = await FormValidationManager.formRatingHomeService(props);
  if (error.includes(true)) {
    return dispatch({
      type: Types.RATING_HOME_SERVICE_FAILED,
      payload: error
    });
  }

  dispatch({
    type: Types.RATING_HOME_SERVICE_FAILED,
    payload: null
  });

  const questionResults = getJsonQuestionResults(props);

  dispatch(setStateRatingHomeService({prop: 'isLoadingButton', value: true}));
  await dispatch(postShippingRating(
    id, isTicket, questionResults,
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingRating - Error: ', response);
      dispatch({ type: Types.RATING_HOME_SERVICE_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingRating - Success: ', response);
      dispatch(apiResponseSuccess(tag, response, props));
      dispatch(analytics360({tag: TagsAnalytics.AnalyticsEventHomeDeliveryRating, rating: id}));
    }
  ));
  dispatch(setStateRatingHomeService({prop: 'isLoadingButton', value: false}));
};


export const apiGetShippingRatingResult = (id, isTicket) => async(dispatch) => {

  dispatch(setStateRatingHomeService({prop: 'isLoading', value: true}));
  await dispatch(getShippingRatingResult(
    id, isTicket,
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingRatingResult - Error: ', response);
      dispatch({ type: Types.RATING_HOME_SERVICE_RESULT_FAILED });
      //dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetShippingRatingResult - Success: ', response);
      dispatch({
        type: Types.RATING_HOME_SERVICE_RESULT_SUCCESS,
        payload: response
      });
      dispatch(analytics360({tag: TagsAnalytics.AnalyticsEventHomeDeliveryView, rating: id}));
    }
  ));
  dispatch(setStateRatingHomeService({prop: 'isLoading', value: false}));
};

export const apiResponseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.POST_SHIPPING_RATING:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const apiResponseSuccess = (tag, response, props) => async(dispatch, getState) => {

  switch (tag) {
    case Tags.POST_SHIPPING_RATING:
      const {selectShop} = getState().DigitalTicketReducer
      let id;
      const isTicket = getTicketIsTicket(selectShop)
      id = isTicket ? getItemEntityId(selectShop) : getOrderIncrementId(selectShop);

      if (isTicket) {
        dispatch(apiGetDigitalTicketById(id, isTicket))
      } else {
        dispatch(apiGetCustomerOrder({incrementId: id}));
      }
      Routing.route(Routing.ratingHomeServiceResult, {type: 'replace'});
      break;
  }
};

export const clearDataRatingHomeService = () => ({
  type: Types.CLEAR_DATA_RATING_HOME_SERVICE,

});

export const setStateRatingHomeServiceArray = ({ prop, value, page }) => ({
  type: Types.SET_RATING_ARRAY_HOME_SERVICE_STATE,
  payload: { prop, value, page }
});


export const setStateRatingHomeService = ({ prop, value }) => ({
  type: Types.SET_RATING_HOME_SERVICE_STATE,
  payload: { prop, value }
});



