import Color from '../../../../../resources/values/Color';

export const ScratchType = {
  IN_RAFFLE: 'WITH_REDEEM',
  NOT_IN_RAFFLE: 'WITHOUT_REDEEM',
};

export const ColorByScratchType = {
  [ScratchType.IN_RAFFLE]: {
    backgroundColor: Color.third,
    textColor: Color.white,
  },
  [ScratchType.NOT_IN_RAFFLE]: {
    backgroundColor: Color.yellowAdvice,
    textColor: Color.white,
  },
};
