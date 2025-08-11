import React from 'react';
import { View } from 'react-native';
import { DinoSpacer, DinoText, SimpleCheckbox } from 'components';
import { replaceDinitosQty } from 'modules/checkout/utils';
import Color from 'resources/values/Color';

const DescriptionAndMissingText = ({
  missingText = '',
  description = '',
  isDisabled = false,
}) => {
  return (
    <View>
      <DinoSpacer size={0.3} />
      <DinoText
        color={isDisabled ? Color.gray : Color.neutralBlack}
        size={'small'}>
        {description}
      </DinoText>
      {isDisabled && (
        <>
          <DinoSpacer size={0.3} />
          <DinoText size={'smaller'} color={Color.second}>
            {missingText}
          </DinoText>
        </>
      )}
    </View>
  );
};
export const DinitoToSelectItem = ({
  isActive = false,
  isDisabled = false,
  rewardTitle = '',
  rewardDescription = '',
  rewardDinitoQty = 0,
  missingQty = 0,
  missingText = '',
  onPressItem = () => {},
}) => {
  return (
    <SimpleCheckbox
      isActive={isActive}
      isDisabled={!isActive && isDisabled}
      title={rewardTitle}
      onPressCheckbox={onPressItem}>
      <DescriptionAndMissingText
        isDisabled={!isActive && isDisabled}
        description={replaceDinitosQty({
          qty: rewardDinitoQty,
          textToReplace: rewardDescription,
        })}
        missingText={replaceDinitosQty({
          qty: missingQty,
          textToReplace: missingText,
        })}
      />
    </SimpleCheckbox>
  );
};
