import React, { Component } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import SystemSetting from 'react-native-system-setting';

// Components
import { AsyncImage, FloatingCloseButton } from 'components';

// Resources
import Color from 'resources/values/Color';
import Routing from 'Routing';
import { Style } from 'resources/styles'
import QRCode from "react-native-qrcode-svg";

const duration = 400;  // 0.4 seconds

class LightBoxQrCodeContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      brightness: 0,
      clearId: null,
      opacity: new Animated.Value(0),
      errorImage: false
    };
  }

  async componentDidMount() {
    this.setState({
      brightness: await SystemSetting.getAppBrightness(),
    })
    this._animationStart();

    const brightnessTimeoutId = setTimeout(() => {
      this._changeBrightness(1)
    }, 600);
    this.setState({
      clearId: brightnessTimeoutId,
    })
  }


  render() {

    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        {this.renderContent()}
      </Animated.View >
    );
  }

  renderContent = () => {
    const { placeholderImage, imageQr, qrAccessToken, offlineQrId } = this.props;
    const { errorImage } = this.state;
    return (
      <View style={styles.containerContent}>
        {this.renderHeader()}

        {errorImage && offlineQrId ?
          <QRCode
            value={offlineQrId}
            logoSize={35}
            size={Style.DEVICE_WIDTH/1.5}
          />
          :
          <AsyncImage
            placeholderColor={"transparent"}
            style={styles.imageQr}
            placeholderImage={placeholderImage}
            source={{
              uri: imageQr,
              headers: {
                Cookie: `hiperdino-auth = ${qrAccessToken}`,
                hdauth: `${qrAccessToken}`
              }
            }}
            callBackError={() => { this.setState({errorImage: true})}}
            resizeMode={'contain'}
          />
        }
      </View>
    );
  };

  renderHeader() {
    return (
      <FloatingCloseButton
        containerStyle={styles.containerCloseButton}
        onPress={() => this._closeMessage()}
      />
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

  _cancelTimeout = () => {
    const { clearId } = this.state;
    clearTimeout(clearId)
  };

  _changeBrightness = async (value) => {
    SystemSetting.setAppBrightness(value)
  };

  _closeMessage = () => {
    this._animationEnd()
  };

  _close = () => {
    this._cancelTimeout();
    this._restoreBrightness();
    Routing.pop();
  };

  _restoreBrightness = () => {
    const { brightness } = this.state;
    SystemSetting.setAppBrightness(brightness)
  };
}

const height = Style.DEVICE_HEIGHT / 1.8;
const width = Style.DEVICE_WIDTH / 1.1;
const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.8)',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 15,
  },
  containerContent: {
    width: width,
    height: height,
    backgroundColor: Color.white,
    padding: Style.PADDING,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerSafeArea: {
    flex: 1,
    marginTop: Style.PADDING_TOP_SAFE_AREA
  },
  imageQr: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '95%',
    height: '95%',
  },
  title: {
    fontWeight: "500"
  }
});


export default LightBoxQrCodeContainer;
