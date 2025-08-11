import {
  getParticipationsByScratchValue,
  postScratchParticipation,
} from '../../../../services/api/API';
import { ScratchesTypes } from '../types';

const {
  SET_LOADING_SCRATCHES,
  SET_PARTICIPATIONS_FAILED,
  SET_PARTICIPATIONS,
  SET_CLEAR_ERROR,
  SET_UNVEILED_PARTICIPATIONS,
  SET_SCRATCH_SUCCES,
  SET_SCRATCH_FAILED,
  SET_ASSOCIATED_PARTICIPATION,
  SET_LOADING_SCRATCH_PARTICIPATION,
  SET_LOADING_ACCUMULATED_SCRATCHES,
  SET_ACCUMULATED_SCRATCHES_FAILED,
  SET_AFTER_INFO_REVEALED,
} = ScratchesTypes;

export const apiGetAccumulatedParticipations = () => async dispatch => {
  dispatch(setLoadingAccumlatedScratches(true));
  dispatch(clearAccumulatedScratchesError());

  await dispatch(
    getParticipationsByScratchValue(
      true,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetAccumulatedParticipations - Error: ', response);
        }
        dispatch({
          type: SET_ACCUMULATED_SCRATCHES_FAILED,
          payload: {
            type: 'REQUEST_ERROR',
            error: response,
            message: 'There was an error on request',
          },
        });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetAccumulatedParticipations - Success: ', response);
        }
        dispatch({
          type: SET_PARTICIPATIONS,
          prop: 'scratchedParticipations',
          payload: response?.participations,
        });
      },
    ),
  );

  dispatch(setLoadingAccumlatedScratches(false));
};

export const apiGetUnscratchedParticipations = () => async dispatch => {
  dispatch(setLoadingScrathesState(true));
  dispatch(clearUnscratchedParticipationsError());

  await dispatch(
    getParticipationsByScratchValue(
      false,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetUnscratchedParticipations - Error: ', response);
        }
        dispatch({
          type: SET_PARTICIPATIONS_FAILED,
          payload: {
            type: 'REQUEST_ERROR',
            error: response,
            message: 'There was an error on request',
          },
        });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetUnscratchedParticipations - Success: ', response);
        }
        dispatch({
          type: SET_PARTICIPATIONS,
          prop: 'unscratchedParticipations',
          payload: response?.participations,
        });
      },
    ),
  );

  dispatch(setLoadingScrathesState(false));
};

export const apiPostScratchParticipation =
  participation_id => async dispatch => {
    let errorResponse = null;
    let successResponse = null;
    dispatch(setLoadingScratchAction(true));
    dispatch(setClearScratchesError());
    await dispatch(
      postScratchParticipation(
        participation_id,
        (tag, response) => {
          errorResponse = response;
          if (__DEV__) {
            console.log('apiPostScratchParticipation - Error: ', response);
          }
          dispatch({
            type: SET_SCRATCH_FAILED,
            payload: {
              type: 'REQUEST_ERROR',
              error: response,
              message: 'There was an error on request',
            },
          });
        },
        (tag, response) => {
          successResponse = response;
          if (__DEV__) {
            console.log('apiPostScratchParticipation - Success: ', response);
          }
          dispatch({
            type: SET_SCRATCH_SUCCES,
            payload: response,
          });
        },
      ),
    );
    dispatch(setLoadingScratchAction(false));
    return { errorResponse, successResponse };
  };

export const setUnveiledParticipation = id => async dispatch => {
  dispatch({
    type: SET_UNVEILED_PARTICIPATIONS,
    participation_id: id,
  });
};
export const setAssociatedParticipation = id => async dispatch => {
  dispatch({
    type: SET_ASSOCIATED_PARTICIPATION,
    participation_id: id,
  });
};
export const setAfterInfoRevealed = id => async dispatch => {
  dispatch({
    type: SET_AFTER_INFO_REVEALED,
    participation_id: id,
  });
};

export const setLoadingScrathesState = value => async dispatch => {
  dispatch({
    type: SET_LOADING_SCRATCHES,
    payload: value,
  });
};

export const setLoadingAccumlatedScratches = value => async dispatch => {
  dispatch({
    type: SET_LOADING_ACCUMULATED_SCRATCHES,
    payload: value,
  });
};

export const setLoadingScratchAction = value => async dispatch => {
  dispatch({
    type: SET_LOADING_SCRATCH_PARTICIPATION,
    payload: value,
  });
};
export const setClearScratchesError = () => async dispatch => {
  dispatch({
    type: SET_CLEAR_ERROR,
  });
};

export const clearAccumulatedScratchesError = () => async dispatch => {
  dispatch({
    type: SET_ACCUMULATED_SCRATCHES_FAILED,
    payload: null,
  });
};

export const clearUnscratchedParticipationsError = () => async dispatch => {
  dispatch({
    type: SET_PARTICIPATIONS_FAILED,
    payload: null,
  });
};

export const clearScratchActionError = () => async dispatch => {
  dispatch({
    type: SET_SCRATCH_FAILED,
    payload: null,
  });
};
