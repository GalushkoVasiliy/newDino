import React from 'react';
import { DinoSpacer } from 'components';
import Color from 'resources/values/Color';

export const Divider = () => {
  return (
    <>
      <DinoSpacer size={0.8} border borderColor={Color.gray} />
      <DinoSpacer size={0.8} />
    </>
  );
};
