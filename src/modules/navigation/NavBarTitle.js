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


class NavBarTitle extends Component {

  state = {
    assets: getAsset()
  };

  render() {
    const { title, onPress } = this.props;
    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
          {/* Left icon */}
          <TouchableOpacity
            style={styles.containerLeft}
            onPress={onPress ? () => onPress() : onBackAndroid}
          >
            <Image
              style={styles.image}
              source={this.state.assets['arrow-left']}
              resizeMode={'center'}
            />
          </TouchableOpacity>
          {/* Title */}
          <View style={styles.containerImage}>
            <Text style={ [Texts.title, Texts.textColorSecond, Texts.alignCenter] }>
              {title} 1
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
