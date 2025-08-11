import React from 'react';
import { View } from 'react-native';
import { DinitoToSelectItem } from './DinitoToSelectItem';
import { DinoSpacer } from 'components';

export const DinitosSelection = ({
  selectedRewards = [],
  rewards = [],
  onUpdateSelectedRewards = () => {},
  descriptionText = '',
  totalDinitosQty = 0,
  missingDinitosDescription = '',
}) => {
  return (
    rewards?.length &&
    rewards.map(reward => (
      <View key={reward?.id}>
        <DinitoToSelectItem
          rewardTitle={reward?.name}
          isActive={selectedRewards.some(
            rewardSelected => rewardSelected?.id === reward?.id,
          )}
          onPressItem={() => onUpdateSelectedRewards(reward)}
          rewardDescription={descriptionText}
          rewardDinitoQty={reward?.dinitos_qty}
          isDisabled={totalDinitosQty - Number(reward?.dinitos_qty) < 0}
          missingText={missingDinitosDescription}
          missingQty={Math.abs(Number(reward?.dinitos_qty) - totalDinitosQty)}
        />
        <DinoSpacer />
      </View>
    ))
  );
};
