import React, { Component } from 'react';
import { Image, Text, TouchableOpacity, StyleSheet, View } from 'react-native';

// Resources
import { getAsset } from '@assets/assets';
import { Style, Texts } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

class HeaderList extends Component {
  state = {
    assets: getAsset(),
  };

  render() {
    const {
      showElements,
      title,
      onPress,
      image,
      imageArrowRight,
      hasRightArrow = true,
      icon = <></>,
    } = this.props;

    let renderImageArrow = showElements
      ? 'arrow-up'
      : 'arrow-down';

    if (imageArrowRight) {
      renderImageArrow = this.state.assets['arrow-right'];
    }
    return (
      <TouchableOpacity activeOpacity={1} style={styles.container} onPress={onPress}>
        <View style={styles.iconContainer}>
          {icon}
          {image !== undefined ? (
            <Image
              style={styles.imageIcon}
              source={image}
              resizeMode={'contain'}
            />
          ) : (
            <View />
          )}
        </View>

        <Text style={[Texts.title, styles.textTitle]}>{title}</Text>
        {title && hasRightArrow ? (
          <SimpleLineIcons name={renderImageArrow} color={Color.gray} size={14} />
        ) : (
          <View />
        )}
      </TouchableOpacity>
    );
  }
}

const size = Style.NAV_BAR_HEIGHT;
const iconArrowSize = size / 3.5;
const icon = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    paddingTop: Style.PADDING,
    flexDirection: 'row',
    alignItems: 'center',
    margin: Style.PADDING,
    marginBottom: 0,
    marginTop: 0,
  },
  imageArrow: {
    width: iconArrowSize,
    height: iconArrowSize,
    tintColor: Color.gray,
  },
  imageIcon: {
    width: icon,
    height: icon,
    tintColor: Color.gray,
  },
  iconContainer: {
    marginRight: 10,
    width: 25
  },
  textTitle: {
    flex: 1,
    color: Color.gray,
    marginRight: Style.PADDING,
    marginBottom: 0,
  },
});

export default HeaderList;
