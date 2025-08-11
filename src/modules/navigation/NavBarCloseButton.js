import React, { Component } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

// Components
import {FloatingCloseButton} from '../../components';

// Resources
import {Style} from '../../resources/styles';
import Color from '../../resources/values/Color';


class NavBarCloseButton extends Component {

  render() {
    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
          <View style={styles.containerEmpty}>
          {/* Nothing */}
          </View>
          {this.renderCloseButton()}
        </View>
      </SafeAreaView>
    );
  }

  renderCloseButton() {
    const {imageStyle, image, text} = this.props
    return (
      <View style={styles.containerClose}>
        <FloatingCloseButton
          containerStyle={{position: 'relative'}}
          imageStyle={imageStyle}
          image={image}
          text={text}
        />
      </View>
    );
  }
}

const height   = Style.NAV_BAR_HEIGHT;
const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    height: height,
    marginHorizontal: Style.PADDING,
    flexDirection: 'row',
  },
  containerClose: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerEmpty: {
    flex: 0.85,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerSafeArea: {
    backgroundColor: Color.white
  },
  imageLogo: {
    flex: 1,
    width: Style.DEVICE_WIDTH / 2,
    height: '100%',
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  imageClose: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.second,
  }
});

export default NavBarCloseButton;
