import React, {Component} from 'react';
import {Platform, SafeAreaView, StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import {Button, Icon} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {apiGetShippingTracking, getTimeMessage} from 'modules/trackingDelivery/TrackingDeliveryActions';

// Components
import {FloatingCloseButton} from 'components';

// Resources
import {Buttons, Style, Texts} from '../../resources/styles';
import Color from '../../resources/values/Color';
import Routing from 'Routing';
import {setTrackingDeliveryState} from '../../modules/trackingDelivery/TrackingDeliveryActions';
import {localAssets} from "../../resources/assets/assets";
import {
  getId, getIncrementId,
  getLabelStep, getOnlineOrder,
  getShippingStatus, getShippingStatusItem, getShippingStatusPosition, getShowTopBarButton,
  getTopBarMessage,
  getTopBarTitle
} from "../../modules/trackingDelivery/TrackingDeliveryManager";
import {apiGetCustomerOrder} from "../../modules/myAccount/orders/OrdersActions";
import {apiGetDigitalTicketById, setDigitalTicketState} from "../../modules/digitalTicket/DigitalTicketActions";

class BoxTrackingDelivery extends Component {


  componentDidMount() {
    const {accessToken} = this.props;

    if (accessToken) {
      this.props.apiGetShippingTracking(this.props);
    }

  }

  componentWillReceiveProps(nextProps: Readonly<P>, nextContext: any) {
    const {accessToken} = nextProps;

    if (accessToken && accessToken !== this.props.accessToken) {
      this.props.apiGetShippingTracking(this.props);
    }
  }

   render() {
    const {dataDeliveryBox, showView} = this.props;
    if(Routing.currentScene() === Routing.app){
      return <View/>;
    }

    if (showView && dataDeliveryBox) {
      return (
        <SafeAreaView style={styles.container}>
          {/*{this.renderButtonClose()}*/}
          {this.renderContent()}
          {this.renderButton()}
        </SafeAreaView>
      );
    }

    return <View/>;
  }

  renderButton() {
    const {dataDeliveryBox, shippingStatus} = this.props;


    const message = getTopBarMessage(dataDeliveryBox);
    const status = getShippingStatus(dataDeliveryBox);
    const statusItem = getShippingStatusItem(shippingStatus, status);
    const showTopBarButton = getShowTopBarButton(statusItem);

    if (!showTopBarButton){
      return (<View/>)
    }

    return (
        <View style={styles.containerButton}>
          <TouchableOpacity
            style={[Buttons.buttonWhitePrimaryBorder, styles.containerButtonMap]}
            color={Color.primary}
            onPress={() => this._onPressMaps()}
          >

            <Image
              fadeDuration={0}
              source={localAssets.icMarkerTracking}
              style={styles.imageMarket}
            />

            <Text style={[Texts.textNormal, Texts.textColorPrimary, Texts.textFontWeightBold, Texts.alignCenter, { marginRight: Style.PADDING_LESS5 }]}>
              {message}
            </Text>

          </TouchableOpacity>
        </View>

    );
  }

  renderButtonClose() {
    return (
      <FloatingCloseButton
        containerStyle={styles.containerCloseButton}
        imageStyle={styles.imageClose}
        onPress={() => this._closeView()}
      />
    );
  };

  renderContent() {
    const {dataDeliveryBox} = this.props;
    const message = getTopBarTitle(dataDeliveryBox);

    return (
      <View style={styles.containerContent}>
        <View style={styles.containerContentSide}/>
        <View style={styles.containerContentInfo}>
          <Text style={[Texts.textNormal, Texts.textColorWhite, Texts.alignCenter]}>
            {message}
          </Text>
        </View>
        <View style={styles.containerContentSide}>
          {this.renderButtonClose()}
        </View>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _closeView = () =>{
    this._handleValueChange('showView', false);
    this.setState({showView: false});
  };

  _onPressMaps = async () => {
    const {locationBox, dataDeliveryBox} = this.props;

    if (getShippingStatus(dataDeliveryBox) === 'delivering') {
      this._handleValueChange('itemSelect', dataDeliveryBox);
      this._handleValueChange('location', locationBox);
      this._handleValueChange('showView', false);

      if (Routing.currentScene() !== Routing.mapsTrackingDelivery) {
        Routing.route(Routing.mapsTrackingDelivery);
      }
      return
    }
    const idTicket = getId(dataDeliveryBox);
    const idOrder = getIncrementId(dataDeliveryBox);

    if (getOnlineOrder(dataDeliveryBox)) {
      await this.props.apiGetCustomerOrder({...this.props, incrementId: idOrder});
      this._handleValueChange('showView', false);
      return Routing.route(Routing.ordersGroup);
    } else {
      await this.props.setDigitalTicketState('idDigitalTicket', idTicket);
      await this.props.setDigitalTicketState('selectShop', {});
      this.props.apiGetDigitalTicketById(idTicket);
      this._handleValueChange('showView', false);

      return Routing.route(Routing.digitalTicketGroup);
    }


  };

  _handleValueChange = (prop, value) => {
    this.props.setTrackingDeliveryState({ prop, value });
  };
}

const height = Style.DEVICE_HEIGHT / 4.5;
const width  = Style.DEVICE_WIDTH;
const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    justifyContent: 'flex-start',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: Color.primary,
    ...Platform.select({
      ios: {
        paddingTop: Style.PADDING_TOP_SAFE_AREA,
      },
    })
  },
  containerButton: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center',
    margin: Style.PADDING,
    paddingBottom: Style.PADDING
  },
  containerButtonMap:  {
    width: 'auto',
    marginTop: 0,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection:'row'
  },
  containerContent: {
    flex: 0.8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerCloseButton: {
    height: Style.NAV_BAR_HEIGHT / 1.5,
    width: Style.NAV_BAR_HEIGHT / 1.5,
    position: 'relative',
    backgroundColor: 'white',
    marginRight: Style.PADDING,
    padding: 8,
    borderRadius: 25,
  },
  containerContentInfo: {
    flex: 0.7
  },
  containerContentSide: {
    flex: 0.15,
  },
  containerText: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageClose: {
    // flex: 1,
    height: '100%',
    width: '100%',
    tintColor: Color.second,
  },
  imageMarket: {
    width: 26,
    height: 35,
    marginHorizontal: Style.PADDING_LESS5,
    tintColor: Color.primary
  },
});

const mapStateToProps = ({ UserReducer, AppReducer, DigitalTicketReducer, TrackingDeliveryReducer}) => {
  const { accessToken } = UserReducer;
  const { shippingTopBarMessage, appIsReady, shippingStatus } = AppReducer;
  const { selectShop } = DigitalTicketReducer;
  const { locationBox, dataDeliveryBox, showView } = TrackingDeliveryReducer;
  return {
    accessToken,
    shippingTopBarMessage, appIsReady, shippingStatus,
    selectShop,
    locationBox, dataDeliveryBox, showView,
  };
};

const mapStateToPropsAction = {
  apiGetShippingTracking,
  apiGetCustomerOrder,
  apiGetDigitalTicketById,
  setDigitalTicketState,
  setTrackingDeliveryState
};

export default connect(mapStateToProps, mapStateToPropsAction)(BoxTrackingDelivery);
