import React, { Component } from 'react';
import {Linking, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Forms, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import WebView from 'react-native-webview';
import {LinkLegalBySeparator} from '../../../components';
import {LinkLegalSeparator} from '../../../services/app/AppTypes';


class RatingResultContainer extends Component {

  render() {
    const { pollsConfig } = this.props;

    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
         {/*<Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.alignCenter, Texts.textFontWeightBold] }>*/}
         {/*   {strings('title.ratingFinished').toUpperCase()}*/}
         {/* </Text>*/}
         {/* <Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.alignCenter, styles.text] }>*/}
         {/*   {strings('rating.resultThanks')}*/}
         {/* </Text>*/}

          <LinkLegalBySeparator
            legalText={pollsConfig && pollsConfig.rate_text ? pollsConfig.rate_text : ''}
            separatorStart={LinkLegalSeparator.START}
            separatorEnd={LinkLegalSeparator.END}
            onPressLink={() => this.openFirstLink()}
            onPressSecondLink={() => this.openSecondLink()}
            textStyle={[Texts.textNormal, Texts.textColorBlack, Texts.alignCenter, styles.text]}
            textLinkStyle={[Texts.textNormal, Texts.textColorPrimary, Texts.alignCenter, styles.text]}
          />

          <Button
            title={strings('button.finish')}
            containerViewStyle={ [Buttons.containerButtonAllWidth, Forms.width15] }
            buttonStyle={ [Buttons.buttonPrimary, styles.button] }
            textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
            color={Color.white}
            onPress={ this._onPressButton }
          />
        </View>
      </SafeAreaView>
    )
  }

  /** PRIVATE METHODS **/

  openFirstLink() {
    const { pollsConfig } = this.props;
    Linking.openURL(pollsConfig && pollsConfig.first_link ? pollsConfig.first_link : '');
  }

  openSecondLink() {
    const { pollsConfig } = this.props;
    Linking.openURL(pollsConfig && pollsConfig.second_link ? pollsConfig.second_link : '');
  }

  _onPressButton = () => {
    Routing.pop();
  };
}

const styles = StyleSheet.create({
  button: {
    marginTop: Style.PADDING_LESS5
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Style.PADDING,
    //paddingTop: Style.PADDING5 * 2
  },
  containerSafeArea: {
    flex: 1,
    //alignItems: 'center',
    //padding: Style.PADDING,
    //paddingTop: Style.PADDING5 * 2
  },
  text: {
    marginTop: Style.PADDING2,
    marginBottom: Style.PADDING
  }
});

const mapStateToProps = ({ AppReducer }) => {
  const { pollsConfig } = AppReducer;

  return {
    pollsConfig
  }
}


export default connect(mapStateToProps)(RatingResultContainer);
