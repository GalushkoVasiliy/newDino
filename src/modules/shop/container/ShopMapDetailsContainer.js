import React, { Component } from 'react';
import {View, StyleSheet, FlatList} from 'react-native';

import {connect} from 'react-redux';

// Actions
import {apiGetShop, filterShop, setClearDataShop, setClearFilterShop, setShopState} from 'modules/shop/ShopActions';
import {getShopsX360, setCurrentShop} from 'modules/shopHome/ShopHomeActions';
import {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoLocation,
  setUserExtraInfoState
} from 'services/userExtraInfo/UserExtraInfoActions';

// Components
import {NoData} from 'components';


// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import ItemShopMap from '../components/ItemShopMap';
import {Text} from 'react-native-elements';
import {getShopFastPass} from '../../shopHome/ShopHomeActions';
import DialogManager from '../../../utils/managers/DialogManager';
import {LightBoxRGPD} from '../../lightBox/LightBoxTypes';
import Geolocation from "@react-native-community/geolocation";


class ShopContainer extends Component {

  constructor(props) {
    super(props);

    this.state = {
      assets: getAsset(),
      shops: [],
      numberOfGetShops:1,
      loading: false,
      userPosition: null,
      region: null,
    };
  }

  async componentDidMount(){
    const {acceptLocation, isCurrentPosition, isFastPass} = this.props;
    if (isFastPass) {
      if (isCurrentPosition) {
        if (acceptLocation) {
          this._getCurrentPosition();
        } else {
          this._filterShop();
          this._checkGeolocationPermission();
        }
      } else {
        if (acceptLocation) {
          this._getCurrentPosition("isFilterWithIsland");
        } else {
          this._filterShop("isFilterWithIsland");
        }
      }
    }
  }

  render(){
    return(
      <View style={{flex: 1}}>
        {this.renderTitle()}
        {this.renderListShop()}
      </View>
    )
  };

  renderTitle(){
    return(
      <View style={styles.containerTitle}>
        <Text style={[Texts.title, Texts.textColorBlack]}>{strings("shop.storeListing")}</Text>
      </View>
    )
  }

  renderListShop(){
    const { dataShopFilter, isFastPass } = this.props;
    const data = isFastPass ? getShopFastPass(dataShopFilter) : getShopsX360(dataShopFilter)
    return(
      <FlatList
        extraData={dataShopFilter}
        data={data}
        removeClippedSubviews={false}
        keyExtractor={ (item, index) => index.toString() }
        renderItem={({ item }) => this._renderItem(item)}
        ListEmptyComponent={this._renderEmptyList()}
        onEndReachedThreshold={1}
      />
    )
  }

  _renderEmptyList = () => {
    const {isTheFilterApplied} = this.props;
    if (!isTheFilterApplied){
      return (<View/>)
    }

    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('shop.emptyList')}
      </NoData>
    );
  };


  _renderItem (shop) {
    const { assets } = this.state;
    return(
      <ItemShopMap
        clock={assets.clock}
        locationPin={localAssets.icMarkerList}
        home={assets.home}
        phone={assets.phone}
        onPress={() => this._onPressMarker(shop)}
        onPressSelectShop={() => this._onPressSelectShop(shop)}
        iconSize={iconSize}
        shop={shop}
        changeShop={this.props.changeShop !== undefined ? this.props.changeShop: false}
      />
    )
  }

  /** CALLBACKS */
  _callbackCancelLocation = () => {
    //Routing.pop();
  };

  _callbackSuccessLocation = async () => {
    this.props.setUserExtraInfoLocation();
    this._getCurrentPosition();
  };

  /** PRIVATE METHODS */
  async _apiPutCustomerExtraInfo(idShop) {
    await this.props.setUserExtraInfoState({
      prop: 'defaultPickupShop',
      value: idShop
    });
    this.props.apiPutCustomerExtraInfo(this.props);
  };

  _checkGeolocationPermission = () => {
    Routing.route(Routing.lightBoxRGPD, {
      typeRGPD: LightBoxRGPD.LOCATION,
      callbackCancel: this._callbackCancelLocation,
      callbackSuccess: this._callbackSuccessLocation,
    });
    return;
  };

  async _filterShop(isWithFilter) {
    const {userPosition} = this.state;
    await this.props.filterShop(userPosition, true, isWithFilter);
  }

  _getCurrentPosition = async(isWithFilter) => {
    if (__DEV__) console.log({navigator});
    await Geolocation.getCurrentPosition(
      async (position) => {
        await this.setState({
          region: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          userPosition: position.coords
        }, () => this._filterShop(isWithFilter))
        // this._setClearFilterShop();
      },
      () => {
        DialogManager.singleAlert(strings('fastPass.cantGeolocation'));
      }
    );
  };

  _handleValueChange = (prop, value) => {
    this.props.setShopState({ prop, value });
  };

  async _onPressSelectShop(shop){
    if (__DEV__) console.log('shop: ', shop);
    const {isFastPass} = this.props;
    if (isFastPass){
      return Routing.route(Routing.fastPassAffluence, {otherShop: shop, loadOtherShop: true});
    }

    this.props.setCurrentShop(shop);
    await this.props.setUserExtraInfoState({
      prop: 'x360StoreCode',
      value: shop.offline_store_code
    });
    this.props.apiPutCustomerExtraInfo({'x360StoreCode': shop.offline_store_code, hideAlert: true});
    return Routing.popTo(Routing.shopHome);
  }

  _onPressMarker(marker){
    Routing.route(Routing.shopDetails, { shopSelect: marker });
  }

  _setClearFilterShop = async() => {
    await this.props.setClearFilterShop();
  };

}

const icon = 54;
const iconSize = icon / 3;
const styles = StyleSheet.create({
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
  containerTitle: {
    padding: Style.PADDING,
    paddingBottom: Style.PADDING_LESS5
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
  imageMyShop: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.primary,
  }
});

const mapStateToProps = ({ AppReducer, UserExtraInfoReducer, UserReducer, ShopReducer }) => {
  const { imagesBaseHost, imagesPaths, shopIslands } = AppReducer;
  const { data, dataShopFilter, idIslandSelect, idCitySelect,
    shopCities, addressOrPostalCode, isTheFilterApplied, error } = ShopReducer;
  const { acceptLocation, defaultPickupShop, x360StoreCode } = UserExtraInfoReducer;
  const { accessToken, storeCode, } = UserReducer;

  return {
    imagesBaseHost, imagesPaths, shopIslands,
    data, dataShopFilter, idIslandSelect, idCitySelect,
    shopCities, addressOrPostalCode, isTheFilterApplied, error,
    acceptLocation, defaultPickupShop, x360StoreCode,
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
  setClearDataShop,
  setClearFilterShop,
  setCurrentShop
};

export default connect(mapStateToProps, mapStateToPropsAction)(ShopContainer);
