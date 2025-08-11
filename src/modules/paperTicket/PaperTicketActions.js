import {getDigitalTicketPaperById} from 'services/api/API';
import * as Types from './Types';



export const apiGetDigitalTicketPaperById = (entityId) => async(dispatch) => {

  dispatch(setLoadingState('isLoading', true));

  await dispatch(getDigitalTicketPaperById(
    entityId,
    (tag, response) => {
      if (__DEV__) console.log('apiGetPaperTicketById - Error: ', response);
      dispatch({ type: Types.GET_PAPER_TICKET_BY_ID_FAILED });

    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetPaperTicketById - Success: ', response);
      dispatch({
        type: Types.GET_PAPER_TICKET_BY_ID_SUCCESS,
        payload: response
      });
    })
  );

  dispatch(setLoadingState('isLoading', false));
};

export const setLoadingState = (prop, value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_PAPER_TICKET,
    payload: {prop, value}
  })
};