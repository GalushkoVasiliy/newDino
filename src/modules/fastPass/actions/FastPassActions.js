import Types from '../Types';
import {
  delFastPassBook,
  getFastPassAffluence,
  getFastPassBook,
  getFastPassTimeslots,
  postFastPassBook
} from '../../../services/api/API';
import FormValidationManager from '../../../utils/managers/FormValidationManager';
import DialogManager from '../../../utils/managers/DialogManager';
import {strings} from '../../../resources/locales/i18n';
import Routing from '../../../Routing';
import Analytics from '../../../services/analytics/Analytics';
import FastPassManager from '../FastPassManager';
import Tags from '../../../services/api/Tags';

export const apiGetFastPassAffluence = (props) => async(dispatch) => {
  dispatch(setFastPassState({ prop: 'isLoadingFastPassAffluence', value: true }));
  await dispatch(getFastPassAffluence(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassAffluence - Error: ', response);
      dispatch({ type: Types.GET_FAST_PASS_AFFLUENCE_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassAffluence - Success: ', response);
      dispatch({
        type: Types.GET_FAST_PASS_AFFLUENCE_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setFastPassState({ prop: 'isLoadingFastPassAffluence', value: false }));
};

export const apiGetFastPassBook = (props, cancelCallbackError) => async(dispatch) => {
  dispatch(setFastPassState({ prop: 'isLoadingFastPass', value: true }));
  await dispatch(getFastPassBook(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassBook - Error: ', response);
      if(cancelCallbackError){
        dispatch(responseError(tag,response))
      }
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassBook - Success: ', response);
      dispatch({
        type: Types.GET_FAST_PASS_BOOK_SUCCESS,
        payload: response
      });
      dispatch(responseResult(tag,response));
    }
  ));
  dispatch(setFastPassState({ prop: 'isLoadingFastPass', value: false }));
};

export const apiGetFastPassTimeslots = (props) => async(dispatch) => {
  dispatch(setFastPassState({ prop: 'isLoadingFastPassTimeslots', value: true }));
  await dispatch(getFastPassTimeslots(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassTimesLots - Error: ', response);
      dispatch({ type: Types.GET_FAST_PASS_TIMESLOTS_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassTimesLots - Success: ', response);
      dispatch({
        type: Types.GET_FAST_PASS_TIMESLOTS_SUCCESS,
        payload: response
      });
    }
  ));
  dispatch(setFastPassState({ prop: 'isLoadingFastPassTimeslots', value: false }));
};

export const apiDetFastPassBook = (props) => async(dispatch, getState) => {
  // --- 2. Request
  dispatch(setFastPassState({ prop: 'isLoadingDelFastPassBook', value: true }));

  await dispatch(delFastPassBook(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassBook - Error: ', response);
      dispatch({ type: Types.POST_FAST_PASS_BOOK_FAILED });

      dispatch(responseError(tag, response))
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassBook - Success: ', response);
      dispatch(responseResult(tag, response))
      DialogManager.singleAlert(response.message);
      Routing.pop()

    }
  ));

  dispatch(setFastPassState({ prop: 'isLoadingDelFastPassBook', value: false }));

};


export const apiPostFastPassBook = () => async(dispatch, getState) => {
  const shopSelect      = getState().ShopHomeReducer.shop;
  const schedulePeople  = getState().FastPassReducer.schedulePeople;
  const scheduleHours   = getState().FastPassReducer.scheduleHours;
  const accessToken     = getState().UserReducer.accessToken;
  const storeCode       = getState().UserReducer.storeCode;

  const props = { shopSelect, schedulePeople, scheduleHours, accessToken, storeCode  }

  // --- 1. Validate form
  const error = await FormValidationManager.formFastPass(props);

  if (error !== null) {
    return DialogManager.singleAlert(strings("fastPass.error.nullReservation"))
  }

  // --- 2. Request
  dispatch(setFastPassState({ prop: 'isLoadingPostFastPassBook', value: true }));

  await dispatch(postFastPassBook(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassBook - Error: ', response);
      dispatch({ type: Types.POST_FAST_PASS_BOOK_FAILED });

      dispatch(responseError(tag, response))
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetFastPassBook - Success: ', response);
      dispatch({
        type: Types.POST_FAST_PASS_BOOK_SUCCESS,
        payload: response
      });

      let endTime   = FastPassManager.getEndTime(scheduleHours)
      let startTime = FastPassManager.getStartTime(scheduleHours)
      Analytics.logEventViewFastPass(shopSelect.name,`${startTime} ${endTime}`, schedulePeople );
      Routing.route(Routing.fastPassQR, {type: "replace"})
      dispatch(responseResult(tag, response))
    }
  ));

  dispatch(setFastPassState({ prop: 'isLoadingPostFastPassBook', value: false }));
};

export const clearFastPass = () => async(dispatch) => {
  dispatch({
    type: Types.CLEAR_DATA_FAST_PASS,
  })
};

export const setFastPassState = ({ prop, value }) => async(dispatch) => {
  dispatch({
    type: Types.SET_FAST_PASS_STATE,
    payload: {prop, value}
  })
};


export const responseError = (tag, response) => async(dispatch, getState) => {
  const { code, message, status } = response;
  const { cant_book_message } = getState().AppReducer.fastPass;

  if (status && (status === 401 || status === 500))
    return;

  let msg = strings('error.server400');

  switch (tag) {
    case Tags.GET_FAST_PASS_BOOK:
      const idInterval = getState().FastPassReducer.idInterval
      if(idInterval) {
        clearInterval(idInterval);
        if(Routing.currentScene() === Routing.fastPassQR){
          dispatch({type: Types.DEL_FAST_PASS_BOOK_SUCCESS});
          return Routing.pop()
        }
      }
      dispatch({ type: Types.GET_FAST_PASS_BOOK_FAILED });
      break;

    case Tags.POST_FAST_PASS_BOOK:
      if (cant_book_message) {
        msg = cant_book_message;
      }
      DialogManager.singleAlert(msg);
      break;

    case Tags.DEL_FAST_PASS:

      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseResult = (tag, response) => async(dispatch, getState) => {
  const idInterval = getState().FastPassReducer.idInterval
  const timeCron = getState().AppReducer.fastPass.check_time

  const {storeCode, accessToken} = getState().UserReducer

  switch (tag) {
    case Tags.GET_FAST_PASS_BOOK:
    case Tags.POST_FAST_PASS_BOOK:
      if (!idInterval && timeCron){
        let newIdInterval = setInterval(() => dispatch(apiGetFastPassBook({storeCode, accessToken}, true)),timeCron);
        dispatch(setFastPassState({ prop: "idInterval", value: newIdInterval }))
      }
    break;

    case Tags.DEL_FAST_PASS:
      clearInterval(idInterval);
      dispatch({
        type: Types.DEL_FAST_PASS_BOOK_SUCCESS,
      });
    break;
  }
}
