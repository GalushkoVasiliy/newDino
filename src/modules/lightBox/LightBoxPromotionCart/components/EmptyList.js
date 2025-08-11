import React from 'react';
import { NoData } from '../../../../components';
import { Texts } from '../../../../resources/styles';
import { strings } from '../../../../resources/locales/i18n';

export const EmptyList = () => {
  return (
    <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
      {strings('promotion.emptyList')}
    </NoData>
  );
};
