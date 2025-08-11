import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Style, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';

const ElementOptionsFilter = props => {
  const { onPress, title, showImage } = props;

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View
        style={showImage ? styles.containerEnable : styles.containerDisable}
      />
      <View style={styles.containerText}>
        <Text
          style={[
            Texts.textNormal,
            showImage ? Texts.textColorPrimary : Texts.textNormal,
          ]}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: Style.PADDING_LESS8,
    paddingBottom: Style.PADDING_LESS8,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    height: 50,
  },
  containerDisable: {
    height: 20,
    width: 20,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: Color.primary,
  },
  containerEnable: {
    height: 20,
    width: 20,
    borderRadius: 2,
    backgroundColor: Color.primary,
  },
  containerText: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: Style.PADDING_LESS8,
  },
});

export default ElementOptionsFilter;
