import React, { Component } from 'react';
import {View, StyleSheet} from 'react-native';
import {connect} from 'react-redux';
import MapView, { Marker } from 'react-native-maps';

// Actions
import {setCheckoutState} from 'modules/checkout/CheckoutAction';
import {getShopsWithCanOrder} from 'modules/shop/ShopActions';
import {setUserExtraInfoLocation, setUserExtraInfoState} from 'services/userExtraInfo/UserExtraInfoActions';

// Components
import {FloatingCloseButton} from 'components';
import CustomCalloutCheckout from '../components/CustomCalloutCheckout';

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import {localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';
import {LightBoxRGPD} from '../../lightBox/LightBoxTypes';
import Geolocation from "@react-native-community/geolocation";


class ShopCheckoutContainer extends Component {

  constructor(props) {
    super(props);
    this.state ={
      search: '',
      showCallout: false,
      marketSelect: '',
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

  render(){
    return(
      <View style={{flex: 1}}>
        {this.renderMap()}
        {this.renderMarker()}
        <FloatingCloseButton imageStyle={{tintColor: 'white'}}/>
      </View>
    )
  };

  /*renderSearch(){
    const { goToCheckout} = this.props;
    if (!goToCheckout) {
      return (
        <View style={styles.containerSearch}>
          <SearchProductListContainer
            search={this.state.search}
            changeSearch={(value) => this.setState({search: value})}
            clearSearch={() => this.setState({search: ""})}
            onPress={() => this._onPressSearch()}
            placeholder={strings('title.search')}
          />
        </View>
      )
    }
  }*/

  selectStylesMap(){
    const { defaultPickupShop } = this.props;

    if (defaultPickupShop === ""){
      return styles.container
    }
  }

  renderMap(){
    const {acceptLocation, data} = this.props;
    const arrayShop = getShopsWithCanOrder(data);
    return(
      <View style={[styles.containerMaps, this.selectStylesMap()]}>
        <MapView
          region={this.state.region}
          initialRegion={this.state.region}
          showsUserLocation={acceptLocation}
          style={styles.map}
          onRegionChangeComplete={this._onRegionChange}
          toolbarEnabled={false}
          showsMyLocationButton={false}
        >
        {arrayShop.map( (marker, index) => (
          <Marker
            onPress={() => this._setMarkerSelect(marker)}
            key={index.toString()}
            image={localAssets.icMarker}
            coordinate={{
              latitude: parseFloat(marker.latitude),
              longitude: parseFloat(marker.longitude),
            }}
          >
          </Marker>
        ))}
        </MapView>
      </View>
    );
  }

  renderMarker(){
    const { showCallout, marketSelect } = this.state;
    if (showCallout) {
      return(
        <CustomCalloutCheckout
          title={strings('checkout.error.selectShop')}
          shopSelect={marketSelect}
          onPressShowDetails = {() => this._handleValueChange('shop', marketSelect.id)}
          onChangeShop = {() => this._apiPutCustomerExtraInfo(marketSelect.id)}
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

  _getCurrentPosition = async() => {
    await Geolocation.getCurrentPosition(
      (position) => {
        this.setState({
          region: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            latitudeDelta: 0.5,
            longitudeDelta: 0.5,
          },
        })
      },
      () => { }
    );
  };

  _handleValueChange = (prop, value) => {
    DialogManager.singleAlert(strings('title.customerUpdated'));
    this.props.setCheckoutState({ prop, value });
    Routing.pop();
  };

  _onRegionChange = (region) => {
    this.setState({
      region,
    });
  };

  /*_onPressSearch  = () => {
    const {search} = this.state;
    const {data } = this.props;
    const arrayShop = getShopsWithCanOrder(data);

    if (search.trim().length > 2) {
      let resultSearch = searchMaps(arrayShop, search);
      if (resultSearch !== undefined) {
        this.setState({
          region: {
            latitude: parseFloat(resultSearch.latitude),
            longitude: parseFloat(resultSearch.longitude),
            latitudeDelta: 0.15,
            longitudeDelta: 0.15,
          },
        });
      } else {
        DialogManager.singleAlert(strings('search.emptyList'));
      }
    }else{
      DialogManager.singleAlert(strings('search.errorMensaje'));
    }
  };*/
/*
  _onPressMarker(marker){
    Routing.route(Routing.shopDetails, { shopSelect: marker });
  }
  */

  _setMarkerSelect(marker) {
    const { region } = this.state;
    this.setState({
      showCallout: true,
      marketSelect: marker,
      showMyShop: false,
      region: {
        latitude: parseFloat(marker.latitude),
        longitude: parseFloat(marker.longitude),
        latitudeDelta: region.latitudeDelta < 0.5 ? region.latitudeDelta : 0.5,
        longitudeDelta: region.longitudeDelta < 0.5 ? region.longitudeDelta : 0.5,
      },
    })
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerMyShop: {
    flex: 0.5,
  },
  containerCallout: {
    flex:1,
    padding: 5,
    overflow: 'hidden'
  },
  containerMaps: {
    flex:1,
    alignItems: 'center',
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
});

const mapStateToProps = ({ AppReducer, UserExtraInfoReducer, ShopReducer }) => {
  const { imagesBaseHost, imagesPaths } = AppReducer;
  const { acceptLocation } = UserExtraInfoReducer;
  const { data } = ShopReducer;
  return {
    imagesBaseHost, imagesPaths,
    acceptLocation,
    data,
  };
};

const mapStateToPropsAction = {
  setUserExtraInfoLocation,
  setUserExtraInfoState,
  setCheckoutState
};

export default connect(mapStateToProps, mapStateToPropsAction)(ShopCheckoutContainer);
