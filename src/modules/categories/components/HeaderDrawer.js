import React, { Component } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';

// Components
import { FloatingCloseButton } from '../../../components';

// Managers
import {
  filterGetActiveShopFastPass,
  searchMyShop,
} from '../../shop/managers/ManagerShop';

// Resources
import { getAsset } from '@assets/assets';
import { strings } from '../../../resources/locales/i18n';
import { Style, Texts } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import Routing from '../../../Routing';
import { localAssets } from '../../../resources/assets/assets';
import {
  apiGetSopladeraCheck,
  exitOfSopladera,
} from '../../../services/sopladera/SopladeraAction';
import { checkBlackFriday } from '../../blackFriday/BlackFridayActions';

class HeaderDrawer extends Component {
  state = {
    assets: getAsset(),
  };

  render() {
    return (
      <View style={styles.container}>
        <View style={{ flexDirection: 'row', flex: 1 }}>
          {this.renderLocation()}
          {this.renderSchedule()}
          {this.renderSopladera()}
          {this.renderBlackFriday()}
        </View>
        <View style={{ flexDirection: 'row' }}>
          {/*this.renderCloseButton()*/}
        </View>
      </View>
    );
  }

  renderBlackFriday() {
    const { blackFridayStore, blackFridayEnabled } = this.props;

    if (blackFridayStore === false && blackFridayEnabled === false) {
      return <View />;
    }

    return (
      <TouchableOpacity
        style={[styles.containerShop]}
        onPress={() => this.props.checkBlackFriday()}>
        <Text
          style={[
            Texts.textSmall,
            Texts.textColorSecond,
            Texts.alignCenter,
            { marginLeft: Style.PADDING_LESS4, color: Color.black },
          ]}>
          {blackFridayStore
            ? strings('blackFriday.exitBlackFriday')
            : strings('blackFriday.enterBlackFriday')}
        </Text>
      </TouchableOpacity>
    );
  }

  renderCloseButton() {
    return (
      <View style={{ alignItems: 'flex-end', justifyContent: 'center' }}>
        <FloatingCloseButton
          containerStyle={styles.containerClose}
          imageStyle={{ alignItems: 'center', justifyContent: 'center' }}
          onPress={() => this._closeDrawer()}
        />
      </View>
    );
  }

  renderLocation() {
    const {
      blackFridayStore,
      postalCode,
      matched,
      data,
      dataTaquilla,
      defaultPickupShop,
      defaultTaquillaShop,
      sopladeraPostcode,
      timeslotActive,
    } = this.props;
    let textPostalCode = '';

    if (!matched) {
      const myShopDetails = searchMyShop(data, defaultPickupShop);
      textPostalCode =
        myShopDetails && myShopDetails.name ? myShopDetails.name : '';

      if (textPostalCode === '' && dataTaquilla && dataTaquilla.length !== 0) {
        const myTaquillasDetails = searchMyShop(
          dataTaquilla,
          defaultTaquillaShop,
        );
        textPostalCode =
          myTaquillasDetails && myTaquillasDetails.name
            ? myTaquillasDetails.name
            : '';
      }
    } else {
      textPostalCode = postalCode;
    }

    if (postalCode === sopladeraPostcode || blackFridayStore) {
      return <View />;
    }

    return (
      <TouchableOpacity
        style={[
          styles.containerLocation,
          timeslotActive ? styles.containerMidTab : styles.containerFullTab,
        ]}
        onPress={() =>
          Routing.route(Routing.postalCode, {
            onPressLogin: () => Routing.pop(),
            onSelectDeliveryZoneEnd: () =>
              Routing.route(Routing.drawer, { type: 'reset' }),
            showLoginButton: false,
          })
        }>
        {/*        <Image
          style={styles.imagePin}
          source={this.state.assets['location-pin']}
          resizeMode={'center'}
        />*/}
        <Text style={[Texts.textSmall, Texts.textColorSecond]}>
          {strings('button.buyingFor')}
        </Text>
        {textPostalCode ? (
          <View style={styles.containerPostalCode}>
            <Text
              style={[
                Texts.textSmall,
                { color: Color.white, textAlign: 'center' },
              ]}>
              {textPostalCode}
            </Text>
          </View>
        ) : null}
      </TouchableOpacity>
    );
  }

  renderFastPass() {
    const { data, postalCode, sopladeraPostcode } = this.props;

    if (!filterGetActiveShopFastPass(data)) {
      return <View />;
    }

    return (
      <TouchableOpacity
        style={[styles.containerShop]}
        onPress={() => Routing.route(Routing.shop)}>
        <Image
          style={[
            styles.imageShop,
            {
              tintColor:
                sopladeraPostcode === postalCode
                  ? Color.primaryOrange
                  : Color.second,
            },
          ]}
          source={localAssets.icShop}
          resizeMode={'contain'}
        />
        <Text
          style={[
            Texts.textSmall,
            Texts.textColorSecond,
            {
              marginLeft: Style.PADDING_LESS4,
              color:
                sopladeraPostcode === postalCode
                  ? Color.primaryOrange
                  : Color.second,
            },
          ]}>
          {strings('title.fastPass')}
        </Text>
      </TouchableOpacity>
    );
  }

  renderSchedule() {
    const { accessToken, postalCode, sopladeraPostcode, timeslotActive } =
      this.props;
    return (
      timeslotActive && (
        <TouchableOpacity
          style={[styles.containerClock, styles.containerMidTab]}
          onPress={() =>
            accessToken && accessToken.length > 0
              ? Routing.route(Routing.scheduleReservation)
              : Routing.route(Routing.authScene, { getSchedules: true })
          }>
          {/*     <Image
          style={styles.imageClock}
          source={this.state.assets.clock}
          resizeMode={'center'}
        />*/}
          <Text
            style={[
              Texts.textSmall,
              Texts.textColorSecond,
              {
                marginLeft: Style.PADDING_LESS4,
                color:
                  sopladeraPostcode === postalCode
                    ? Color.primaryOrange
                    : Color.second,
              },
            ]}>
            {strings('title.scheduleReservation')}
          </Text>
        </TouchableOpacity>
      )
    );
  }

  renderSopladera() {
    const { sopladeraAccessible, postalCode, sopladeraPostcode } = this.props;

    if (sopladeraAccessible || postalCode === sopladeraPostcode) {
      return (
        <TouchableOpacity
          style={styles.containerShop}
          onPress={() => this._onPresSopladera()}>
          <Text
            style={[
              Texts.textSmall,
              Texts.textColorSecond,
              {
                marginLeft: Style.PADDING_LESS4,
                color:
                  sopladeraPostcode === postalCode
                    ? Color.primaryOrange
                    : Color.second,
              },
            ]}>
            {postalCode === sopladeraPostcode
              ? strings('title.sopladeraExit')
              : strings('title.sopladera')}
          </Text>
        </TouchableOpacity>
      );
    }

    return <View />;
  }

  /** PRIVATE METHODS **/
  _closeDrawer = () => {
    Routing.drawerClose();
  };

  _onPresSopladera = () => {
    const { postalCode, sopladeraPostcode } = this.props;

    if (postalCode === sopladeraPostcode) {
      return this.props.exitOfSopladera();
    }

    this.props.apiGetSopladeraCheck({ showAlert: true });
  };
}

const iconSize = Style.ICON_SIZE;
const iconSizeClock = iconSize / 1.1;
const iconSizePin = iconSize;
const styles = StyleSheet.create({
  buttonClose: {
    height: iconSize,
    width: iconSize,
    resizeMode: 'contain',
    tintColor: Color.second,
  },
  container: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Color.grayBorderLineHeader,
  },
  containerClose: {
    position: 'relative',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: 10,
  },
  containerFullTab: { flex: 1 },
  containerMidTab: { flex: 0.5 },
  containerLocation: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 0.5,
    borderRightColor: Color.grayBorderLineHeader,
    padding: Style.PADDING_LESS2,
    paddingRight: 0,
  },
  containerClock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 0.5,
    borderLeftColor: Color.grayBorderLineHeader,
    padding: Style.PADDING_LESS2,
    paddingLeft: 0,
  },
  containerShop: {
    flex: 0.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderLeftColor: Color.grayBorderLineHeader,
    padding: Style.PADDING_LESS2,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
    paddingLeft: 0,
  },
  containerPostalCode: {
    margin: Style.PADDING_LESS4,
    padding: Style.PADDING_LESS1,
    paddingLeft: Style.PADDING_LESS4,
    paddingRight: Style.PADDING_LESS4,
    backgroundColor: Color.primary,
    borderColor: Color.primary,
    borderWidth: 1,
    borderRadius: 5,
  },
  imageClock: {
    width: iconSizeClock,
    height: iconSizeClock,
    tintColor: Color.second,
  },
  imagePin: {
    width: iconSizePin,
    height: iconSizePin,
    tintColor: Color.second,
  },
  imageShop: {
    width: iconSizePin,
    height: '100%',
    tintColor: Color.second,
  },
});

const mapStateToProps = ({
  AppReducer,
  CheckoutReducer,
  UserReducer,
  UserExtraInfoReducer,
  ShopReducer,
  SopladeraReducer,
}) => {
  const { postalCode, matched, accessToken } = UserReducer;
  const { data } = ShopReducer;
  const { dataTaquilla } = CheckoutReducer;
  const { defaultPickupShop, defaultTaquillaShop } = UserExtraInfoReducer;
  const { validPostcode } = SopladeraReducer;
  const {
    blackFridayStore,
    blackFridayEnabled,
    sopladeraPostcode,
    sopladeraAccessible,
    timeslotActive,
  } = AppReducer;

  return {
    postalCode,
    matched,
    accessToken,
    data,
    dataTaquilla,
    defaultPickupShop,
    defaultTaquillaShop,
    validPostcode,
    blackFridayStore,
    blackFridayEnabled,
    sopladeraPostcode,
    sopladeraAccessible,
    timeslotActive,
  };
};

const mapStateToPropsAction = {
  apiGetSopladeraCheck,
  exitOfSopladera,
  checkBlackFriday,
};

export default connect(mapStateToProps, mapStateToPropsAction)(HeaderDrawer);
