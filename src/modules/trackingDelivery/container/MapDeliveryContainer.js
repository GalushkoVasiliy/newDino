import React, { Component } from 'react';
import {ActivityIndicator, Platform, StyleSheet, Text, View, Image} from 'react-native';
import MapView, {Marker,Callout} from "react-native-maps";

//Component
import {FloatingCloseButton} from 'components';

// Resources
import Color from 'resources/values/Color';
import {localAssets} from '@assets/assets';
import {Style} from 'resources/styles/Style';
import {Texts} from "../../../resources/styles";
import {connect} from "react-redux";
import {strings} from 'resources/locales/i18n';

import {
  apiGetTrackingDelivery, getAltitudes, getAutoZoom,
  getCalculatedTimeMessage, getFixedTruckMessageLength,
  getStopLeft,
  getStopsLeftMessage,
  getTimeMessage, getTruckTimeLength, getTruckTimeMessage, getZoom
} from "../TrackingDeliveryActions";
import {apiGetCustomerOrder, getDeliveryCompletedAt, getOrderIncrementId} from '../../myAccount/orders/OrdersActions';
import {apiGetDigitalTicketById, getItemEntityId} from '../../digitalTicket/DigitalTicketActions';
import Routing from '../../../Routing';
import {getDistanceFromLatLonInKm} from "../../shop/ShopActions";
import DialogManager from "../../../utils/managers/DialogManager";

const TIMER = 30000;
const defaultLat = 27.8345204;
const defaultLog = -15.80;

function calculateAngle(lat1,lon1, lat2, lon2 ) {
  let angleDeg = Math.atan2(lon2 - lon1, lat2 - lat1) * 180 / Math.PI;
  if (angleDeg < 0 ) angleDeg += 360
  return angleDeg
}

class MapDeliveryContainer extends Component {

  constructor() {
    super();
    this.state = {
      showCallout : true,
    }
  }

  async componentDidMount () {
    await this._getPosition();
    this._updatePosition();
    this.autoZoom();
    if (this.marker1){
      this.marker1.showCallout();
    }
  };

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  componentDidUpdate(prevProps) {
    const { location } = this.props;

    if (
      prevProps.location.delivery_truck_lat !== location.delivery_truck_lat ||
      prevProps.location.delivery_truck_lon !== location.delivery_truck_lon ){

      if (this.marker1){
        this.marker1.showCallout();
      }
    }
  }

  autoZoom() {
    const { location, shippingMapConfig } = this.props;

    let autoZoom = getAutoZoom(shippingMapConfig)
    let altitudesConfig = getAltitudes(shippingMapConfig)
    let ZoomConfig = getZoom(shippingMapConfig)

    if (!autoZoom){
      return
    }

    if (
      location === null ||
      location.delivery_truck_lat === null ||
      location.delivery_dest_lat === null ||
      location.delivery_truck_lon === null ||
      location.delivery_dest_lon === null
    ){
      return
    }

    const mpLat = (location.delivery_truck_lat + location.delivery_dest_lat ) /2;
    const mpLon = (location.delivery_truck_lon + location.delivery_dest_lon ) /2;

    const distanceMpMeters = getDistanceFromLatLonInKm(
      location.delivery_truck_lat,
      location.delivery_truck_lon,
      mpLat,
      mpLon
    ) * 1000;

    const angle = calculateAngle(location.delivery_truck_lat, location.delivery_truck_lon, location.delivery_dest_lat, location.delivery_dest_lon )

    let multipleAltitude = 1;
    let zoom = 8;

    if (distanceMpMeters < 50) {
      zoom = 19.2
    } else if (distanceMpMeters < 75) {
      zoom = 18.5
    } else if (distanceMpMeters < 125) {
      zoom = 17.8
    } else if (distanceMpMeters < 250) {
      zoom = 16.8
    } else if (distanceMpMeters < 375) {
      zoom = 16.2
    } else if (distanceMpMeters < 500){
      zoom = 15.8
    } else if (distanceMpMeters < 625){
      zoom = 15.3
    } else if (distanceMpMeters < 1000){
      zoom = 14.7
    } else if ( distanceMpMeters < 1500){
      zoom = 14
    } else if ( distanceMpMeters < 2000){
      zoom = 13.5
    }else if ( distanceMpMeters < 4000){
      zoom = 12.8
    }else if ( distanceMpMeters < 8000){
      zoom = 11.8
    }else if ( distanceMpMeters < 16000){
      zoom = 10.8
    }

    if (angle > 0 && angle <= 45 ) {
      multipleAltitude= altitudesConfig[0]
      zoom += ZoomConfig[0]
    } else if (angle > 45 && angle <= 90 ) {
      multipleAltitude= altitudesConfig[1]
      zoom += ZoomConfig[1]
    } else if (angle > 90 && angle <= 135 ) {
      multipleAltitude= altitudesConfig[2]
      zoom += ZoomConfig[2]
    } else if (angle > 135 && angle <= 180 ) {
      multipleAltitude= altitudesConfig[3]
      zoom += ZoomConfig[3]
    }

    else if (angle > 180 && angle <= 225 ) {
      multipleAltitude= altitudesConfig[4]
      zoom += ZoomConfig[4]
    } else if (angle > 225 && angle <= 270 ) {
      multipleAltitude= altitudesConfig[5]
      zoom += ZoomConfig[5]
    } else if (angle > 270 && angle <= 315 ) {
      multipleAltitude= altitudesConfig[6]
      zoom += ZoomConfig[6]
    } else if (angle > 315 && angle <= 360 ) {
      multipleAltitude= altitudesConfig[7]
      zoom += ZoomConfig[7]
    }


    const Camera = {
      center: {
        latitude: mpLat,
        longitude: mpLon,
      },
      // Only on iOS MapKit, in meters. The property is ignored by Google Maps.
      altitude: distanceMpMeters * multipleAltitude,

      // Only when using Google Maps.
      zoom: parseFloat(zoom),
    }
    this.map.animateCamera(Camera)
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderMap()}
        {this.renderButtonClose()}
        {this.renderInfoLocalization()}
      </View>
    );
  }

  renderInfoLocalization() {
    const { itemSelect, location } = this.props;
    const timeMessage = getTimeMessage(location);
    const stopLeft = getStopLeft(location);

    let stopsLeftMessage = getStopsLeftMessage(location)
    let calculatedTimeMessage = getCalculatedTimeMessage(location)

    return (
      <View style={{ backgroundColor: Color.primary, padding: Style.PADDING,}}>
          {timeMessage !== '' ?
            <Text
              style={[Texts.subTitle ,Texts.textFontWeightBold, Texts.textColorWhite, {marginBottom: 0}]}>
              {timeMessage}
            </Text>
            :
            <View/>
          }
        {calculatedTimeMessage !== null ?
          <Text style={[Texts.textNormal, {color: 'white'}]}>
            {calculatedTimeMessage}
          </Text>
          :
          <View/>
        }
          {stopLeft !== null ?
            <Text style={[Texts.textNormal,{color: 'white'}]}>
              {stopsLeftMessage}
            </Text>
            :
            <View/>
          }
          <Text
            style={[Texts.textNormal,{color: 'white'}]}>{strings('trackingDelivery.address')} {itemSelect && itemSelect.shipping_address && itemSelect.shipping_address.region_label} {itemSelect && itemSelect.shipping_address && itemSelect.shipping_address.street} {itemSelect && itemSelect.shipping_address && itemSelect.shipping_address.postcode}
          </Text>
          {itemSelect && itemSelect.shipping_address && itemSelect.shipping_address.delivery_date &&
            <Text style={[Texts.textNormal, {color: 'white'}]}>
              {strings('trackingDelivery.deadline')} {itemSelect.shipping_address.delivery_date}
            </Text>}
      </View>
    )
  }

  renderButtonClose() {
    return(
      <FloatingCloseButton
        onPress={() => this._onClose()}
        containerStyle={styles.containerClose}
        imageStyle={styles.imageClose}
      />
    )
  };

  renderMap() {
    if (this.props.location !== null) {
      return (
        <View style={{flex:1}}>
        <MapView
          initialRegion={{
            latitude: this.props.location && this.props.location.delivery_truck_lat ? this.props.location.delivery_truck_lat : defaultLat,
            longitude: this.props.location && this.props.location.delivery_truck_lon ? this.props.location.delivery_truck_lon : defaultLog,
            latitudeDelta: this.props.location && this.props.location.delivery_truck_lat ? 0.10 : 5,
            longitudeDelta: this.props.location && this.props.location.delivery_truck_lon ? 0.10 : 5,
          }}
          //region={region}
          style={styles.map}
          toolbarEnabled={false}
          showsUserLocation={true}
          showsCompass={false}
          showsMyLocationButton={false}
          ref={ref => {
            this.map = ref;
          }}
        >
          {this.renderMarket()}
        </MapView>
        </View>
      )
    }

    if (!this.props.errorDelivery) {
      return (
        <ActivityIndicator
          style={styles.indicator}
          color={Color.primary}
          size={'large'}
        />
      )
    }

    if (this.props.errorDelivery) {
      return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', marginRight: Style.PADDING, marginLeft: Style.PADDING}}>
          <Text style={Texts.alignCenter}>{strings('map.messageError')}</Text>
        </View>
      )
    }

  }

  renderMarket = () => {

    return(
      <View>
        {this.props.location && this.props.location.delivery_truck_lat && this.props.location.delivery_truck_lon
            ?
            <Marker
                onPress={() => null}
                coordinate={{
                  latitude: parseFloat( this.props.location && this.props.location.delivery_truck_lat ? this.props.location.delivery_truck_lat : 0),
                  longitude: parseFloat(this.props.location && this.props.location.delivery_truck_lon ? this.props.location.delivery_truck_lon : 0),
                }}

                ref={ref => {
                  this.marker1 = ref;
                }}
            >
              <Image
                  source={localAssets.icTruck}
                  style={{ height: 30, width: 30 }}
                  resizeMode="contain"/>

              <Callout
                style={[styles.containerCallout, { width: Platform.OS === 'ios'? getTruckTimeLength(this.props.location) : getFixedTruckMessageLength(this.props.shippingMapConfig) }]}>
                <View>
                  <Text style={[Texts.alignCenter, Texts.textColorBlack]}>{getTruckTimeMessage(this.props.location)}</Text>
                </View>
              </Callout>
            </Marker>
            :
            <View/>
        }

        { this.props.location && this.props.location.delivery_dest_lat && this.props.location.delivery_dest_lon ?
            <Marker
                onPress={() => null}
                //image={Platform.OS === 'ios' ? null : localAssets.icAddress}
                coordinate={{
                  latitude: parseFloat(this.props.location.delivery_dest_lat),
                  longitude: parseFloat(this.props.location.delivery_dest_lon),
                }}
            >
              <Image
                  source={localAssets.icAddress}
                  style={{ height: 30, width: 30 }}
                  resizeMode="contain"
              />

            </Marker>
            :
            <View/>

        }
      </View>
    )
  };

  /** PRIVATE METHODS **/
  _apiGetCustomerOrder = () => {
    const { selectShop } = this.props;

    this.props.apiGetCustomerOrder({incrementId: getOrderIncrementId(selectShop)});
  };

  _apiGetDigitalTicketById = () => {
    const { selectShop } = this.props;
    const entityId = getItemEntityId(selectShop);
    this.props.apiGetDigitalTicketById(entityId);
  };

  _onClose = () => {
    const { lastScene } = this.props;
    Routing.pop();

    if (lastScene === Routing.orderTrackingDelivery){
      this._apiGetCustomerOrder()
    }

    if (lastScene === Routing.digitalTicketTrackingDelivery) {
      this._apiGetDigitalTicketById()
    }

  };

  _getPosition = async () => {
    const { itemSelect } = this.props;
    await this.props.apiGetTrackingDelivery(itemSelect.id);
    this.autoZoom();
  };

  _updatePosition = () => {
    const { shippingRefreshTime } = this.props;
    const time =  shippingRefreshTime ? parseInt(shippingRefreshTime) * 1000 : TIMER;

    this.interval = setInterval(() => {
      this._getPosition();
    }, time);
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerClose: {
    ...Platform.select({
      android: {
        top: Style.PADDING,
      },
      ios: {
        top:  Style.NAV_BAR_HEIGHT,
      }
    }),
    backgroundColor: 'white',
    marginRight: Style.PADDING,
    padding: 15,
    borderRadius: 50,
  },
  containerCallout: {
    backgroundColor: 'white',
    width: 150,
  },
  imageClose: {
    tintColor: Color.black,
  },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  indicator: {
    flex: 1,
    justifyContent: 'center',
  },
});

const mapStateToProps = ({ AppReducer, TrackingDeliveryReducer, DigitalTicketReducer }) => {
  const { shippingRefreshTime, shippingMapConfig } = AppReducer;
  const { selectShop } = DigitalTicketReducer;
  const { location, itemSelect, errorDelivery } = TrackingDeliveryReducer;
  return { shippingRefreshTime, shippingMapConfig, selectShop, location, itemSelect, errorDelivery };
};

const mapStateToPropsAction = {
  apiGetTrackingDelivery,
  apiGetDigitalTicketById,
  apiGetCustomerOrder
};

export default connect(mapStateToProps, mapStateToPropsAction)(MapDeliveryContainer);
