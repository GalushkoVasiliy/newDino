import { strings } from '../../../../resources/locales/i18n';

export const ValueByFilter = {
  ALL_PARTICIPATIONS: 0,
  REDEEMED_PRIZE: 1,
  UNREDEEMED_PRIZE: 2,
  WITHOUT_PRIZE: 3,
  IN_RAFFLE: 4,
  NOT_IN_RAFFLE: 5,
};

export const filters = [
  {
    value: ValueByFilter.ALL_PARTICIPATIONS,
    label: strings('scratchesList.filters.allParticipations'),
  },
  {
    value: ValueByFilter.REDEEMED_PRIZE,
    label: strings('scratchesList.filters.redeemedPrize'),
  },
  {
    value: ValueByFilter.UNREDEEMED_PRIZE,
    label: strings('scratchesList.filters.unredeemedPrize'),
  },
  {
    value: ValueByFilter.WITHOUT_PRIZE,
    label: strings('scratchesList.filters.withoutPrize'),
  },
  {
    value: ValueByFilter.IN_RAFFLE,
    label: strings('scratchesList.filters.inRaffle'),
  },
  {
    value: ValueByFilter.NOT_IN_RAFFLE,
    label: strings('scratchesList.filters.notInRaffle'),
  },
];

const getParticipationsByRedeemedPrize = (
  participations = [],
  isRedeemed = false,
) => {
  return participations.filter(
    ({ has_prize, redeemed_prize }) =>
      has_prize && redeemed_prize === isRedeemed,
  );
};

const getParticipationsByRaffleAssociated = (
  participations = [],
  inRaffle = false,
) => {
  return participations.filter(
    ({ associated_raffle }) => associated_raffle === inRaffle,
  );
};
const getParticipationsWithoutPrize = (participations = []) => {
  return participations.filter(({ has_prize }) => !has_prize);
};

export const actionByFilter = {
  [ValueByFilter.ALL_PARTICIPATIONS]: participations => participations,
  [ValueByFilter.REDEEMED_PRIZE]: participations =>
    getParticipationsByRedeemedPrize(participations, true),
  [ValueByFilter.UNREDEEMED_PRIZE]: participations =>
    getParticipationsByRedeemedPrize(participations),
  [ValueByFilter.WITHOUT_PRIZE]: participations =>
    getParticipationsWithoutPrize(participations),
  [ValueByFilter.IN_RAFFLE]: participations =>
    getParticipationsByRaffleAssociated(participations, true),
  [ValueByFilter.NOT_IN_RAFFLE]: participations =>
    getParticipationsByRaffleAssociated(participations),
};
