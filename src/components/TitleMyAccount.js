import React from 'react';
import {
  StyleSheet,
  Text, View,
} from 'react-native';
// Resources
import {Forms, Texts} from '../resources/styles';

const TitleMyAccount = ({ title, containerStyle }) => {

  return (
    <View style={ [Forms.width12, containerStyle] }>
      <Text style={ [Texts.titleBig, Texts.textColorSecond, {fontWeight: '500', marginBottom: 0}] }>{title}</Text>
    </View>
  );
};

export { TitleMyAccount };
