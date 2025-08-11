import { ScratchesTypes } from '../types';

const INIT_STATE = {
  allParticipations: [],
  scratchedParticipations: [],
  unscratchedParticipations: [],
  loadingScratches: false,
  loadingAccumulatedScratches: false,
  loadingScratchAction: false,
  error: null,
  accumulatedError: null,
  scratchSuccess: null,
  scratchError: null,
};

export default (
  state = INIT_STATE,
  action = { type: '', payload: null, prop: '', participation_id: '' },
) => {
  const { type, payload, prop, participation_id } = action;

  /* Types */
  const {
    SET_CLEAR_SCRATCHES,
    SET_LOADING_SCRATCHES,
    SET_PARTICIPATIONS,
    SET_UNVEILED_PARTICIPATIONS,
    SET_CLEAR_ERROR,
    SET_PARTICIPATIONS_FAILED,
    SET_SCRATCH_FAILED,
    SET_SCRATCH_SUCCES,
    SET_ASSOCIATED_PARTICIPATION,
    SET_LOADING_SCRATCH_PARTICIPATION,
    SET_LOADING_ACCUMULATED_SCRATCHES,
    SET_ACCUMULATED_SCRATCHES_FAILED,
    SET_AFTER_INFO_REVEALED,
  } = ScratchesTypes;

  switch (type) {
    case SET_CLEAR_SCRATCHES:
      return { ...INIT_STATE };

    case SET_LOADING_SCRATCHES:
      return { ...state, loadingScratches: payload };

    case SET_LOADING_SCRATCH_PARTICIPATION:
      return { ...state, loadingScratchAction: payload };

    case SET_LOADING_ACCUMULATED_SCRATCHES:
      return { ...state, loadingAccumulatedScratches: payload };

    case SET_PARTICIPATIONS: {
      const modifiedArray = payload?.map(participation => ({
        ...participation,
        isUnveiled: false,
        isAssociated: false,
        showAfterRevealedInfo: false,
      }));
      return { ...state, [prop]: modifiedArray };
    }

    case SET_UNVEILED_PARTICIPATIONS: {
      const modifiedArray = state?.unscratchedParticipations?.map(
        participation => ({
          ...participation,
          isUnveiled:
            participation.participation_id === participation_id
              ? true
              : participation.isUnveiled,
        }),
      );
      return { ...state, unscratchedParticipations: modifiedArray };
    }

    case SET_ASSOCIATED_PARTICIPATION: {
      const modifiedArray = state?.unscratchedParticipations?.map(
        participation => ({
          ...participation,
          isAssociated:
            participation.participation_id === participation_id
              ? true
              : participation.isAssociated,
        }),
      );
      return { ...state, unscratchedParticipations: modifiedArray };
    }
    case SET_AFTER_INFO_REVEALED: {
      const modifiedArray = state?.unscratchedParticipations?.map(
        participation => ({
          ...participation,
          showAfterRevealedInfo:
            participation.participation_id === participation_id
              ? true
              : participation.showAfterRevealedInfo,
        }),
      );
      return { ...state, unscratchedParticipations: modifiedArray };
    }

    /* Error handling */
    case SET_PARTICIPATIONS_FAILED:
      return {
        ...state,
        error: payload,
      };

    case SET_ACCUMULATED_SCRATCHES_FAILED:
      return { ...state, accumulatedError: payload };

    case SET_CLEAR_ERROR:
      return {
        ...state,
        error: null,
        scratchError: null,
        accumulatedError: null,
      };

    case SET_SCRATCH_FAILED:
      return { ...state, scratchError: payload };

    case SET_SCRATCH_SUCCES:
      return { ...state, scratchSuccess: payload };
    default:
      return { ...state };
  }
};
