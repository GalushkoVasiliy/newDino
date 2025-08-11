import React from 'react';
import { DinoText } from '../../../../../components';
import Color from '../../../../../resources/values/Color';

export const CouponCustomText = ({ isCouponDisabled, children, ...props }) => {
  return (
    <DinoText color={isCouponDisabled ? Color.gray : Color.primary} {...props}>
      {children}
    </DinoText>
  );
};
