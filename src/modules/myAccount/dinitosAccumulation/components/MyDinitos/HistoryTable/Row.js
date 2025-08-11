import React from 'react';
import { View } from 'react-native';
import { DinoSpacer, DinoText } from 'components';
import {
  dinitosType,
  formatedDateForTable,
} from 'modules/myAccount/dinitosAccumulation/utils';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';
import Color from 'resources/values/Color';

const dinitoTextColorByType = {
  [dinitosType.ACUMMULATION]: Color.second,
  [dinitosType.REFUNDED]: Color.second,
  [dinitosType.REDEEMED]: Color.red,
  [dinitosType.DEDUCTED]: Color.red,
  [dinitosType.EXPIRED]: Color.gray,
};

export const Row = ({
  concept,
  createdAt,
  expirationDate,
  dinitosQty,
  type = dinitosType.ACUMMULATION,
}) => {
  const formattedCreationDate = formatedDateForTable(createdAt);
  const formattedExpirationDate = formatedDateForTable(expirationDate);

  const negativeValue =
    type === dinitosType.REDEEMED || type === dinitosType.DEDUCTED;

  return (
    <View style={styles.tableRowContainer}>
      <View style={styles.tableRowLeft}>
        <DinoText color={Color.black}>{concept}</DinoText>
        <DinoSpacer size={0.3} />
        <DinoText size="small">{formattedCreationDate}</DinoText>
      </View>
      <View style={styles.tableRowRight}>
        <DinoText
          styles={type === dinitosType.EXPIRED ? styles.strikeText : {}}
          color={dinitoTextColorByType[type]}>
          {`${negativeValue ? '-' : ''} ${dinitosQty}`}
        </DinoText>
        <DinoText size="small">{formattedExpirationDate}</DinoText>
      </View>
    </View>
  );
};
