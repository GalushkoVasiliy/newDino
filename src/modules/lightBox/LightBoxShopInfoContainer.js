import React, { Component } from 'react';
import {Animated, StyleSheet, Text, View, ScrollView} from 'react-native';
import {connect} from 'react-redux';
import {verticalScale} from 'react-native-size-matters';
import {Button} from 'react-native-elements';
// Actions
import {setCmsState} from 'modules/cms/CmsActions';

// Components
import {CheckBoxItem, FloatingCloseButton, LinkLegalBySeparator} from 'components';

// Managers
import {
  getRGPDAnalysisText,
  getRGPDAnalysisTitle,
  getRGPDAnalysisUrl,
  getRGPDBeaconsText,
  getRGPDBeaconsTitle,
  getRGPDBeaconsUrl,
  getRGPDLocationText,
  getRGPDLocationTitle,
  getRGPDLocationUrl,
  getRGPDThirdPartyText,
  getRGPDThirdPartyTitle,
  getRGPDThirdPartyUrl,
  getRGPDWifiText,
  getRGPDWifiTitle,
  getRGPDWifiUrl,
} from 'services/app/manager/AppManager';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Forms, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';

const TRANSITION = 300;  // 0.3 seconds

class LightBoxShopInfoContainer extends Component {

  constructor(props) {
    super(props);

    this.state = {
      opacity: new Animated.Value(0),
    };
  }

  componentDidMount() {
    this._animationStart();
  }

  render() {
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        <View style={styles.containerContent}>
          <View style={styles.containerContentWrapper}>
            {this.renderHeader()}
            {this.renderContent()}
          </View>
        </View>
      </Animated.View>
    );
  }

  renderContent() {
    const { text, callbackSuccess } = this.props;

    return(
      <View style={styles.containerInfo}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={[Texts.title, Texts.textColorSecondText, {fontWeight: '600',}]}>
            {text}
          </Text>
        </ScrollView>

        {/* Buttons */}
        {callbackSuccess ?
          <View style={styles.containerInfoContentButtons}>
            <Button
              title={strings('button.changeShop')}
              containerViewStyle={Buttons.containerButtonAllWidth}
              buttonStyle={[Buttons.buttonPrimary, Buttons.backgroundSecond]}
              textStyle={[Buttons.buttonText, Texts.textColorWhite]}
              onPress={this._onPressAccept}
            />
          </View>
          :
          <View/>
        }
      </View>
    );
  }

  renderHeader() {
    return (
      <View style={styles.containerHeader}>
        <FloatingCloseButton
          containerStyle={styles.containerCloseButton}
          imageStyle={styles.imageIcon}
          onPress={this._animationEndAndCancel}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _animationEnd = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start((finished) => {
      finished && this._close()
    });
  };

  _animationEndAndCancel = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start((finished) => {
      finished && this._closeAndCancel()
    });
  };

  _animationEndAndSuccess = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start((finished) => {
      finished && this._closeAndAccept()
    });
  };

  _animationStart = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 1,
    }).start();
  };

  _close = () => {
    Routing.pop();
  };

  _closeAndAccept = () => {
    const { callbackSuccess } = this.props;

    Routing.pop();
    if (Routing.currentScene() === Routing.lightBoxShopInfo){
      Routing.pop();
    }


    if (callbackSuccess) {
      callbackSuccess();
    }
  };

  _closeAndCancel = () => {
    const { callbackCancel } = this.props;

    Routing.pop();
    if (Routing.currentScene() === Routing.lightBoxShopInfo){
      Routing.pop();
    }


    if (callbackCancel) {
      callbackCancel();
    }
  };

  _handleValueChange = () => {
    const { checkBox } = this.state;
    this.setState({ checkBox: !checkBox })
  };

  _onPressAccept = () => {
    this._animationEndAndSuccess();
  };

}

const heightButton = 30;
const heightHeader = 30;
const height = Style.DEVICE_HEIGHT / 2.0;
const width  = Style.DEVICE_WIDTH / 1.2;
const buttonCloseSize = 25;
const iconSize = 25;

const radius = 10;
const styles = StyleSheet.create({
  button: {
    height: heightButton,
    marginTop: 0,
    padding: Style.PADDING_LESS5,
  },
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.6)',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerButtonLeft: {
    flex: 0.5,
    marginRight: Style.PADDING_LESS8,
  },
  containerButtonRight: {
    flex: 0.5,
    marginLeft: Style.PADDING_LESS8,
  },
  containerCloseButton: {
    height: buttonCloseSize,
    width: buttonCloseSize,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Color.white,
    borderRadius: 99,
    padding: 1,
  },
  containerContent: {
    width: width,
    height: height,
    backgroundColor: Color.white,
    alignItems: 'center',
    borderRadius: radius,
    padding: Style.PADDING_LESS8,
  },
  containerContentWrapper: {
    flex: 1,
    width: '100%',
    borderWidth: 1,
    borderColor: Color.white,
    borderRadius: radius,
    padding: Style.PADDING_LESS5,
  },
  containerError: {
    width: '100%',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: Color.redError,
    padding: Style.PADDING_LESS3
  },
  containerHeader: {
    width: '100%',
    height: heightHeader,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  containerInfo: {
    flex: 1,
    justifyContent: 'center',
    padding: Style.PADDING,
  },
  containerInfoCheckBox: {
    flex: 1,
    marginTop: 0,
  },
  containerInfoContent: {
    flex: 1,
    flexDirection: 'row',
    paddingTop: Style.PADDING1,
  },
  containerInfoContentButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Style.PADDING1,
  },
  imageIcon: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.primary,
  },
  textLegal: {
    marginBottom: 0,
    marginTop: 0,
  },
  textCheckBox: {
    width: '100%',
  },
});

export default connect(null, null)(LightBoxShopInfoContainer);

