import React from 'react';
import { ColorByScratchType, ScratchType } from './helpers';
import { CardHeader } from './CardHeader';
import { CardContent } from './CardContent';
import { Platform, StyleSheet } from 'react-native';
import { CardContainer, DinoSpacer } from '../../../../../components';
import { Style } from '../../../../../resources/styles';
const HeightDivisionByPlatform = {
  ios: {
    inRaffle: 4.2,
    notInRaffle: 3,
  },
  android: {
    inRaffle: 3,
    notInRaffle: 2.6,
  },
};
export const ScratchItem = ({
  type = ScratchType.WITH_REDEEM,
  title = '',
  raffleText,
  code,
  weeklyRaffle,
  finalRaffle,
  date,
  isInRaffle = false,
  associateToRaffleText,
}) => {
  const mainColor = ColorByScratchType[type].backgroundColor;
  const { inRaffle, notInRaffle } = HeightDivisionByPlatform[Platform.OS];
  const heightByRaffle = isInRaffle
    ? Style.DEVICE_HEIGHT / inRaffle
    : Style.DEVICE_HEIGHT / notInRaffle;
  return (
    <CardContainer
      styles={{
        borderLeftColor: mainColor,
        maxHeight: heightByRaffle,
        ...styles.scratchItem,
      }}>
      <DinoSpacer size={0.2} />
      <CardHeader title={title} raffleText={raffleText} type={type} />
      <DinoSpacer size={0.5} border borderColor={mainColor} />
      <DinoSpacer size={0.5} />
      <CardContent
        code={code}
        weeklyRaffle={weeklyRaffle}
        finalRaffle={finalRaffle}
        date={date}
        isInRaffle={isInRaffle}
        associateToRaffleText={associateToRaffleText}
      />
    </CardContainer>
  );
};

const styles = StyleSheet.create({
  scratchItem: {
    borderLeftWidth: 6,
    paddingHorizontal: 0,
    paddingVertical: 0,
    paddingTop: '1%',
    paddingBottom: '3%',
  },
});
