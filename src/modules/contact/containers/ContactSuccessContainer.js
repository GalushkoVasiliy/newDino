import React, { Component } from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {Button} from 'react-native-elements';

// Resources
import {localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Routing from 'Routing';
import Color from 'resources/values/Color';

class ContactSuccessContainer extends Component {

  render() {
    return(
      <View style={styles.container}>
        <View style={styles.containerImage}>
        <Image
          style={styles.image}
          source={localAssets.imgLetter}
          resizeMode={'contain'}
        />
        </View>

        <View style={styles.containerMessages}>
          {/* Texts */}
          <Text style={ [Texts.title, Texts.textColorSecond, Texts.alignCenter] }>
            {strings('contact.titleSuccess')}
          </Text>
          <Text style={ [Texts.textNormal, Texts.textColorGray, Texts.alignCenter] }>
            {strings('contact.messageSuccess')}
          </Text>

          {/* Buttons */}
          <Button
            title={strings('button.continueShopping')}
            containerViewStyle={ [Buttons.containerButtonAllWidth, { marginTop: Style.PADDING }]}
            buttonStyle={Buttons.buttonWhitePrimaryBorder}
            titleStyle={ [Buttons.buttonText, Texts.textColorPrimary, styles.textButton] }
            onPress={() => this._onPressContinueShopping()}
          />
        </View>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _onPressContinueShopping = () => {
    Routing.pop();
  };
}

const imageSize = Style.DEVICE_WIDTH / 4;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING,
    backgroundColor: Color.white
  },
  containerImage: {
    flex: 0.25,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerMessages: {
    flex: 0.75,
    width: '100%'
  },
  image: {
    width: imageSize,
    height: imageSize,
  },
  textButton: {
    fontWeight: '800'
  }
});

export default ContactSuccessContainer;