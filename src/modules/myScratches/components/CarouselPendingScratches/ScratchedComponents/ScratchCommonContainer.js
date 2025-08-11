import React from 'react';
import { StyleSheet, View } from 'react-native';

export function ScratchCommonContainer({
  children,
  scratchContainerStyles = {},
}) {
  return (
    <View style={[scratchContainerStyles, styles.container]}>{children}</View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
});
