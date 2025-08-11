import React, { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import { DinoText } from './DinoText';
import { IconButton } from './IconButton';
import Color from '../resources/values/Color';
import { DinoSpacer } from './DinoSpacer';

export const FullScreenModalHeader = ({
  headerTitle,
  action,
  icon,
  headerTitleColor = Color.primary,
}) => {
  return (
    <Fragment>
      <View style={styles.containerStyles}>
        <DinoText fontWeight="600" alignLeft size="h5" color={headerTitleColor}>
          {headerTitle}
        </DinoText>
        <IconButton onPress={action}>{icon}</IconButton>
      </View>
      <DinoSpacer size={1} />
    </Fragment>
  );
};

const styles = StyleSheet.create({
  containerStyles: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
});
