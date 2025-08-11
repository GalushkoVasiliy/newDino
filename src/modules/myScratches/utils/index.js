import { strings } from '../../../resources/locales/i18n';

export const scratchTitleByPrizeRedeemed = (has_prize, redeemed_prize) => {
  let titleCard = '';

  if (!has_prize) {
    titleCard = strings('scratchesList.cardTexts.main.withoutPrize');
  }
  if (has_prize) {
    if (redeemed_prize) {
      titleCard = strings('scratchesList.cardTexts.main.redeemed');
    } else {
      titleCard = strings('scratchesList.cardTexts.main.unredeemed');
    }
  }
  return titleCard;
};
