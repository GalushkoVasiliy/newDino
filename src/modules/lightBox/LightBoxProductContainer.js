import React, { Component } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  SafeAreaView,
  View
} from 'react-native';
// Resources
import {localAssets} from '@assets/assets';
import {Style, Texts} from '../../resources/styles'
import Color from '../../resources/values/Color';
import Routing from '../../Routing';

const duration = 400;  // 0.4 seconds
const TIMEOUT  = 3000; // 3 seconds

class LightBoxProductContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      opacity: new Animated.Value(0),
      closed: false
    };
  }

  componentDidMount() {
    this._animationStart();

    // Close LightBox after TIMEOUT
    setTimeout(() => {
      if (!this.state.closed) {
        this._animationEnd();
      }
    }, TIMEOUT);
  }

  render() {
    return (
      <SafeAreaView style={[styles.container]}>
        <View style={styles.containerSafeArea}>
          {this.renderContent()}
          {this.renderHeader()}
        </View>
      </SafeAreaView>
    );
  }

  renderContent = () => {
    const { message } = this.props;
    return (
      <View style={styles.containerContent}>
        <Text style={ [Texts.textNormal, Texts.textColorWhite, Texts.alignCenter] }>
          {message}
        </Text>
      </View>
    );
  };

  renderHeader() {
    return (
      <TouchableOpacity
        style={styles.containerCloseButton}
        onPress={this._animationEnd}
      >
        <Image
          source={localAssets.icClose}
          style={styles.buttonClose}
        />
      </TouchableOpacity>
    )
  };

  /** PRIVATE METHODS **/
  _animationEnd = () => {
    Animated.timing(this.state.opacity, {
      duration: duration,
      toValue: 0,
    }).start((finished) => {
      finished && this._close()
    });
  };

  _animationStart = () => {
    Animated.timing(this.state.opacity, {
      duration: duration,
      toValue: 1,
    }).start();
  };

  _close = () => {
    this.setState({ closed: true });

    if (Routing.currentScene() !== Routing.lightBoxProduct) {
      return;
    }

    Routing.pop();
  };
}

const iconSize = Style.ICON_SIZE;
const height   = Style.DEVICE_HEIGHT / 4;
const width    = Style.DEVICE_WIDTH;

const styles = StyleSheet.create({
  buttonClose: {
    height: iconSize,
    width: iconSize,
    resizeMode: 'contain',
    tintColor: Color.white,
  },
  container: {
    width: width,
    height: height,
    backgroundColor: Color.primary,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-start',
    // alignItems: 'center',
  },
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    padding: 10
  },
  containerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerSafeArea: {
    flex: 1,
    marginTop: Style.PADDING_TOP_SAFE_AREA
  },
});

export default LightBoxProductContainer;
