import React, { Component } from 'react';
import {View, StyleSheet, Platform, TouchableOpacity, Image, Keyboard} from 'react-native';

import {Button, Text} from 'react-native-elements';

import {connect} from 'react-redux';

// Actions
import {apiGetShop, filterShop, setClearDataShop, setClearFilterShop, setShopState} from 'modules/shop/ShopActions';
import {setCurrentShop} from 'modules/shopHome/ShopHomeActions';
import {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoLocation,
  setUserExtraInfoState
} from 'services/userExtraInfo/UserExtraInfoActions';

// Components
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from '../../../Routing';
import DialogManager from '../../../utils/managers/DialogManager';
import {LightBoxRGPD} from '../../lightBox/LightBoxTypes';

class ShopContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      assets: getAsset(),
    };
  }

  async componentWillMount() {
    await this._setClearFilterShop();
  }

  render(){
    return(
      <View style={{flex: 1}}>
        {this.renderForm()}
      </View>
    )
  };

  renderForm() {
    const { shopIslands, shopCities, idIslandSelect, idCitySelect, error } = this.props;

    return(
      <View style={{ margin: Style.PADDING }}>

        {this.renderButtonCurrentPosition()}

        <Text style={Texts.textNormal}>{strings("fastPass.youCanAlsoSelect")}</Text>

        <TextInputLayoutPickerItem
          data={shopIslands}
          // idSelect={ Platform.OS === 'ios' ? idIslandSelect:idIslandSelect.toString() }
          idSelect={idIslandSelect}
          field={'idIslandSelect'}
          error={error ? error: []}
          onChange={this._onSelectIsland}
          selectedColor={Color.second}
        />

        <TextInputLayoutPickerItem
          data={ shopCities }
          // idSelect={ Platform.OS === 'ios' ? idCitySelect:idCitySelect.toString() }
          idSelect={idCitySelect}
          field={'idCitySelect'}
          error={error ? error: []}
          onChange={this._handleValueChange}
          selectedColor={Color.second}
        />

        <Button
          title={strings('button.search')}
          containerViewStyle={[ Buttons.containerButtonAllWidth ]}
          textStyle={[ styles.buttonText, Texts.textColorWhite ]}
          buttonStyle={[
            Buttons.buttonPrimary,
          ]}
          onPress={() => {this._handleViewChange()}}
        />

      </View>
    )
  }

  renderButtonCurrentPosition() {
    return (
      <View style={[Buttons.buttonWhitePrimaryBorder, {marginBottom: Style.PADDING }]}>
        <TouchableOpacity
          style={[styles.buttonLocation]}
          onPress={() => this._handleViewChange('isCurrentPosition')}
        >
          <Image
            source={localAssets.icMyLocation}
            style={styles.imageLocation}
            resizeMode={"contain"} />
            <Text style={Texts.textNormal}>{strings("shop.nearYou")}</Text>
        </TouchableOpacity>
      </View>
    )
  }

  /** CALLBACKS */
  _callbackCancelLocation = () => {
    //Routing.pop();
  };

  _callbackSuccessLocation = () => {
    this.props.setUserExtraInfoLocation();
    this._getCurrentPosition();
  };

  /** PRIVATE METHODS **/
  _checkExtraInfoGeolocation = () => {
    const { acceptLocation } = this.props;

    if (acceptLocation === true) {
      this._getCurrentPosition();
      return;
    }

    Routing.route(Routing.lightBoxRGPD, {
      typeRGPD: LightBoxRGPD.LOCATION,
      callbackCancel: this._callbackCancelLocation,
      callbackSuccess: this._callbackSuccessLocation,
    });
    return;
  };

  _handleValueChange = (prop, value) => {
    this.props.setShopState({ prop, value });
  };

  async _handleViewChange(isCurrentPosition) {
    const routingProps = {
      isFastPass: true,
      isCurrentPosition: isCurrentPosition ? true : false,
    };
    Keyboard.dismiss();
    Routing.route(Routing.shopMapDetail, routingProps)
  }

  _onSelectIsland = (props, value) => {
    const { shopIslands } = this.props;

    const shopCities = [];

    shopIslands.find((item) => {
      if (item.value === value) {
        item.cities.map((city) => {
          shopCities.push({value: city.value + 1, label: city.label});
        })
      }
    });

    shopCities.sort((a, b) => {
      if(a.label < b.label) return -1;
      if(a.label > b.label) return 1;
      return 0;
    });

    shopCities.unshift({value: '', label: strings("shop.selectALocation")});

    this._handleValueChange(props, value);
    this._handleValueChange('idCitySelect', "");
    this._handleValueChange('shopCities', shopCities);
  };

  _setClearFilterShop = () => {
    this.props.setClearFilterShop();
  };

}

const icon = 54;
const iconSize = icon / 3;
const styles = StyleSheet.create({
  buttonLocation: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  container: {
    flex: 1,
  },
  containerMyShop: {
    flex: 1,
  },
  containerCallout: {
    flex:1,
    padding: 5,
    overflow: 'hidden'
  },
  containerMaps: {
    height: 500,
    alignItems: 'center',
  },
  containerSearch:{
    justifyContent:'flex-end',
  },
  map: {
    position: 'absolute',
    top: 0,
    left: Style.PADDING,
    right: Style.PADDING,
    bottom: Style.PADDING,
    borderRadius: 5,
  },
  image:{
    height: 225,
    width: '100%',
    borderRadius: 10
  },
  imageLocation: {
    width: 32,
    height: 32,
    tintColor: Color.primary,
    marginRight: Style.PADDING_LESS5
  },
  imageMyShop: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.primary,
  },
});

const mapStateToProps = ({ AppReducer, UserExtraInfoReducer, UserReducer, ShopReducer }) => {
  const { imagesBaseHost, imagesPaths, shopIslands, storeSearchConfig } = AppReducer;
  const { data, dataShopFilter, idIslandSelect, idCitySelect,
    shopCities, addressOrPostalCode, isTheFilterApplied, error } = ShopReducer;
  const { defaultPickupShop, x360StoreCode } = UserExtraInfoReducer;
  const { accessToken, storeCode, } = UserReducer;

  return {
    imagesBaseHost, imagesPaths, shopIslands, storeSearchConfig,
    data, dataShopFilter, idIslandSelect, idCitySelect,
    shopCities, addressOrPostalCode, isTheFilterApplied, error,
    defaultPickupShop, x360StoreCode,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiGetShop,
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  filterShop,
  setUserExtraInfoLocation,
  setUserExtraInfoState,
  setShopState,
  setClearFilterShop,
  setClearDataShop,
  setCurrentShop
};

export default connect(mapStateToProps, mapStateToPropsAction)(ShopContainer);
