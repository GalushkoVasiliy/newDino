import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import Color from 'resources/values/Color';
import { DinoSpacer } from './DinoSpacer';
import { DinoText } from './DinoText';

export const SimpleCheckbox = ({
  onPressCheckbox = () => {},
  title = '',
  isActive = false,
  isDisabled = false,
  children,
}) => {
  const textColorByActive = isActive ? Color.primary : Color.black;
  const textColor = isDisabled ? Color.gray : textColorByActive;

  const boxStyleByActive = isActive ? styles.boxChecked : styles.boxUnchecked;
  const boxStyle = isDisabled ? styles.boxDisabled : boxStyleByActive;

  return (
    <TouchableOpacity
      disabled={isDisabled}
      onPress={isDisabled ? () => {} : onPressCheckbox}
      style={[
        styles.filterBoxContainer,
        children ? styles.itemAlignmentStart : styles.itemAlignmentCenter,
      ]}>
      <View style={boxStyle} />
      <DinoSpacer horizontal />
      <View style={styles.descriptionAndChildren}>
        <DinoText color={textColor}>{title}</DinoText>
        {children}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  filterBoxContainer: {
    flexDirection: 'row',
  },
  descriptionAndChildren: {
    flex: 1,
  },
  itemAlignmentStart: { alignItems: 'flex-start' },
  itemAlignmentCenter: { alignItems: 'center' },
  boxChecked: {
    height: 20,
    width: 20,
    borderRadius: 2,
    backgroundColor: Color.primary,
  },
  boxUnchecked: {
    height: 20,
    width: 20,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: Color.primary,
  },
  boxDisabled: {
    height: 20,
    width: 20,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: Color.gray,
  },
});
