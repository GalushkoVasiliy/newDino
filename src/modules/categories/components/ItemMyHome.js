import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

import Color from '../../../resources/values/Color';
import { Style } from '../../../resources/styles';
import { Texts } from '../../../resources/styles/Texts';
import { strings } from '../../../resources/locales/i18n';

const ItemMyHome = props => {
  const { title, onPress, image, isUrlImage = false, unreadAlerts, icon } = props;
  const textBadge = unreadAlerts >= 100 ? '+99' : unreadAlerts;

  // If image is not loaded yet, show a placeholder
  if (!image && !isUrlImage) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.containerRow} onPress={onPress}>
          <View style={[styles.image, styles.imagePlaceholder]}>
            {icon ? (
              <>{icon}</>
            ) : (
              <Text style={styles.placeholderText}>?</Text>
            )}
          </View>
          {title === strings('title.myAlerts') && unreadAlerts !== 0 ? (
            <View style={styles.containerBadge}>
              <Text style={styles.textBadge}>{textBadge}</Text>
            </View>
          ) : (
            <View />
          )}
          <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.containerRow} onPress={onPress}>
        <Image
          style={[styles.image, !isUrlImage && styles.imageTint]}
          source={isUrlImage ? { uri: (image?.includes('Instagram') || image?.includes('instagram')) ? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEgAHARdAyoFX5KNeaV77fyRt-QN7D6ln8hQ&s' : image } : image}
          resizeMode={'contain'}
        />
        {title === strings('title.myAlerts') && unreadAlerts !== 0 ? (
          <View style={styles.containerBadge}>
            <Text style={styles.textBadge}>{textBadge}</Text>
          </View>
        ) : (
          <View />
        )}

        <Text style={styles.text}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
};

const itemHeight = 40;
const icon = Style.ICON_SIZE;
const size = Style.NAV_BAR_HEIGHT;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    height: itemHeight,
    marginRight: Style.PADDING,
    marginLeft: Style.PADDING4,
    marginBottom: 0,
    marginTop: 0,
  },
  containerBadge: {
    position: 'absolute',
    left: 15,
    top: 0,
    bottom: 30,
    height: size / 2.8,
    width: size / 2.8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: size,
    backgroundColor: Color.primary,
  },
  containerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 0,
    width: '100%',
  },
  image: {
    width: icon,
    height: icon,
  },
  imageTint: { tintColor: Color.gray },
  text: {
    flex: 0.9,
    color: Color.gray,
    fontSize: Style.FONT_SIZE,
    fontWeight: '800',
    marginLeft: Style.PADDING_LESS8,
  },
  textBadge: {
    color: Color.white,
    fontSize: 10,
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: Color.gray,
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default ItemMyHome;
