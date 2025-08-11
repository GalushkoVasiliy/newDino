import { StyleSheet, View } from 'react-native';
import React, { Fragment } from 'react';
import { DinoSpacer, Link } from '../../../components';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

export default function LinkWithIcon({ children, icon, onPress = () => {} }) {
  return (
    <View style={icon ? styles.linkWithIconContainer : null}>
      {icon ? (
        <Fragment>
          {icon}
          <DinoSpacer horizontal />
        </Fragment>
      ) : null}
      <Link onPress={onPress} textStyle={styles.linkStyles}>
        {children}
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  linkStyles: {
    fontSize: Style.FONT_SIZE,
    textDecorationLine: 'none',
    color: Color.primary,
  },
  linkWithIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyle: {
    width: Style.PADDING1,
    height: Style.PADDING1,
  },
});
