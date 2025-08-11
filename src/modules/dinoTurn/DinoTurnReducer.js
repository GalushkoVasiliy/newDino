import _ from 'lodash';
import * as Types from './Types';
import {getItemTurnValue, getItemTurnUser, getItemSectionId} from 'modules/dinoTurn/DinoTurnActions';

const INITIAL_STATE = {
  dataDinoTurn: [],
  dataDinoTurnPush: {},
  error: '',
  interval: 0,
  isLoading: false,
  isLoadingButton: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** GET HOMES **/
    case Types.GET_DINO_TURN_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_DINO_TURN_SUCCESS:
      // let turnUser, turnValue;
      // const response    = action.payload.dinoturns;
      // const arrayUnion  = _.unionBy(state.dataDinoTurn, response, 'section_id'); // Merge response with the local array
      // const arrayResult = arrayUnion.map( (item) => {
      //   turnUser  = getItemTurnUser(item);
      //   turnValue = getItemTurnValue(item);
      //   if (item.turn_user && parseInt(turnValue) > parseInt(turnUser)) {
      //     return { ...item, turn_user: 0 };   // Reset value if current turn is greater than user turn
      //   }
      //   return { ...item };
      // });

      return { ...state, dataDinoTurn: action.payload.dinoturns };


    case Types.POST_DINO_TURN_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_DINO_TURN_SUCCESS:
      // let arraySectionId;
      // const turnValueUser  = action.payload.turn_value;  // New turn of the user
      // const sectionId      = action.payload.sectionId;
      // const dinoTurnResult = state.dataDinoTurn.map( (item) => {
      //   arraySectionId = getItemSectionId(item);
      //   if (parseInt(arraySectionId) === parseInt(sectionId)) {
      //     return { ...item, turn_user: turnValueUser}   // Assign user turn to the section_id passed by props
      //   }
      //   return { ...item };
      // });

      return { ...state, dataDinoTurn: action.payload.dinoturns };


    case Types.POST_DINO_TURN_NOTIFY_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_DINO_TURN_NOTIFY_SUCCESS:
      return { ...state };


    /** UPDATE STATE **/
    case Types.SET_DINO_TURN_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

      case Types.SET_LOADING_DINO_TURN:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}
