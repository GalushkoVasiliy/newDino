import React, {Component} from 'react';
import {StyleSheet, Text, View, Image} from 'react-native';

// Actions
import {
  getDinoBPMovementDate,
  getDinoBPMovementId,
  getDinoBPMovementName,
  getDinoBPMovementAmount,
  getDinoBPMovementAmountHD,
  getDinoBPMovementAmountBP, getDinoBPMovementReference
} from 'modules/myAccount/dinoBP/DinoBPActions';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import {localAssets} from '../../../../resources/assets/assets';


class DinoBPCardMovementsDetailContainer extends Component {

  componentDidMount() {
    this._setTitle();
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderContentTop()}
        {this.renderContentBottom()}
      </View>
    );
  }

  renderContentBottom() {
    const { item } = this.props;
    const amount   = getDinoBPMovementAmount(item);
    const amountBP = getDinoBPMovementAmountBP(item);
    const amountHD = getDinoBPMovementAmountHD(item);

    return (
      <View style={styles.containerContentBottom}>
        <View style={{ flexDirection: 'row', alignItems: 'center'}}>
          <Text style={ [Texts.title, styles.text, {color: Color.greenTextShopPrimary}] }>{strings('label.amount', {value: ""}).toUpperCase()}</Text>
          <Text style={ [Texts.title, Texts.textColorPrimaryText, styles.text, {fontWeight: 'normal'}] }>{amount}</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center'}}>
          <Text style={ [Texts.title, styles.text, {color: Color.greenTextShopPrimary}] }>{strings('label.consumed', {value: ""}).toUpperCase()}</Text>
          <Text style={ [Texts.title, Texts.textColorPrimaryText, styles.text, {fontWeight: 'normal'}] }>{amountHD}</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center'}}>
          <Text style={ [Texts.title, styles.text, {color: Color.greenTextShopPrimary}] }>{strings('label.accumulated', {value: ""}).toUpperCase()}</Text>
          <Text style={ [Texts.title, Texts.textColorPrimaryText, styles.text, {fontWeight: 'normal'}] }>{amountBP}</Text>
        </View>

      </View>
    )
  }

  renderContentTop() {
    const { item } = this.props;
    const date = getDinoBPMovementDate(item);
    const reference = getDinoBPMovementReference(item);

    return (
      <View style={styles.containerContentTop}>
        <View style={{flex: 0.2, alignItems: 'center', justifyContent: 'center', }}>
          <Image
            source={ localAssets.icShoppingOnline}
            style={styles.imageTicket}
            resizeMode={'contain'}
          />
        </View>

        <View style={{ flex: 0.8, alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: Style.PADDING }}>
          <Text style={ [Texts.title, Texts.textColorPrimary, {color: Color.greenTextShopPrimary, marginBottom: 0}] }>
            {strings('dinoBP.numberDinoBP', {value: reference} )}
          </Text>
          <Text style={ [Texts.textNormal, Texts.textColorBlack, styles.text] }>{date}</Text>
        </View>
      </View>
    )
  }

  renderTitle(title) {
    if (!title) {
      return <Text/>
    }

    return(
      <Text style={ [Texts.textNormal, Texts.textColorBlack] } numberOfLines={1}>
        {title}
      </Text>
    )
  }

  /** PRIVATE METHODS **/
  _setTitle = () => {
    const { item, navigation } = this.props;
    const id = getDinoBPMovementId(item);

    navigation.setParams({
      title: id
    });
  };
}

const styles = StyleSheet.create({
  containerContentBottom: {
    padding: Style.PADDING,
    backgroundColor: Color.greenBackground,
    borderRadius: 10,
    margin: Style.PADDING,
    marginTop: 0
  },
  containerContentTop: {
    flexDirection: 'row',
    padding: Style.PADDING,
    margin: Style.PADDING_LESS5,
    marginBottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginBottom: Style.PADDING_LESS5
  },
  imageTicket:{
    tintColor: Color.second,
    width: 90,
    height: 60
  }
});

export default DinoBPCardMovementsDetailContainer;
