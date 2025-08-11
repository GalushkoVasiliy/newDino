import React, { Component } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Resources
import {Forms, InputSize, Style} from '../../../resources/styles';
import Color from '../../../resources/values/Color';


const WeightSelector = (props) => {
  const { containerStyle, decrease, increase, unit, unitLabel, value, valueDefault } = props;
  const colorValue   = (!value) ? Color.gray : Color.primary;
  const defaultValue = (valueDefault > 0) ? valueDefault : '';

  return (
    <View style={ [Forms.inputControl, styles.container, containerStyle] }>
      {/* Value */}
      <View style={styles.containerValue}>
        <Text style={ [styles.textValue, {color: colorValue}] }>
          {(value && value > defaultValue) ? value : defaultValue}{unitLabel}
        </Text>
      </View>
      {/* Decrease button */}
      <TouchableOpacity
        style={styles.containerControlLeft}
        onPress={decrease}
      >
        <Text style={styles.textControl}>{'-'}</Text>
      </TouchableOpacity>
      {/* Increase button */}
      <TouchableOpacity
        style={styles.containerControlRight}
        onPress={increase}
      >
        <Text style={styles.textControl}>{'+'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const fontSize = InputSize.INPUT_50 / 2;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 5,
  },
  containerControlLeft: {
    flex: 0.2,
    height: '100%',
    justifyContent: 'center',
    marginRight: 15,
  },
  containerControlRight: {
    flex: 0.2,
    height: '100%',
    justifyContent: 'center',
  },
  containerValue: {
    flex: 0.6,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  textControl: {
    fontSize: fontSize,
    color: Color.primary,
    textAlign: 'center',
    fontWeight: 'normal',
  },
  textValue: {
    fontSize: Style.FONT_SIZE,
    color: Color.primary,
    textAlign: 'center',
    fontWeight: 'normal',
    paddingRight: 10,
  }
});

export default WeightSelector;