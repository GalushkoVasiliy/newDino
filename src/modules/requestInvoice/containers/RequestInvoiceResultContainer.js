import React, { Component } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-elements';

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from 'resources/styles';
import Routing from 'Routing';
import Color from 'resources/values/Color';

class RequestInvoiceResultContainer extends Component {
  render() {
    const { message } = this.props;

    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorBlack,
              Texts.alignCenter,
              Texts.textFontWeightBold,
            ]}>
            {strings('title.invoiceSent').toUpperCase()}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorBlack,
              Texts.alignCenter,
              styles.text,
            ]}>
            {message}
          </Text>
          <Button
            title={strings('button.continue').toUpperCase()}
            containerViewStyle={[
              Buttons.containerButtonAllWidth,
              Forms.width15,
            ]}
            buttonStyle={[Buttons.buttonPrimary, styles.button]}
            textStyle={[Buttons.buttonText, Texts.textColorWhite]}
            color={Color.white}
            onPress={this._onPressButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  /** PRIVATE METHODS **/
  _onPressButton = () => {
    Routing.pop();
  };
}

const styles = StyleSheet.create({
  button: {
    marginTop: Style.PADDING_LESS5,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Style.PADDING,
  },
  containerSafeArea: {
    flex: 1,
  },
  text: {
    marginTop: Style.PADDING2,
    marginBottom: Style.PADDING,
  },
});

export default RequestInvoiceResultContainer;
