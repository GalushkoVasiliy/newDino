import React from 'react';
import {Image, ScrollView, Text, View} from 'react-native';
import {Button} from 'react-native-elements';
import RNRestart from 'react-native-restart';

// Resources
import {strings} from '../../resources/locales/i18n';
import {localAssets} from '../../resources/assets/assets';
import {Buttons, Texts} from '../../resources/styles';

// Styles
import {appCrashStyle} from './appCrash.style';

class AppCrashContainer extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      error: false,
      message: ""
    };
  }

  componentDidCatch(error, errorInfo) {
    console.log("componentDidCatch - Error: ", error);
    console.log("componentDidCatch - ErrorInfo: ", errorInfo);

    this.setState({
      error: true,
      message: `Error Info:\n${errorInfo.componentStack.toString()}\n\nError:\n${error.toString()}`
    });
  }

  render() {
    // Error
    if (this.state.error) {
      return this.renderError();
    }

    // No error
    return this.props.children;
  }

  renderButtonRestart = () => {
    const title = strings('button.restartApp');

    return(
      <Button
        title={title}
        containerViewStyle={appCrashStyle.containerButton}
        buttonStyle={ [Buttons.containerButtonAllWidth, Buttons.buttonPrimary, appCrashStyle.button] }
        titleStyle={ [Texts.textButton, Texts.textColorWhite, Texts.alignCenter, Texts.textFontWeightBold] }
        onPress={this._onPressRestart}
      />
    );
  };

  renderError() {
    return (
      <View style={appCrashStyle.containerError}>
        {this.renderErrorHeader()}
        {this.renderErrorMessage()}
        {this.renderButtonRestart()}
      </View>
    )
  }

  renderErrorHeader() {
    return (
      <View style={appCrashStyle.containerErrorHeader}>
        <Image
          style={appCrashStyle.imageLogo}
          source={localAssets.imgLogo}
          resizeMode={'contain'}
        />
        <Text style={ [Texts.textNormal, Texts.alignCenter, appCrashStyle.textCrash] }>
          {strings('error.appCrash')}
        </Text>
      </View>
    )
  }

  renderErrorMessage() {
    if (!__DEV__) {
      return null;
    }

    return (
      <ScrollView>
        <Text style={ [Texts.textSmaller, Texts.alignCenter, Texts.textColorRed, appCrashStyle.textCrashMessage] }>
          {this.state.message}
        </Text>
      </ScrollView>
    )
  }

  /** PRIVATE METHODS **/
  _onPressRestart = () => {
    RNRestart.Restart();
  };
}

export default AppCrashContainer;
