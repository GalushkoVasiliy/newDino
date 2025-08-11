import React, { Component } from 'react';
import {Animated, Image, Keyboard, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';
// Actions
import {setCheckoutState} from 'modules/checkout/CheckoutAction';

// Components
import {FloatingCloseButton, TextInputLayoutItem} from '../../components';

// Managers
import FormValidationManager from 'utils/managers/FormValidationManager'

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Forms, Style, Texts} from 'resources/styles'
import Color from 'resources/values/Color';
import Routing from 'Routing';
import {getAsset} from '../../resources/assets/assets';


const TRANSITION = 300;  // 0.3 seconds

class LightBoxPasswordContainer extends Component<Props> {

  constructor(props) {
    super(props);
    this.state = {
      error: null,
      opacity: new Animated.Value(0),
      assets: getAsset(),
      showPassword: false
    };
  }

  componentDidMount() {
    this._animationStart();
  }

  render() {
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        <View style={styles.containerContent}>
          <ScrollView
            style={styles.containerScrollView}
            keyboardDismissMode={'interactive'}
            keyboardShouldPersistTaps={'handled'}
          >
            {this.renderCloseButton()}
            {this.renderHeader()}
            {this.renderContent()}
          </ScrollView>
        </View>
      </Animated.View>
    );
  }

  renderCloseButton() {
    return (
      <FloatingCloseButton
        containerStyle={styles.containerCloseButton}
        onPress={() => this._animationEnd()}
      />
    )
  }

  renderContent() {
    const { assets, error, showPassword } = this.state;
    const { password, description } = this.props;

    return (
      <View style={styles.containerInput}>
        <Text style={ [Texts.textNormal, Texts.textColorGray, styles.textMessage] }>
          {description || strings('lightBox.messageUserPassword')}
        </Text>

        <View style={styles.input}>
          {/* Password */}
          <View style={{ width: "100%" }}>
            <TextInputLayoutItem
              reference={(input) => this.password = input}
              placeholder={strings('placeholder.password')}
              value={password}
              field={'password'}
              autoCapitalize={'none'}
              returnKey={'done'}
              secureTextEntry={!showPassword}
              selectTextOnFocus={true}
              error={error}
              onValueChange={this._handleValueChange}
              onPressCurrent={() => (this.password) ? this.password.focus() : {}}
              onSubmitting={() => Keyboard.dismiss()}
            />
            <TouchableOpacity
              style={Forms.viewEyesPassword}
              onPress={() => this.setState({showPassword: !showPassword})} >
              <Image
                source={assets.eye}
                style={Forms.viewEyesPasswordImage}
              />
            </TouchableOpacity>
          </View>

          <Button
            title={strings('button.continue')}
            containerViewStyle={ [Buttons.containerButtonAllWidth, {marginTop: 15}] }
            buttonStyle={ Buttons.buttonPrimary }
            textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
            onPress={this._onPressContinue}
          />
        </View>
      </View>
    );
  }

  renderHeader() {
    return (
      <View style={styles.containerHeader}>
        <Text style={ [Texts.title, Texts.textColorPrimary, Texts.alignLeft] }>
          {strings('title.introduceYourPassword')}
        </Text>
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

  _animationStart = () => {
    Animated.timing(this.state.opacity, {
      duration: TRANSITION,
      toValue: 1,
    }).start();
  };

  _close = async () => {
    await Routing.pop();
    if(Routing.lightBoxPassword === Routing.currentScene()) {
      Routing.pop();
    }
  };

  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _onPressContinue = async() => {
    Keyboard.dismiss();

    // --- 1. Validate form
    const { password } = this.props;
    const error = await FormValidationManager.formPassword(password);
    if (error !== null) {
      this.setState({
        error
      });
      return;
    }

    this._animationEnd();
    if (this.props.callBackSuccess) {
      this.props.callBackSuccess();
    }
  };
}

const height = Style.DEVICE_HEIGHT / 1.8;
const width  = Style.DEVICE_WIDTH / 1.2;
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.8)',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerCloseButton: {
    position: 'relative',
    alignSelf: 'flex-end',
    padding: 10
  },
  containerContent: {
    width: width,
    height: height,
    backgroundColor: Color.white,
    alignItems: 'center',
    borderRadius: 10
  },
  containerHeader: {
    width: '100%',
    justifyContent: 'center',
  },
  containerInput: {
    width: '100%',
  },
  containerScrollView: {
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
    paddingLeft: Style.PADDING2,
    paddingRight: Style.PADDING2
  },
  input: {
    marginTop: 10
  },
  textMessage: {
    marginTop: 10,
    marginBottom: 10
  }
});

const mapStateToProps = ({ CheckoutReducer }) => {
  const { password } = CheckoutReducer;
  return { password };
};

const mapStateToPropsAction = {
  setCheckoutState
};

export default connect(mapStateToProps, mapStateToPropsAction)(LightBoxPasswordContainer);
