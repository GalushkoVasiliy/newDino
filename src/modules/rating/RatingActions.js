import * as Types from './Types';
import {UPDATE_RATED} from "../digitalTicket/Types";

// Managers
import * as RatingManager from 'modules/rating/managers/RatingManager';
import * as FormValidationManager from './managers/FormValidationManager';

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import {getRatingPurchase, postRatingPurchase} from 'services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import {apiGetDigitalTicketById, getItemEntityId} from "../digitalTicket/DigitalTicketActions";
import {getRatingResult} from '../../services/api/API';
import moment from 'moment';
import {analytics360} from "../../services/analytics/AnalyticsActions";
import TagsAnalytics from "../../services/analytics/TagsAnalytics";


export const apiGetRatingPurchase = (props, entityId) => async(dispatch) => {

  dispatch(setLoadingState('isLoading', true));
  await dispatch(getRatingPurchase(
    props, entityId,
    (tag, response) => {
      if (__DEV__) console.log('apiGetRating - Error: ', response);
      dispatch({ type: Types.RATING_DATA_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetRating - Success: ', response);
      dispatch({
        type: Types.RATING_DATA_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setLoadingState('isLoading', false));
};

export const apiGetRatingResult = (props, ticketId) => async(dispatch) => {

  dispatch(setLoadingState('isLoading', true));
  await dispatch(getRatingResult(
    props, ticketId,
    (tag, response) => {
      if (__DEV__) console.log('GetRatingResult - Error: ', response);
      dispatch({ type: Types.RATING_RESULT_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('GetRatingResult - Success: ', response);
      dispatch({
        type: Types.RATING_RESULT_SUCCESS,
        payload: response
      });

      dispatch(analytics360({tag: TagsAnalytics.AnalyticsEventPurchaseRatingView, rating: ticketId}));

    }
  ));
  dispatch(setLoadingState('isLoading', false));
};

export const apiPostRatingPurchase = (props, entityId) => async(dispatch) => {

  // --- 1. Validate form
  // const error = await FormValidationManager.formRatingPurchase(props);
  // if (error !== null) {
  //   return dispatch({
  //     type: Types.RATING_PURCHASE_FAILED,
  //     payload: error
  //   });
  // } else {
  //   dispatch(setStateRating({ prop: 'error', value: null }));
  // }

  // Get json array with result of the user rating
  const questionResults = getJsonQuestionResults(props);

  // -- 2. Request
  dispatch(setLoadingState('isLoadingButton', true));
  await dispatch(
    postRatingPurchase(
      props, entityId, questionResults,
      (tag, response) => {
        if (__DEV__) console.log('apiPostRequestInvoice - Error: ', response);
        dispatch({ type: Types.RATING_PURCHASE_FAILED });
        dispatch(apiResponseError(tag, response));
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostRequestInvoice - Success: ', response);
        dispatch({ type: Types.RATING_PURCHASE_SUCCESS });
        dispatch(apiResponseSuccess(tag, response, props));
        dispatch(analytics360({tag: TagsAnalytics.AnalyticsEventPurchaseRating, rating: entityId}));
      }
    )
  );
  dispatch(setLoadingState('isLoadingButton', false));
};

export const apiResponseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.POST_RATING_PURCHASE:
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
    case Tags.POST_RATING_PURCHASE:
      const {selectShop} = getState().DigitalTicketReducer
      const entityId = getItemEntityId(selectShop);
      const startOfMonth = moment().startOf('month').format('YYYY-MM-DD');
      const endOfMonth   = moment().endOf('month').format('YYYY-MM-DD');

      dispatch(updateSelectShopRated());
      //dispatch(apiGetPurchases(startOfMonth, endOfMonth));
      dispatch(apiGetDigitalTicketById(entityId))
      Routing.route(Routing.ratingResult, {type: 'replace'});
      break;
  }
};

export const checkErrorFormRating = (props, position) => async(dispatch) => {
  const error = await FormValidationManager.formRatingPurchase(props, position);

  if (error !== null) {
    return dispatch({
      type: Types.RATING_PURCHASE_FAILED,
      payload: error
    });
  }

  dispatch(setStateRating({ prop: 'error', value: null }));
};

export const clearDataRating = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_RATING });
};

export const getJsonQuestionResults = (props) => {
  const { checkBoxRate, comments, dataRating } = props;
  let result       = [],
      employeeId   = '',
      itemId       = '',
      itemQuestion = '',
      sectionId    = ''
  ;

  dataRating.map((item, index) => {
    itemId       = getItemId(item);
    itemQuestion = getItemQuestion(item);
    employeeId   = getItemEmployeeId(item);
    sectionId    = getItemSectionId(item);

    result.push({
      question_id:   itemId,
      question_text: itemQuestion,
      rate:          checkBoxRate && checkBoxRate[index] ? checkBoxRate[index] : '',
      comment:       comments && comments[index] ? comments[index] : '',
      employeeId:    employeeId,
      sectionId:     sectionId
    })
  });

  return result;
};

export const getItemAllowScore = (data) => {
  return RatingManager.getAllowScore(data);
};

export const getItemAllowTextAnswer = (data) => {
  return RatingManager.getAllowTextAnswer(data);
};

export const getItemId = (data) => {
  return RatingManager.getId(data);
};

export const getItemIcon = (data) => {
  return RatingManager.getIcon(data);
}

export const getItemComment = (data) => {
  return RatingManager.getComment(data);
};

export const getItemEmployeeId = (data) => {
  return RatingManager.getEmployeeId(data);
};

export const getItemEmployeeName = (data) => {
  return RatingManager.getEmployeeName(data);
};

export const getItemQuestionText = (data) => {
  return RatingManager.getQuestionText(data);
};

export const getItemImageEmployee = (data) => {
  return RatingManager.getImageEmployee(data);
};

export const getItemQuestion = (data) => {
  return RatingManager.getQuestion(data);
};

export const getItemSectionId = (data) => {
  return RatingManager.getSectionId(data);
};

export const getItemRate = (data) => {
  return RatingManager.getRate(data);
};

export const setLoadingState = (prop, value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_RATING,
    payload: {prop, value}
  })
};

export const setStateRating = ({ prop, value }) => ({
  type: Types.SET_RATING_STATE,
  payload: { prop, value }
});

export const setStateRatingArray = ({ prop, value, page }) => ({
  type: Types.SET_RATING_ARRAY_STATE,
  payload: { prop, value, page }
});

export const updateSelectShopRated = () => async(dispatch) => {
  dispatch({
    type: UPDATE_RATED
  })
};
