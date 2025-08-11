import { StyleSheet, View } from 'react-native';
import React from 'react';
import IconByType from './IconByType';
import { DinoSpacer, DinoText } from '../../../../../components';

export const CardHeader = ({ title = '', raffleText = '', type }) => {
  return (
    <View style={styles.cardHeader}>
      <IconByType type={type} />
      <DinoSpacer horizontal size={0.5} />
      <View style={styles.textContainer}>
        <DinoText fontWeight="500">{title}</DinoText>
        <DinoSpacer size={0.3} />
        <DinoText size="small">{raffleText}</DinoText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: '3%',
  },
  textContainer: {
    flex: 1,
  },
});
