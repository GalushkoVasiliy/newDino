import React, { Component } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Resources
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';



class WalletCardRestrictionsContainer extends Component {

  componentDidMount() {
    Routing.pop();
  }
  render() {
    const { legalText } = this.props;
    return (
      <View style={styles.container}>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{strings('wallet.addSuccess')}</Text>
        <Text style={[Texts.instructions, Texts.alignCenter, styles.textTitle]}>{strings('wallet.addSuccess')}</Text>
      </View>
    )
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING,
    alignItems: 'center'
  },
  textTitle: {
    color: Color.second,
    padding: Style.PADDING
  },
});


export default WalletCardRestrictionsContainer;
