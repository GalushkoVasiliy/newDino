import { Loading } from 'components';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Color from 'resources/values/Color';

export const Loader = () => {
  return (
    <View style={styles.loaderContainer}>
      <Loading color={Color.primary} />
    </View>
  );
};

const styles = StyleSheet.create({ loaderContainer: { height: '10%' } });
