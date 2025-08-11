import React  from 'react';
import {apiGetCustomerExtraInfo, apiPutCustomerExtraInfo} from '../../services/userExtraInfo/UserExtraInfoActions';
import Types from './Types';
import FormValidationManager from '../../utils/managers/FormValidationManager';
import DialogManager from '../../utils/managers/DialogManager';
import {strings} from '../../resources/locales/i18n';
import {postAnniversaryRasca} from '../../services/api/API';
import Tags from '../../services/api/Tags';
import Routing from '../../Routing';
import Analytics from '../../services/analytics/Analytics';
import AnniversaryManager from './AnniversaryManager';

export const apiPostAnniversaryRasca = () => async(dispatch, getState) => {
  const { anniversaryRascaCode } = getState().AnniversaryReducer
  const { accessToken, storeCode } = getState().UserReducer
  const { acceptAnniversary2020, dni, phone, idIslandSelect } = getState().UserExtraInfoReducer

  const props = {anniversaryRascaCode,accessToken, storeCode}

  // --- 1. Validate form
  const error = await FormValidationManager.formAnniversaryRasca({anniversaryRascaCode});

  if (error !== null) {
    return dispatch(setAnniversaryState({prop: 'errorRasca', value: error}));
  }

  dispatch(setAnniversaryState({prop: 'errorRasca', value: []}));


  if(!acceptAnniversary2020 || !dni || !phone || !idIslandSelect) {
    return Routing.route(Routing.anniversaryTerms)
  }

  // --- 2. Request
  dispatch(setAnniversaryState({ prop: 'isLoadingPostAnniversaryRasca', value: true }));

  await dispatch(postAnniversaryRasca(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostAnniversaryRasca - Error: ', response);
      dispatch({ type: Types.POST_ANNIVERSARY_RASCA_FAILED });
      dispatch(responseError(tag, response))
    },
    (tag, response) => {
      if (__DEV__) console.log('isLoadingPostAnniversaryRasca - Success: ', response);
      dispatch({
        type: Types.POST_ANNIVERSARY_RASCA_SUCCESS,
        payload: response
      });
      dispatch(responseSuccess(tag, response))
    }
  ));

  dispatch(setAnniversaryState({ prop: 'isLoadingPostAnniversaryRasca', value: false }));
};


export const apiPostAnniversaryTerns = (props) => async(dispatch) => {

  // --- 1. Validate form
  const error = await FormValidationManager.formAnniversaryTerns(props);

  if (error !== null) {
    return dispatch(setAnniversaryState({prop: 'error', value: error}));
  }

  dispatch(setAnniversaryState({prop: 'error', value: []}));

  // --- 2. Request
  dispatch(apiPutCustomerExtraInfo(
    props,
    () => dispatch(responseSuccess(Tags.PUT_CUSTOMER_EXTRA_INFO, {code: "0", message: ""}))
  ));
};


export const responseError = (tag, response) => async(dispatch, getState) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.POST_ANNIVERSARY_RASCA:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      //DialogManager.singleAlert(msg);

      const { anniversaryRascaCode } = getState().AnniversaryReducer;
      const { idIslandSelect } = getState().UserExtraInfoReducer;

      let nameIsland = await dispatch(getIslandName(idIslandSelect));
      await Analytics.AnalyticsEventTicketAnniversary2020KO(anniversaryRascaCode, nameIsland);

      dispatch(setAnniversaryState({prop: 'errorRasca', value: [{ key: 'anniversaryRascaCode', value: msg }]}));
      Routing.route(Routing.anniversaryOtherRasca, {type: "replace", showTitle: false})

      break;
  }
};

export const responseSuccess = (tag, response) => async(dispatch, getState) => {
  const { code, message } = response;


  switch (tag) {
    case Tags.POST_ANNIVERSARY_RASCA:
      const { anniversaryRascaCode } = getState().AnniversaryReducer;
      const { idIslandSelect } = getState().UserExtraInfoReducer;

      let nameIsland = await dispatch(getIslandName(idIslandSelect));
      await Analytics.AnalyticsEventTicketAnniversary2020OK(anniversaryRascaCode,nameIsland);

      dispatch(clearDataAnniversary());


      if (Routing.currentScene() !== Routing.anniversary){
        const { accessToken, storeCode } = getState().UserReducer;
        const props = { accessToken, storeCode }
        dispatch(apiGetCustomerExtraInfo(props))
      }

      Routing.route(Routing.anniversaryOtherRasca, {type: "replace", showTitle: true})
      break;

    case Tags.PUT_CUSTOMER_EXTRA_INFO:
      Routing.pop()
      dispatch(apiPostAnniversaryRasca())
  }
};

export const clearDataAnniversary = () => async(dispatch) => {
  dispatch({
    type: Types.CLEAR_DATA_ANNIVERSARY,
  })
};

export const clearDataFormAnniversary = () => async(dispatch) => {
  dispatch({
    type: Types.CLEAR_DATA_FORM_ANNIVERSARY,
  })
};

export const setAnniversaryState = ({ prop, value }) => async(dispatch) => {
  dispatch({
    type: Types.SET_ANNIVERSARY_STATE,
    payload: {prop, value}
  })
};


const getIslandName = (idIsland) => async(dispatch, getState) => {
  const {anniversary2020} = getState().AppReducer;
  const arrayIslands = AnniversaryManager.getIslands(anniversary2020)

  let islandName = "";

  if(idIsland !== "") {
    await arrayIslands.find((item)=> {
      if (item.value === idIsland ) {
        islandName = item.label
      }
    });
  }

  return islandName;
}
