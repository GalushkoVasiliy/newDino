import React from 'react';
import { DinoText, NoData } from '../../../../../../../components';
import { strings } from '../../../../../../../resources/locales/i18n';
import { Texts } from '../../../../../../../resources/styles';

export const EmptyAppliedAndNotAppliedList = () => {
  return (
    <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
      {strings('coupon.emptyListEnable')}
    </NoData>
  );
};

export const EmptyAppliedList = () => {
  return <DinoText center>{strings('coupon.emptyListApplied')}</DinoText>;
};

export const EmptyNotAppliedList = () => {
  return <DinoText center>{strings('coupon.emptyListNotApplied')}</DinoText>;
};
