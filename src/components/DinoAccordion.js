import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { DinoText } from './DinoText';
import { getAsset } from '../resources/assets/assets';
import Color from '../resources/values/Color';
import { Style } from '../resources/styles';
import { DinoSpacer } from './DinoSpacer';

export const DinoAccordion = ({
  children,
  title = { color: '', text: '' },
  expanded = false,
  onHeaderPress = () => {},
  iconColor = Color.primary,
}) => {
  const body = <View style={styles.accordBody}>{children}</View>;

  const assets = getAsset();
  return (
    <View style={styles.accordContainer}>
      <TouchableOpacity style={styles.accordHeader} onPress={onHeaderPress}>
        <Image
          source={expanded ? assets['arrow-down'] : assets['arrow-right']}
          style={[styles.icon, { tintColor: iconColor }]}
          resizeMode="center"
        />
        <DinoSpacer horizontal size={0.5} />
        <View style={styles.container}>
          <DinoText
            color={title.color || Color.primary}
            fontWeight="600"
            size="h5">
            {title.text}
          </DinoText>
        </View>
      </TouchableOpacity>
      {expanded && body}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  accordContainer: {
    paddingBottom: 4,
    width: '100%',
  },
  accordHeader: {
    paddingVertical: 12,
    width: '100%',
    flexDirection: 'row',
  },
  accordTitle: {
    fontSize: 20,
  },
  accordBody: {
    paddingVertical: 12,
    paddingLeft: 24,
    paddingRight: 12,
  },
  textSmall: {
    fontSize: 16,
  },
  seperator: {
    height: 12,
  },
  icon: {
    width: Style.ICON_SIZE / 1.5,
    height: Style.ICON_SIZE / 1.5,
    marginTop: Style.PADDING / 4,
  },
});
