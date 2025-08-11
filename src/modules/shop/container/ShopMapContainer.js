import React, { Component } from 'react';
import {View, StyleSheet, Image, Keyboard, TouchableOpacity, Text} from 'react-native';
import {connect} from 'react-redux';
import MapView, { Marker } from 'react-native-maps';

// Actions
import {setCheckoutState} from 'modules/checkout/CheckoutAction';
import {setShopState} from 'modules/shop/ShopActions';
import {apiPutCustomerExtraInfo, setUserExtraInfoLocation, setUserExtraInfoState} from 'services/userExtraInfo/UserExtraInfoActions';
import {filterShop, setClearFilterShop} from '../ShopActions';
import {getShopsX360, setCurrentShop} from '../../shopHome/ShopHomeActions';

// Components
import {TextInputLayoutItem} from 'components';
import CustomCalloutCheckout from '../components/CustomCalloutCheckout';

// Managers


// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';
import {Buttons, ButtonSize, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';

// Types
import {LightBoxRGPD} from 'modules/lightBox/LightBoxTypes';
import Geolocation from "@react-native-community/geolocation";

let zoomMap = 0.2;
let zoomMapIsland = 0.85;

const arrayIsland =[
  {label: "Gran Canaria", region:{longitudeDelta: zoomMapIsland, latitude: 28.01085051655754, longitude: -15.581606117041398, latitudeDelta: zoomMapIsland}},
  {label: "Tenerife", region:{longitudeDelta: zoomMapIsland, latitude: 28.300258689311182, longitude: -16.540370634191284, latitudeDelta: zoomMapIsland}},
  {label: "Lanzarote", region:{longitudeDelta: zoomMapIsland, latitude: 29.096332227417367, longitude: -13.655107853282855, latitudeDelta: zoomMapIsland}},
  {label: "Fuerteventura", region:{longitudeDelta: zoomMapIsland, latitude: 28.36956321632308, longitude: -14.147519518218484, latitudeDelta: zoomMapIsland}},
  {label: "La Palma", region:{longitudeDelta: zoomMapIsland, latitude: 28.64880719166894, longitude: -17.86278427270689, latitudeDelta: zoomMapIsland}}
];

class ShopMapContainer extends Component {

  constructor(props) {
    super(props);
    this.state ={
      assets: getAsset(),
      search: '',
      showCallout: false,
      marketSelect: '',
      userPosition: null,
      region: {
        latitude: 28.0024815,
        longitude: -15.3862906,
        latitudeDelta: 6,
        longitudeDelta: 6,
      },
    };
  }

  componentDidMount() {
    // Geolocation
    this._checkExtraInfoGeolocation();
  }

  async componentWillMount() {
    await this._setClearFilterShop();
  }

  render(){
    return(
      <View style={{flex: 1}}>
        {this.renderMap()}
        {this.renderMarker()}
        {this.renderForm()}
      </View>
    )
  };

  renderButtonCurrentPosition() {
    return (
      <View style={styles.containerButtonCurrentPosition}>
        <TouchableOpacity
          style={[ Buttons.buttonWhitePrimaryBorder, styles.buttonLocation]}
          onPress={() => this._checkExtraInfoGeolocation()}
        >
          <Image
            source={localAssets.icMyLocation}
            style={styles.imageLocation}
            resizeMode={"contain"} />
        </TouchableOpacity>
      </View>
    )
  }

  renderForm(){
    const { addressOrPostalCode, shopIslands, idIslandSelect, error } = this.props;
    const {assets} = this.state

    return(
      <View style={styles.containerForm}>

        <TextInputLayoutItem
          reference={(input) => this.city = input}
          placeholder={strings('shop.shopOrPostalCode')}
          value={addressOrPostalCode}
          field={'addressOrPostalCode'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error ? error: []}
          onValueChange={this._handleValueChange}
          onPressCurrent={() => (this.city) ? this.city.focus() : {}}
          onSubmitting={() => this._filterShop()}
          style={{backgroundColor: Color.white, marginTop: 0}}
          containerStyle={{width: '80%', paddingTop: 0}}
        />

        <View style={{width: '20%', alignItems:'flex-end', justifyContent:'flex-end'}}>
          <TouchableOpacity
            style={[styles.buttonSearch]}
            onPress={() => this._filterShop()}
          >
            <Image
              source={assets.search}
              style={styles.imageSearch}
              resizeMode={"contain"} />
          </TouchableOpacity>
        </View>
       {/* <Button
          title={strings('button.search')}
          containerViewStyle={[ Buttons.containerButtonAllWidth ]}
          textStyle={[ styles.buttonText, Texts.textColorWhite ]}
          buttonStyle={[
            Buttons.buttonPrimary,
            {width: '20%'}
          ]}
          onPress={() => this._filterShop()}
        />*/}

      </View>
    )
  }

  renderMap(){
    const {acceptLocation} = this.props;
    return(
      <View style={[styles.containerMaps, this._selectStylesMap()]}>
        <MapView
          region={this.state.region}
          initialRegion={this.state.region}
          showsUserLocation={acceptLocation}
          style={styles.map}
          onRegionChangeComplete={this._onRegionChange}
          toolbarEnabled={false}
          showsMyLocationButton={false}
        >
          {this.renderShop()}

        </MapView>
        {this.renderButtonCurrentPosition()}
      </View>
    );
  }

  renderShop() {
    const {data} = this.props;

    const arrayShop = getShopsX360(data);

    return arrayShop.map((marker, index) => {
      return (
          <Marker
              onPress={() => this._setMarkerSelect(marker)}
              key={index}
              showsMyLocationButton={false}
              tracksViewChanges={false}
              coordinate={{
                latitude: parseFloat(marker.latitude),
                longitude: parseFloat(marker.longitude),
              }}
          >
            <Image
              fadeDuration={0}
              source={localAssets.icMarkerDino}
              style={styles.imageMarket}
            />
          </Marker>
      )
    })
  }

  renderMarker(){
    const { showCallout, marketSelect } = this.state;
    if (showCallout) {
      return(
        <CustomCalloutCheckout
          title={strings('checkout.error.selectShop')}
          shopSelect={marketSelect}
          onPressShowDetails = {() => this._onPressSelectShop(marketSelect)}
        />
      )
    }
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
  };

  async _filterShop() {
    const {userPosition} = this.state;
    Keyboard.dismiss()
    await this.props.filterShop(userPosition, true);
    Routing.route(Routing.shopMapDetail)
  };

  _getCurrentPosition = async() => {

    await Geolocation.getCurrentPosition(
      (position) => {
        this.setState({
          region: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            latitudeDelta: zoomMap,
            longitudeDelta: zoomMap,
          },
          userPosition: position.coords
        })
      },
      () => { }
    );
  };

  _onSelectIsland = (prop, value) => {
    this._handleValueChange({ prop, value });

    const { shopIslands } = this.props;
    let name = "";

    shopIslands.map((item) => {
      if(item.value === value){
        name = item.label
      }
    });

    arrayIsland.map((item) => {
      if (item.label === name){
        this._onRegionChange(item.region)
      }
    });

    this.setState({showCallout: false})
  };

  async _onPressSelectShop(shop){
    if (__DEV__) console.log('shop: ', shop);
    this.props.setCurrentShop(shop);
    await this.props.setUserExtraInfoState({
      prop: 'x360StoreCode',
      value: shop.offline_store_code
    });
    this.props.apiPutCustomerExtraInfo({'x360StoreCode': shop.offline_store_code, hideAlert: true});
    return Routing.popTo(Routing.shopHome);
  }

  _handleValueChange = (prop, value) => {
    this.props.setShopState({ prop, value });
  };

  _onRegionChange = (region) => {

    if ( this.state.region.latitude !== region.latitude ||  this.state.region.longitude !== region.longitude ){
      Keyboard.dismiss();
    }

    this.setState({
      region,
    });
  };

  _setClearFilterShop = () => {
    this.props.setClearFilterShop();
  };

  _selectStylesMap(){
    const { defaultPickupShop } = this.props;

    if (defaultPickupShop === ""){
      return styles.container
    }
  };

  _setMarkerSelect(marker) {
    const { region } = this.state;
    Keyboard.dismiss();
    this.setState({
      showCallout: true,
      marketSelect: marker,
      showMyShop: false,
      region: {
        latitude: parseFloat(marker.latitude),
        longitude: parseFloat(marker.longitude),
        latitudeDelta: region.latitudeDelta < zoomMap ? region.latitudeDelta : zoomMap,
        longitudeDelta: region.longitudeDelta < zoomMap ? region.longitudeDelta : zoomMap,
      },
    })
  };
}

const styles = StyleSheet.create({
  buttonLocation: {
    padding: Style.PADDING_LESS5,
    borderWidth: 2,
    borderRadius: 5,
    borderColor: Color.primary,
    backgroundColor: Color.white,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonSearch: {
    padding: Style.PADDING_LESS5,
    borderWidth: 2,
    borderRadius: 5,
    borderColor: Color.primary,
    backgroundColor: Color.primary,
    justifyContent: 'center',
    alignItems: 'center',
    width: '90%',
    height: '100%'
  },
  container: {
    flex: 1,
  },
  containerButtonCurrentPosition:{
    position:'absolute',
    //flexDirection: 'row',
    margin: Style.PADDING,
    marginRight: Style.PADDING_LESS8,
    alignItems: 'flex-end',
    bottom: 0,
    right: 0,
  },
  containerCallout: {
    flex:1,
    padding: 5,
    overflow: 'hidden'
  },
  containerForm: {
    position:'absolute',
    flexDirection: 'row',
    margin: Style.PADDING,
    alignItems: 'flex-end',
    top: 0,
    left: 0,
    right: 0,
  },
  containerMaps: {
    flex:1,
    alignItems: 'center',
  },
  containerMyShop: {
    flex: 0.5,
  },
  containerInputLayoutPicker: {
    width: '78%',
    alignItems: 'flex-start',
    backgroundColor: 'white'
  },
  containerSearch:{
    justifyContent:'flex-end',
  },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  imageLocation: {
    width: 32,
    height: 32,
    tintColor: Color.primary,
  },
  imageMarket: {
    width: 30,
    height: 42
  },
  imageSearch: {
    width: 32,
    height: 32,
    tintColor: Color.white,
  },
});

const mapStateToProps = ({ AppReducer, ShopReducer, UserExtraInfoReducer }) => {
  const { imagesBaseHost, imagesPaths, shopIslands } = AppReducer;
  const { data, dataShopFilter, idIslandSelect, idCitySelect,
    shopCities, addressOrPostalCode, isTheFilterApplied, error } = ShopReducer;
  const { acceptLocation } = UserExtraInfoReducer;
  return {
    imagesBaseHost, imagesPaths, shopIslands,
    data, dataShopFilter, idIslandSelect, idCitySelect,
    shopCities, addressOrPostalCode, isTheFilterApplied, error,
    acceptLocation,
  };
};

const mapStateToPropsAction = {
  apiPutCustomerExtraInfo,
  filterShop,
  setCheckoutState,
  setClearFilterShop,
  setCurrentShop,
  setUserExtraInfoLocation,
  setUserExtraInfoState,
  setShopState
};

export default connect(mapStateToProps, mapStateToPropsAction)(ShopMapContainer);
