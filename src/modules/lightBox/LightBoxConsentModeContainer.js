import React, { Component } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Switch,
  TouchableOpacity,
  View,
} from 'react-native';
import { verticalScale } from 'react-native-size-matters';
import { connect } from 'react-redux';

// Actions
import { setCmsState } from 'modules/cms/CmsActions';
import { setConsentModeState } from 'services/consentMode/ConsentModeActions';

// Components
import {
  ButtonType,
  DinoButton,
  DinoSpacer,
  DinoText,
  LinkLegalBySeparator,
} from 'components';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// Managers
import {
  getRGPDAdvertisingText,
  getRGPDAdvertisingTitle,
  getRGPDAdvertisingUrl,
  getRGPDAnalyticalText,
  getRGPDAnalyticalTitle,
  getRGPDAnalyticalUrl,
  getRGPDFunctionalityText,
  getRGPDFunctionalityTitle,
  getRGPDFunctionalityUrl,
  getRGPDModalText,
  getRGPDModalTitle,
  getRGPDModalUrl,
  getRGPDTechnicalText,
  getRGPDTechnicalTitle,
  getRGPDTechnicalUrl,
} from 'services/app/manager/AppManager';

// Resources
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';

// Types
import analytics from '@react-native-firebase/analytics';
import { LinkLegalSeparator } from 'services/app/AppTypes';
import { getRGPDAcceptPoliticsTitle } from 'services/app/manager/AppManager';

const TRANSITION = 300; // 0.3 seconds

class LightBoxConsentModeContainer extends Component {
  constructor(props) {
    super(props);

    this.state = {
      opacity: new Animated.Value(0),
      textRGPD: '',
      titleRGPD: '',
      urlRGPD: '',
      setOptions: false,
      hiddenClose: false,
      expanded: {
        acceptFunctionality: false,
        acceptAdvertising: false,
        acceptTechnical: false,
        acceptAnalytical: false,
      },
    };
  }

  componentDidMount() {
    const { openOptions, hiddenClose } = this.props;
    if (openOptions) {
      this.setState({ setOptions: true });
    }
    if (hiddenClose) {
      this.setState({ hiddenClose: true });
    }

    this._animationStart();
  }

  render() {
    const { setOptions, hiddenClose } = this.state;
    return (
      <Animated.View
        style={[styles.container, { opacity: this.state.opacity }]}>
        <View
          style={[
            styles.containerContent,
            {
              height: height,
            },
          ]}>
          <DinoSpacer />
          {setOptions && (
            <>
              {!hiddenClose ? (
                <View style={styles.closeButton}>
                  <TouchableOpacity
                    onPress={() => this.setState({ setOptions: false })}>
                    <MaterialIcons
                      name="close"
                      color={Color.primary}
                      size={25}
                    />
                  </TouchableOpacity>
                </View>
              ) : (
                <></>
              )}
              <DinoSpacer size={0.5} />
            </>
          )}
          {setOptions ? this.renderContentOptions() : this.renderContent()}
        </View>
      </Animated.View>
    );
  }

  renderContent() {
    const { rgpdInfo } = this.props;

    return (
      <View style={styles.containerInfo}>
        <DinoText color={Color.primary} size="h4">
          {getRGPDModalTitle(rgpdInfo)}
        </DinoText>

        <View style={styles.flexContainer}>
          <View style={styles.flexContainer}>
            <LinkLegalBySeparator
              textStyle={[Texts.textNormal, styles.textLegal]}
              textLinkStyle={styles.linkText}
              legalText={getRGPDModalText(rgpdInfo)}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              onPressLink={() => this._onPressLegal(getRGPDModalUrl(rgpdInfo))}
            />
          </View>

          <DinoButton
            buttonText={strings('button.setUp')}
            type={ButtonType.OUTLINED}
            buttonStyle={styles.mainButton}
            onPress={this._onPressSetOptions}
          />
          <DinoSpacer size={0.7} />
          <DinoButton
            buttonText={strings('button.rejection')}
            type={ButtonType.OUTLINED}
            buttonStyle={styles.mainButton}
            onPress={this._onPressCancel}
          />
          <DinoSpacer size={0.7} />
          <DinoButton
            buttonText={strings('button.accept')}
            buttonStyle={[styles.mainButton, styles.borderButton]}
            onPress={this._onPressAccept}
          />
        </View>
      </View>
    );
  }

  renderContentOptions() {
    const { expanded } = this.state;
    const {
      rgpdInfo,
      acceptFunctionality,
      acceptAdvertising,
      acceptTechnical,
      acceptAnalytical,
    } = this.props;

    return (
      <View style={styles.containerInfo}>
        <DinoText color={Color.primary} size="h4">
          {strings('consentModal.settings')}
        </DinoText>
        <DinoSpacer />
        <ScrollView showsVerticalScrollIndicator={false}>
          {this._renderItemCheckbox(
            'acceptFunctionality',
            expanded.acceptFunctionality,
            getRGPDFunctionalityTitle(rgpdInfo),
            getRGPDFunctionalityUrl(rgpdInfo),
            getRGPDFunctionalityText(rgpdInfo),
            acceptFunctionality,
          )}
          <DinoSpacer size={0.4} border borderColor={Color.lightGrey} />
          <DinoSpacer size={0.4} />
          {this._renderItemCheckbox(
            'acceptAdvertising',
            expanded.acceptAdvertising,
            getRGPDAdvertisingTitle(rgpdInfo),
            getRGPDAdvertisingUrl(rgpdInfo),
            getRGPDAdvertisingText(rgpdInfo),
            acceptAdvertising,
          )}
          <DinoSpacer size={0.4} border borderColor={Color.lightGrey} />
          <DinoSpacer size={0.4} />
          {this._renderItemCheckbox(
            'acceptTechnical',
            expanded.acceptTechnical,
            getRGPDTechnicalTitle(rgpdInfo),
            getRGPDTechnicalUrl(rgpdInfo),
            getRGPDTechnicalText(rgpdInfo),
            acceptTechnical,
          )}
          <DinoSpacer size={0.4} border borderColor={Color.lightGrey} />
          <DinoSpacer size={0.4} />
          {this._renderItemCheckbox(
            'acceptAnalytical',
            expanded.acceptAnalytical,
            getRGPDAnalyticalTitle(rgpdInfo),
            getRGPDAnalyticalUrl(rgpdInfo),
            getRGPDAnalyticalText(rgpdInfo),
            acceptAnalytical,
          )}
          <DinoSpacer size={0.4} border borderColor={Color.lightGrey} />
          <DinoSpacer size={0.4} />
        </ScrollView>

        <DinoButton
          buttonText={strings('button.saveSettings')}
          buttonStyle={[styles.mainButton, styles.borderButton]}
          onPress={this._onPressCancel}
        />
      </View>
    );
  }

  _renderItemCheckbox(
    keyExpanded,
    expanded,
    legalText,
    legalLink,
    message,
    value,
  ) {
    return (
      <View
        style={{
          flex: 1,
        }}>
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
            alignContent: 'center',
            justifyContent: 'center',
          }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              flexDirection: 'row',
              marginVertical: Style.PADDING_LESS1,
              textAlignVertical: 'bottom',
            }}>
            <View
              style={{
                flex: 1,
                marginRight: Style.PADDING_LESS5,
              }}>
              <TouchableOpacity
                onPress={() =>
                  this._onPressSetExpanded(keyExpanded, !expanded)
                }>
                <LinkLegalBySeparator
                  textStyle={[
                    Texts.textNormal,
                    Texts.alignLeft,
                    { marginTop: Style.PADDING_LESS3 },
                  ]}
                  legalText={legalText}
                  separatorStart={LinkLegalSeparator.START}
                  separatorEnd={LinkLegalSeparator.END}
                  onPressLink={() => this._onPressLegal(legalLink)}
                />
              </TouchableOpacity>
            </View>
            {keyExpanded === 'acceptFunctionality' ? (
              <DinoText color={Color.primary} styles={{ alignSelf: 'center' }}>
                {strings('consentModal.alwaysActive')}
              </DinoText>
            ) : (
              <Switch
                trackColor={{ false: '#DDDDDD', true: Color.primary }}
                thumbColor={'#FFFFFF'}
                ios_backgroundColor="#DDD"
                style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                onValueChange={() =>
                  this.props.setConsentModeState({
                    prop: [keyExpanded],
                    value: !value,
                  })
                }
                value={value}
              />
            )}
          </View>
          <DinoSpacer horizontal size={0.2} />

          <TouchableOpacity
            onPress={() => this._onPressSetExpanded(keyExpanded, !expanded)}
            style={{
              justifyContent: 'center',
              alignContent: 'center',
            }}>
            <MaterialIcons
              name={expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
              size={25}
              color={Color.primary}
            />
          </TouchableOpacity>
        </View>

        <View>
          {expanded ? (
            <>
              <DinoSpacer size={0.2} />
              <DinoText color={Color.primaryText} justifyText>
                {message}
              </DinoText>
              <DinoSpacer size={0.5} />
            </>
          ) : (
            <></>
          )}
        </View>
      </View>
    );
  }

  _updateCheckBoxValue = () => {
    const { acceptPolitics, rgpdInfo, registerLegalText, registerLegalUrl } =
      this.props;

    this.setState({
      checkBox: acceptPolitics,
      textRGPD: registerLegalText,
      titleRGPD: getRGPDAcceptPoliticsTitle(rgpdInfo),
      urlRGPD: registerLegalUrl,
      showCancelButton: true,
    });
  };

  /** PRIVATE METHODS **/
  _animationEnd = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
      useNativeDriver: true,
    }).start(finished => {
      finished && this._close();
    });
  };

  _animationEndAndCancel = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
      useNativeDriver: true,
    }).start(finished => {
      finished && this._closeAndCancel();
    });
  };

  _animationEndAndSuccess = () => {
    console.log('=== ANIMATION END AND SUCCESS ===');
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 0,
      useNativeDriver: true,
    }).start(finished => {
      console.log('Animation finished:', finished);
      if (finished) {
        console.log('Calling _closeAndAccept...');
        this._closeAndAccept();
      } else {
        console.log('Animation not finished, not calling _closeAndAccept');
      }
    });
  };

  _animationStart = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  _close = () => {
    Routing.pop();
  };

  _closeAndAccept = () => {
    const { callbackSuccess } = this.props;
    
    console.log('=== CLOSE AND ACCEPT ===');
    console.log('callbackSuccess:', callbackSuccess);
    console.log('callbackSuccess type:', typeof callbackSuccess);

    Routing.pop();

    if (Routing.currentScene() === Routing.lightBoxConsentMode) {
      Routing.pop();
      Routing.pop();
    }

    if (callbackSuccess) {
      console.log('Calling callbackSuccess...');
      callbackSuccess();
    } else {
      console.log('callbackSuccess is undefined or null!');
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
    console.log('=== CONSENT MODE ACCEPT PRESSED ===');
    console.log('callbackSuccess prop:', this.props.callbackSuccess);
    console.log('callbackSuccess type:', typeof this.props.callbackSuccess);
    
    this.props.setConsentModeState({
      prop: 'acceptFunctionality',
      value: true,
    });

    this.props.setConsentModeState({
      prop: 'acceptAdvertising',
      value: true,
    });

    this.props.setConsentModeState({
      prop: 'acceptTechnical',
      value: true,
    });

    this.props.setConsentModeState({
      prop: 'acceptAnalytical',
      value: true,
    });

    this.props.setConsentModeState({
      prop: 'userShownModal',
      value: true,
    });

    analytics().setConsent({
      analytics_storage: true,
      ad_storage: true,
      ad_user_data: true,
      ad_personalization: true,
    });

    analytics().setAnalyticsCollectionEnabled(true);

    console.log('Calling _animationEndAndSuccess...');
    this._animationEndAndSuccess();
  };

  _onPressCancel = () => {
    const {
      acceptFunctionality,
      acceptAdvertising,
      acceptTechnical,
      acceptAnalytical,
    } = this.props;

    this.props.setConsentModeState({
      prop: 'userShownModal',
      value: true,
    });

    this.props.setConsentModeState({
      prop: 'acceptFunctionality',
      value: true,
    });

    analytics().setConsent({
      analytics_storage: acceptAnalytical,
      ad_storage: acceptTechnical,
      ad_user_data: acceptFunctionality,
      ad_personalization: acceptAdvertising,
    });

    if (acceptAnalytical) {
      analytics().setAnalyticsCollectionEnabled(true);
    } else {
      analytics().setAnalyticsCollectionEnabled(false);
    }

    this._animationEndAndCancel();
  };

  _onPressSetOptions = () => {
    this.setState({ setOptions: !this.state.setOptions });
  };

  _onPressSetExpanded = (key, value) => {
    this.setState({ expanded: { ...this.expanded, [key]: value } });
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
    Routing.route(Routing.lightBoxConsentMode, {
      typeRGPD: typeRGPD,
      callbackCancel: callbackCancel,
      callbackSuccess: callbackSuccess,
    });
  };
}

// LightBoxConsentModeContainer.proptypes = {
//   typeRGPD: PropTypes.string.isRequired,
//   callbackCancel: PropTypes.func.isRequired,
//   callbackSuccess: PropTypes.func.isRequired,
// };

const heightButton = verticalScale(35);
const height = Style.DEVICE_HEIGHT / 1.6;
const iconSize = verticalScale(12);
const radius = 10;
const styles = StyleSheet.create({
  button: {
    height: heightButton,
    marginTop: 0,
  },
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.6)',
    position: 'absolute',
    bottom: 0,
    top: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  containerButton: {
    marginLeft: 0,
    marginRight: 0,
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING_LESS5,
  },
  containerContent: {
    width: '100%',
    height: height,
    backgroundColor: Color.white,
    alignItems: 'center',
    borderRadius: radius,
    marginLeft: 0,
    marginRight: 0,
  },
  containerInfo: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Style.PADDING,
    paddingBottom: Style.PADDING2,
    backgroundColor: Color.white,
    width: Style.DEVICE_WIDTH,
  },
  imageIcon: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.primary,
  },
  mainButton: {
    height: 'auto',
    paddingVertical: Style.PADDING_LESS8,
  },
  borderButton: {
    borderWidth: 3,
    borderColor: Color.primary,
    borderRadius: 5,
  },
  linkText: {
    textDecorationLine: 'underline',
    color: Color.primary,
  },
  flexContainer: {
    flex: 1,
  },
  closeButton: {
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'flex-end',
    width: '100%',
    paddingRight: Style.PADDING_LESS9,
  },
});

const mapStateToProps = ({ AppReducer, UserReducer, ConsentModeReducer }) => {
  const { rgpdInfo, registerLegalText, registerLegalUrl } = AppReducer;
  const { accessToken } = UserReducer;
  const {
    acceptFunctionality,
    acceptAdvertising,
    acceptTechnical,
    acceptAnalytical,
  } = ConsentModeReducer;
  return {
    rgpdInfo,
    registerLegalText,
    registerLegalUrl,
    accessToken,
    acceptFunctionality,
    acceptAdvertising,
    acceptTechnical,
    acceptAnalytical,
  };
};

const mapStateToPropsAction = {
  setCmsState,
  setConsentModeState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(LightBoxConsentModeContainer);
