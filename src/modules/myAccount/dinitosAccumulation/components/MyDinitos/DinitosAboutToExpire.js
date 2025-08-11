import React from 'react';
import { DinoSpacer, DinoText } from 'components';
import Color from 'resources/values/Color';
import { strings } from 'resources/locales/i18n';
import {
  deleteHourFromDate,
  invertDate,
  replaceSeparatorLine,
} from '../../utils';

const dinitosText = (dinitosQty = 0) => {
  if (!dinitosQty) {
    return '';
  }
  const textByQty =
    dinitosQty > 1
      ? 'dinitosAccumulation.aboutToExpire.variousDinitos'
      : 'dinitosAccumulation.aboutToExpire.oneDinito';
  return strings(textByQty, {
    qty: dinitosQty,
  });
};
export const DinitosAboutToExpire = ({
  dinitosQty = 0,
  aboutToExpireText = '',
  dataToExpire = '',
}) => {
  const dinitosQtyText = dinitosText(dinitosQty);
  const dateToExpireFormatted = replaceSeparatorLine(
    invertDate(deleteHourFromDate(dataToExpire)),
  );
  return dinitosQty ? (
    <>
      <DinoText>
        {strings('dinitosAccumulation.aboutToExpire.youHave')}
        <DinoText color={Color.second} fontWeight="600">
          {' '}
          {dinitosQtyText}
        </DinoText>{' '}
        {aboutToExpireText} {dateToExpireFormatted}
      </DinoText>
      <DinoSpacer size={0.5} />
    </>
  ) : null;
};
