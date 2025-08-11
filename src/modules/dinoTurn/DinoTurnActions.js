import * as Types from './Types';

// Actions
import {getSectionId, getTurnUser, getTurnValue} from 'modules/dinoTurn/managers/DinoTurnManager';

// Resources
import {strings} from 'resources/locales/i18n';

// Services
import {getDinoTurn, postDinoTurn} from 'services/api/API';
import Tags from 'services/api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import {getDinoTurnUpdateFrequency} from 'services/app/AppActions';
import Routing from '../../Routing';
import {analytics360} from "../../services/analytics/AnalyticsActions";
import TagsAnalytics from "../../services/analytics/TagsAnalytics";


export const apiGetDinoTurn = () => async(dispatch, getState) => {

  dispatch(setLoadingState('isLoading', true));
  await dispatch(getDinoTurn(
    (tag, response) => {
      if (__DEV__) console.log('apiGetDinoTurn - Error: ', response);
      dispatch({ type: Types.GET_DINO_TURN_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetDinoTurn - Success: ', response);
      dispatch({
        type: Types.GET_DINO_TURN_SUCCESS,
        payload: response
      });

    }
  ));
  dispatch(setLoadingState('isLoading',false));
};

export const apiPostDinoTurn = (props) => async(dispatch) => {

  dispatch(setLoadingState('isLoadingButton',true));
  await dispatch(postDinoTurn(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostDinoTurn - Error: ', response);
      dispatch({ type: Types.POST_DINO_TURN_FAILED });
      dispatch(apiResponseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostDinoTurn - Success: ', response)

      const {section_id} = props
      dispatch(apiResponseSuccess(tag, response, props));

      if (response && response.dinoturns){
        let userTurnValue = '-1'
        response.dinoturns.map((item) => {
          if (item && item.section_id && item.section_id===section_id ){
            userTurnValue = item.user_turn_value
          }
        })

        if (userTurnValue !== '-1'){
          dispatch(analytics360({tag: TagsAnalytics.AnalyticsEventDinoTurn, turnId: userTurnValue,  } ));
        }
      }


    }
  ));
  dispatch(setLoadingState('isLoadingButton',false));
};

export const apiResponseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.GET_DINO_TURN:
    case Tags.POST_DINO_TURN:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      Routing.pop()
      break;
  }
};

export const apiResponseSuccess = (tag, response, props) => async(dispatch) => {
  // const { turn_value } = response;

  switch (tag) {
    case Tags.POST_DINO_TURN:
      dispatch({
        type: Types.POST_DINO_TURN_SUCCESS,
        payload: response
      });
      /** Old **/
      // const sectionId = getItemSectionId(props);
      // dispatch({
      //   type: Types.POST_DINO_TURN_SUCCESS,
      //   payload: { sectionId, turn_value, response }
      // });
      break;
  }
};

export const existsTurnUser = (props) => {
  const { dataDinoTurn } = props;
  let turnUser;

  return dataDinoTurn.find((item) => {
    turnUser = getItemTurnUser(item);
    return parseInt(item.turn_user) > 0
  });
};

export const getItemSectionId = (data) => {
  return getSectionId(data);
};

export const getItemTurnUser = (data) => {
  return getTurnUser(data);
};

export const getItemTurnValue = (data) => {
  return getTurnValue(data);
};

export const intervalCheck = (props) => async(dispatch) => {
  const { interval } = props;
  const value    = existsTurnUser(props);
  const turnUser = getItemTurnUser(value);

  if (interval === 0 || parseInt(turnUser) > 0) {
    if (__DEV__) console.log("intervalCheck: User has number -> Continue the interval service!!");
    return;
  }

  // TODO Check if current number is greater than user number???

  dispatch(intervalEnd(props));
};

export const intervalEnd = (props) => async(dispatch) => {
  const { interval } = props;

  if (interval === 0) {
    if (__DEV__) console.log("intervalEnd: ¡¡There isn't interval to clear!!");
    return;
  }

  if (__DEV__) console.log("intervalEnd - clear interval: ", interval);
  clearInterval(interval);
  dispatch(setDinoTurnState({ prop: 'interval', value: 0 }))
};

export const intervalStart = (props) => async(dispatch) => {
  const { dinoTurnInfo, interval } = props;
  if (__DEV__) console.log("intervalStart - interval: ", interval);

  if (interval > 0) {
    if (__DEV__) console.log("intervalStart: Clear the another interval in use and start again");
    dispatch(intervalEnd(props));
  }

  const frequency   = getDinoTurnUpdateFrequency(dinoTurnInfo);
  const newInterval = setInterval( () => {
      dispatch(apiGetDinoTurn());
      // dispatch(intervalCheck(props));
    }, frequency);

  dispatch(setDinoTurnState({ prop: 'interval', value: newInterval }));
};

export const setLoadingState = (prop, value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_DINO_TURN,
    payload: {prop, value}
  })
};

export const setDinoTurnState = ({ prop, value }) => ({
  type: Types.SET_DINO_TURN_STATE,
  payload: { prop, value }
});
