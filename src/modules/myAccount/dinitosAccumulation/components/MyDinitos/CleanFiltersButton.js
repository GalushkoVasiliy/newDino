import React from 'react';
import { DinoButton, DinoSpacer } from 'components';
import { CloseIcon } from 'resources/assets/iconComponents';
import Color from 'resources/values/Color';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';

export const CleanFiltersButton = ({ onWipeFilters, buttonText = '' }) => {
  return (
    <>
      <DinoButton
        iconLeft={
          <CloseIcon
            customStyles={styles.cleanFilterIconSize}
            tintColor={Color.gray}
          />
        }
        buttonText={buttonText}
        fullWidth={false}
        type="text"
        buttonTextColor={Color.gray}
        onPress={onWipeFilters}
        iconLeftMargin={0.3}
      />
      <DinoSpacer />
    </>
  );
};
