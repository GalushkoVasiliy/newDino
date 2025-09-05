import React, { Component } from 'react';
import { Animated, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-elements';
import { verticalScale } from 'react-native-size-matters';
import { connect } from 'react-redux';

// Actions
import { setCmsState } from 'modules/cms/CmsActions';

// Components
import { LinkLegalBySeparator } from 'components';

// Managers
import {
  getRGPDAnalysisText,
  getRGPDAnalysisTitle,
  getRGPDAnalysisUrl,
  getRGPDLocationText,
  getRGPDLocationTitle,
  getRGPDLocationUrl,
  getRGPDWifiText,
  getRGPDWifiTitle,
  getRGPDWifiUrl,
} from 'services/app/manager/AppManager';

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';

// Types
import { LightBoxRGPD } from 'modules/lightBox/LightBoxTypes';
import { LinkLegalSeparator } from 'services/app/AppTypes';
import {
  getRGPDAcceptPoliticsTitle,
  getRGPDEmployeeText,
  getRGPDEmployeeTitle,
  getRGPDEmployeeUrl,
} from '../../services/app/manager/AppManager';
import { CheckBoxItem } from '../../components';

const TRANSITION = 300; // 0.3 seconds

class LightBoxRGPDContainer extends Component {
  constructor(props) {
    super(props);

    this.state = {
      checkBox: false,
      opacity: new Animated.Value(0),
      textRGPD: '',
      titleRGPD: '',
      urlRGPD: '',
    };
  }

  componentDidMount() {
    this._updateCheckBoxValue();
    this._animationStart();
  }

  render() {
    return (
      <Animated.View
        style={[styles.container, { opacity: this.state.opacity }]}>
        <View style={styles.containerContent}>{this.renderContent()}</View>
      </Animated.View>
    );
  }

  renderContent() {
    const { checkBox, textRGPD, titleRGPD, urlRGPD, showCancelButton } =
      this.state;

    return (
      <View style={styles.containerInfo}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            style={[
              Texts.subTitle,
              Texts.alignCenter,
              Texts.textColorPrimary,
              { marginBottom: 0 },
            ]}
            numberOfLines={3}>
            {titleRGPD}
          </Text>
          {/* Checkbox */}
          <View style={styles.containerInfoContent}>
            <LinkLegalBySeparator
              textStyle={[Texts.textNormal, styles.textLegal]}
              textLinkStyle={styles.linkText}
              legalText={textRGPD}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              onPressLink={() => this._onPressLegal(urlRGPD)}
            />
            <CheckBoxItem
              containerStyle={styles.containerInfoCheckBox}
              // textStyle={ [Texts.textNormal, Texts.textColorWhite, styles.textCheckBox] }
              text={''}
              field={'checkBox'}
              checkedIcon={'square'}
              uncheckedIcon={'square-o'}
              checkedColor={Color.primary}
              uncheckedColor={Color.primary}
              // error={error}
              value={checkBox}
              textComponent={
                <View style={{ flex: 1 }}>
                  <LinkLegalBySeparator
                    textStyle={[Texts.textNormal, styles.textLegal]}
                    legalText={textRGPD}
                    separatorStart={LinkLegalSeparator.START}
                    separatorEnd={LinkLegalSeparator.END}
                    onPressLink={() => this._onPressLegal(urlRGPD)}
                  />
                </View>
              }
              onPress={this._handleValueChange}
            />
          </View>
        </ScrollView>

        {/* Error */}
        {/*{*/}
        {/*  error !== null && error.length > 0 && (*/}
        {/*    <View style={styles.containerError}>*/}
        {/*      <Text style={[Texts.textSmall, Texts.textColorWhite]} numberOfLines={2}>{error}</Text>*/}
        {/*    </View>*/}
        {/*  )*/}
        {/*}*/}

        {/* Buttons */}
        <View style={styles.containerInfoContentButtons}>
          {showCancelButton ? (
            <Button
              title={strings('button.rejection')}
              containerViewStyle={styles.containerButtonLeft}
              buttonStyle={[Buttons.buttonWhitePrimaryBorder, styles.button]}
              textStyle={[Buttons.buttonText, Texts.textColorPrimary]}
              onPress={this._onPressCancel}
            />
          ) : (
            <View />
          )}

          <Button
            title={strings('button.accept')}
            containerViewStyle={[
              styles.containerButtonRight,
              { marginLeft: showCancelButton ? Style.PADDING_LESS8 : 0 },
            ]}
            buttonStyle={[Buttons.buttonPrimary, styles.button]}
            textStyle={[Buttons.buttonText, Texts.textColorWhite]}
            disabled={!checkBox || checkBox === false}
            onPress={this._onPressAccept}
          />
        </View>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _animationEnd = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start(finished => {
      finished && this._close();
    });
  };

  _animationEndAndCancel = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start(finished => {
      finished && this._closeAndCancel();
    });
  };

  _animationEndAndSuccess = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
    }).start(finished => {
      finished && this._closeAndAccept();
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

    if (Routing.currentScene() === Routing.lightBoxRGPD) {
      Routing.pop();
      Routing.pop();
    }

    if (callbackSuccess) {
      callbackSuccess();
    }
  };

  _closeAndCancel = () => {
    const { callbackCancel } = this.props;

    Routing.pop();

    if (callbackCancel) {
      callbackCancel();
    }
  };

  _handleValueChange = () => {
    const { checkBox } = this.state;
    this.setState({ checkBox: !checkBox });
  };

  _onPressAccept = () => {
    const { checkBox } = this.state;

    if (!checkBox || checkBox === false) {
      return;
    }

    this._animationEndAndSuccess();
  };

  _onPressCancel = () => {
    this._animationEndAndCancel();
  };

  _onPressLegal = legalLink => {
    this.props.setCmsState({ prop: 'cmsSelect', value: legalLink });
    Routing.pop();
    Routing.route(Routing.cmsFullScreen, {
      title: strings('label.privacyPolicy'),
      onBack: () => this.onBackLegal(),
    });
  };

  onBackLegal = () => {
    const { typeRGPD, callbackSuccess, callbackCancel } = this.props;

    Routing.pop();
    Routing.route(Routing.lightBoxRGPD, {
      typeRGPD: typeRGPD,
      callbackCancel: callbackCancel,
      callbackSuccess: callbackSuccess,
    });
  };

  _updateCheckBoxValue = () => {
    const { rgpdInfo, typeRGPD, registerLegalUrl } = this.props;

    switch (typeRGPD) {
      case LightBoxRGPD.ANALYSIS:
        this.setState({
          checkBox: true, //acceptAnalysis,
          textRGPD: getRGPDAnalysisText(rgpdInfo),
          titleRGPD: getRGPDAnalysisTitle(rgpdInfo),
          urlRGPD: getRGPDAnalysisUrl(rgpdInfo),
          showCancelButton: true,
        });
        break;
      case LightBoxRGPD.LOCATION:
        this.setState({
          checkBox: true, //acceptLocation,
          textRGPD: getRGPDLocationText(rgpdInfo),
          titleRGPD: getRGPDLocationTitle(rgpdInfo),
          urlRGPD: getRGPDLocationUrl(rgpdInfo),
          showCancelButton: true,
        });
        break;
      case LightBoxRGPD.WIFI:
        this.setState({
          checkBox: true, //acceptWifi,
          textRGPD: getRGPDWifiText(rgpdInfo),
          titleRGPD: getRGPDWifiTitle(rgpdInfo),
          urlRGPD: getRGPDWifiUrl(rgpdInfo),
          showCancelButton: true,
        });
        break;
      case LightBoxRGPD.EMPLOYEE:
        this.setState({
          checkBox: true, //acceptWifi,
          textRGPD: getRGPDEmployeeText(rgpdInfo),
          titleRGPD: getRGPDEmployeeTitle(rgpdInfo),
          urlRGPD: getRGPDEmployeeUrl(rgpdInfo),
          showCancelButton: false,
        });
        break;
      case LightBoxRGPD.ACCEPT_POLITICS:
        this.setState({
          checkBox: true, //acceptPolitics,
          textRGPD: strings('consentModal.privacyText'),
          titleRGPD: getRGPDAcceptPoliticsTitle(rgpdInfo),
          urlRGPD: registerLegalUrl,
          showCancelButton: false,
        });
        break;
      default:
        return;
    }
  };
}

const heightButton = verticalScale(35);
const heightHeader = verticalScale(30);
const height = Style.DEVICE_HEIGHT / 2.0;
const width = Style.DEVICE_WIDTH / 1.2;
const buttonCloseSize = verticalScale(25);
const iconSize = verticalScale(12);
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
    alignItems: 'center',
  },
  containerButtonLeft: {
    flex: 1,
    marginRight: Style.PADDING_LESS8,
    marginLeft: 0,
  },
  containerButtonRight: {
    flex: 1,
    marginLeft: Style.PADDING_LESS8,
    marginRight: 0,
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
  containerError: {
    width: '100%',
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: Color.redError,
    padding: Style.PADDING_LESS3,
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
    tintColor: Color.white,
  },
  textLegal: {
    marginBottom: 0,
    marginTop: 0,
  },
  textCheckBox: {
    width: '100%',
  },
  linkText: {
    color: Color.primary,
    textDecorationLine: 'underline',
  },
});

const mapStateToProps = ({ AppReducer, UserExtraInfoReducer, UserReducer }) => {
  const { rgpdInfo, registerLegalText, registerLegalUrl } = AppReducer;
  const { acceptPolitics, acceptAnalysis, acceptLocation, acceptWifi } =
    UserExtraInfoReducer;
  const { accessToken } = UserReducer;
  return {
    rgpdInfo,
    registerLegalText,
    registerLegalUrl,
    acceptPolitics,
    acceptAnalysis,
    acceptLocation,
    acceptWifi,
    accessToken,
  };
};

const mapStateToPropsAction = {
  setCmsState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(LightBoxRGPDContainer);
