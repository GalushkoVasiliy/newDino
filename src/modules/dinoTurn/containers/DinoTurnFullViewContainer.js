import React, {Component} from 'react';
import {Platform, SafeAreaView, ScrollView, StyleSheet, Switch, Text, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {getDinoTurnSectionNameById} from 'services/app/AppActions';
import {getItemSectionId, getItemTurnValue, getItemTurnUser} from 'modules/dinoTurn/DinoTurnActions';
import {getShopDinoTurnThreshold} from 'modules/shopHome/ShopHomeActions';
import {apiPutCustomerExtraInfo, setUserExtraInfoState} from 'services/userExtraInfo/UserExtraInfoActions';

// Components
import {FloatingCloseButton} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';

class DinoTurnFullViewContainer extends Component {

  render() {
    return (
      <SafeAreaView style={styles.container}>
        {this.renderContentTop()}
        <ScrollView>
          {this.renderContentInfo()}
          {this.renderContentBottom()}
        </ScrollView>
      </SafeAreaView>
    )
  }

  renderContentBottom() {
    const { sendDinoTurnPush, shop } = this.props;
    const dinoTurnThreshold = getShopDinoTurnThreshold(shop);

    return (
      <View style={styles.containerContentBottom}>
        <Switch
          value={sendDinoTurnPush}
          thumbColor={sendDinoTurnPush ? Color.switchThumbOn : Color.switchThumbOff }
          trackColor={{ false: Color.switchTrackOff, true: Color.switchTrackOn }}
          onValueChange={(value) => this._handleValueChange('sendDinoTurnPush', value)}
        />
        <Text style={ [Texts.textNormal, Texts.textColorWhite, styles.textSwitch] }>
          {strings('dinoTurn.notify', {count: dinoTurnThreshold})}
        </Text>
      </View>
    )
  }

  renderContentInfo() {
    const { item, x360Sections } = this.props;
    const sectionId   = getItemSectionId(item);
    const turnCurrent = getItemTurnValue(item);
    const turnUser    = getItemTurnUser(item);
    const title       = getDinoTurnSectionNameById(x360Sections, sectionId);

    return (
      <View style={styles.containerContentInfo}>
        {/* Current number */}
        <View style={styles.containerContentInfoCurrent}>
          <Text style={ [Texts.textSmall, Texts.textColorWhite, Texts.alignCenter] }>{strings('dinoTurn.attending').toUpperCase()}</Text>
          <View style={styles.containerCurrentNumber}>
            <Text style={ [Texts.titleBigger, Texts.textColorWhite, Texts.alignCenter, styles.text] }>{turnCurrent}</Text>
          </View>
        </View>
        {/* User number */}
        <View style={styles.containerContentInfoUser}>
          <Text style={ [Texts.titleBigger, Texts.textColorWhite, styles.textTurn] }>{turnUser}</Text>
          <Text style={ [Texts.titleBigger, Texts.textColorWhite] }>{title.toUpperCase()}</Text>
        </View>
      </View>
    )
  }

  renderContentTop() {
    return (
      <FloatingCloseButton
        containerStyle={styles.containerCloseButton}
        imageStyle={styles.imgClose}
        onPress={this._onPressClose}
      />
    )
  }

  /** PRIVATE METHODS **/
  _handleValueChange = async(prop, value) => {
    await this.props.setUserExtraInfoState({ prop, value });
    this.props.apiPutCustomerExtraInfo({...this.props, hideAlert: true});
  };

  _onPressClose = () => {
    Routing.pop();
  };
}

const fontSizeTurn = Style.DEVICE_WIDTH / 2.5;
const fontSize     = fontSizeTurn <= 200 ? fontSizeTurn : 200;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    ...Platform.select({
      ios: {
        paddingTop: Style.NAV_BAR_STATUS_HEIGHT,
      }
    }),
    backgroundColor: Color.primary,
  },
  containerCloseButton: {
    position: 'relative',
    alignSelf: 'flex-end',
    padding: Style.PADDING
  },
  containerContentBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Color.lightGrey,
    padding: Style.PADDING
  },
  containerContentInfo: {
    flex: 1,
    alignItems: 'center',
    paddingTop: Style.PADDING2,
    paddingBottom: Style.PADDING2
  },
  containerContentInfoCurrent: {
    alignItems: 'center'
  },
  containerContentInfoUser: {
    alignItems: 'center'
  },
  containerContentTop: {
    flex: 0.15,
    height: Style.NAV_BAR_HEIGHT,
    justifyContent: 'center',
    alignItems: 'flex-end'
  },
  containerCurrentNumber: {
    width: Style.DEVICE_WIDTH / 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Color.white,
    marginTop: Style.PADDING_LESS1,
    marginBottom: Style.PADDING
  },
  imgClose: {
    tintColor: Color.white
  },
  text: {
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5
  },
  textSwitch: {
    paddingLeft: Style.PADDING_LESS5
  },
  textTurn: {
    fontSize: fontSize,
    marginBottom: 0
  }
});

const mapStateToProps = ({ AppReducer, ShopHomeReducer, UserExtraInfoReducer }) => {
  const { x360Sections } = AppReducer;
  const { shop } = ShopHomeReducer;
  const { sendDinoTurnPush } = UserExtraInfoReducer;
  return {
    x360Sections,
    shop,
    sendDinoTurnPush
  }
};

const mapStateToPropsAction = {
  apiPutCustomerExtraInfo,
  setUserExtraInfoState
};

export default connect(mapStateToProps, mapStateToPropsAction)(DinoTurnFullViewContainer);