import React, { Component } from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Navigation
import {onBackAndroid} from './NavManager';

// Resources
import {getAsset} from '@assets/assets';
import {Style, Texts} from '../../resources/styles';
import Color from '../../resources/values/Color';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';


class NavBarTitle extends Component {
  state = {
    assets: getAsset()
  };

  render() {
    const { title, onPress } = this.props;
    console.log(this.props, 'title ===================1')
    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
          {/* Left icon */}
          <TouchableOpacity
            style={styles.containerLeft}
            onPress={onPress ? () => onPress() : onBackAndroid}>
            <SimpleLineIcons name="arrow-left" size={24} color={Color.second} />
          </TouchableOpacity>
          {/* Title */}
          <View style={styles.containerImage}>
            <Text style={ [Texts.title, Texts.textColorSecond, Texts.alignCenter] }>
              {title}
            </Text>
          </View>
          {/* Right icon */}
          <View style={styles.containerRight}>
            {/* Nothing */}
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

const height = Style.NAV_BAR_HEIGHT * 1.2;
const size   = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    height: height,
    flexDirection: 'row',
    marginTop: Style.PADDING_TOP_SAFE_AREA,
  },
  containerLeft: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerRight: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerImage: {
    flex: 0.70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerSafeArea: {
    backgroundColor: Color.white
  },
  image: {
    height: size,
    width: size,
    tintColor: Color.second,
  }
});

export default NavBarTitle;
