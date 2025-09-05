import React, { Component } from 'react';
import {View, StyleSheet, Keyboard, FlatList, Platform, ScrollView, Image, TouchableOpacity, Text} from 'react-native';

import {Button} from 'react-native-elements';

import {connect} from 'react-redux';

// Actions
import {apiGetShop, filterShop, setClearDataShop, setShopState} from 'modules/shop/ShopActions';
import {getShopsX360, setCurrentShop} from 'modules/shopHome/ShopHomeActions';
import {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoState
} from 'services/userExtraInfo/UserExtraInfoActions';
import NavBarMain from '../../navigation/NavBarMain';

// Components
import {AsyncImage, NoData, TextInputLayoutItem} from 'components';
import TextInputLayoutPickerItem from 'components/TextInputLayoutPickerItem';
// Resources

import ItemShop from '../components/ItemShop';
import {ShopManager} from '../managers/ManagerShop';

// Resources
import {getAsset} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';

const rangeNumberLoadingShop = 5;


class ShopContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      assets: getAsset(),
      shops: [],
      rangeNumber: rangeNumberLoadingShop,
      numberOfGetShops:1,
      loading: false,
    };
  }

  async componentWillMount() {
    await this._setClearDataShop();
    await this.props.apiGetShop(this.props);
    if (this._userIsLoading()) {
      await this.props.apiGetCustomerExtraInfo(this.props);
    }
  }

  render(){
    return(
      <View style={{flex: 1, backgroundColor: Color.white}}>
        <NavBarMain
          title={"Shops"}
          blackFridayStore={this.props.blackFridayStore}
          sopladeraPostcode={this.props.sopladeraPostcode}
          accessToken={this.props.accessToken}
          postalCode={this.props.postalCode}
        /> 
        {this.renderListShop()}
      </View>
    )
  };

  renderForm(){
    const { addressOrPostalCode, shopIslands, shopCities, idIslandSelect, idCitySelect, error, storeSearchConfig } = this.props;
    const image = ShopManager.getImage(storeSearchConfig)
    const message = ShopManager.getMessage(storeSearchConfig)

    return(
      <View style={{ margin: Style.PADDING }}>

        {
          image ?
            <AsyncImage
              style={styles.image}
              source={{ uri: image}}
              resizeMode={'stretch'}
            />
            :
            <View/>
        }

        {
          image ?
            <Text style={[Texts.textNormal, {marginTop: Style.PADDING}]}>{message}</Text>
            :
            <View/>
        }

        <TextInputLayoutPickerItem
          data={shopIslands}
          idSelect={idIslandSelect }
          field={'idIslandSelect'}
          error={error ? error: []}
          onChange={this._onSelectIsland}
          selectedColor={Color.second}
        />

        <TextInputLayoutPickerItem
          data={ shopCities }
          idSelect={ idCitySelect }
          field={'idCitySelect'}
          error={error ? error: []}
          onChange={this._handleValueChange}
          selectedColor={Color.second}
        />

        <TextInputLayoutItem
          reference={(input) => this.city = input}
          placeholder={strings('shop.AddressOrPostalCode')}
          value={addressOrPostalCode}
          field={'addressOrPostalCode'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error ? error: []}
          onValueChange={this._handleValueChange}
          onPressCurrent={() => (this.city) ? this.city.focus() : {}}
          onSubmitting={() => this._filterShop()}
        />

        <Button
          title={strings('button.search')}
          containerViewStyle={[ Buttons.containerButtonAllWidth ]}
          textStyle={[ styles.buttonText, Texts.textColorWhite ]}
          buttonStyle={[
            Buttons.buttonPrimary,
          ]}
          onPress={() => this._filterShop()}
        />

      </View>
    )
  }

  renderListShop(){
    const { shops } = this.state;
    const { changeShop } = this.props;

    return(
      <View>
        <FlatList
          ref={(ref) => { this.flatListRef = ref; }}
          extraData={shops}
          data={changeShop ? getShopsX360(shops) : shops}
          removeClippedSubviews={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => this._renderItem(item)}
          ListEmptyComponent={this._renderEmptyList()}
          onEndReached={() => this._getMoreShop()}
          ListHeaderComponent={this.renderForm()}
          onEndReachedThreshold={1}
          getItemLayout={this.getItemLayout}
        />
      </View>
    )
  }

  getItemLayout = (data, index) => (
    { length: 100, offset: 100 * index, index }
  )

  _getMoreShop(){
    const { dataShopFilter } = this.props;
    const { numberOfGetShops, shops, rangeNumber, loading } = this.state;

    if (
      dataShopFilter.length === 0 ||
      shops.length === dataShopFilter.length ||
      loading)
    {
      return
    }

    this.setState({
      loading: true
    });

    let arrayShopTmp = [];
    let maxOrderShop = rangeNumber * numberOfGetShops;

    dataShopFilter.map((item, index) => {
      if ( index < maxOrderShop ){
        arrayShopTmp.push(item)
      }
    });

    this.setState({
      shops: arrayShopTmp,
      numberOfGetShops: numberOfGetShops + 1,
      loading: false
    });

    if (numberOfGetShops === 1){
      this._scrollToIndex()
    }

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
      <ItemShop
        clock={assets.clock}
        locationPin={assets['location-pin']}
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

  async _apiPutCustomerExtraInfo(idShop) {
    await this.props.setUserExtraInfoState({
      prop: 'defaultPickupShop',
      value: idShop
    });
    this.props.apiPutCustomerExtraInfo(this.props);
  };

  async _filterShop () {
    Keyboard.dismiss();
    await this.props.filterShop(null, false, true);

    await this.setState({
      shops: [],
      rangeNumber: rangeNumberLoadingShop,
      numberOfGetShops:1,
    });

    this._getMoreShop()
  }

  _handleValueChange = (prop, value) => {
    this.props.setShopState({ prop, value });
  };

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

    console.log('shopCities: ', shopCities);
    console.log('idIslandSelect value: ', value);
    console.log('props: ', props);
    console.log('shopIslands: ', shopIslands);

    this._handleValueChange(props, value);
    this._handleValueChange('idCitySelect', "");
    this._handleValueChange('shopCities', shopCities);
  };

  async _onPressSelectShop(shop){
    if (__DEV__) console.log('shop: ', shop);
    this.props.setCurrentShop(shop);
    await this.props.setUserExtraInfoState({
      prop: 'x360StoreCode',
      value: shop.offline_store_code
    });
    this.props.apiPutCustomerExtraInfo({'x360StoreCode': shop.offline_store_code, hideAlert: true});
    Routing.pop();
  }

  _onPressMarker(marker){
    this._handleValueChange("shopSelect", marker);
    Routing.route(Routing.shopDetails);
  }

  _setClearDataShop = () => {
    this.props.setClearDataShop();
  };

  _scrollToIndex = () => {
    const { storeSearchConfig } = this.props;
    const image = ShopManager.getImage(storeSearchConfig)
    const message = ShopManager.getMessage(storeSearchConfig)

    if (image && message){
      setTimeout(() => {
        this.flatListRef.scrollToOffset({ animated: true, offset: 600 })
      }, 500)
    }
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
      <ItemShop
        clock={assets.clock}
        locationPin={assets['location-pin']}
        home={assets.home}
        phone={assets.phone}
        onPress={() => this._onPressMarker(shop)}
        iconSize={iconSize}
        shop={shop}
      />
    )
  }

  _userIsLoading(){
    const { accessToken } = this.props;
    return (accessToken && accessToken.length > 0);
  }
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
  imageMyShop: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.primary,
  }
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
  setUserExtraInfoState,
  setShopState,
  setClearDataShop,
  setCurrentShop
};

export default connect(mapStateToProps, mapStateToPropsAction)(ShopContainer);
