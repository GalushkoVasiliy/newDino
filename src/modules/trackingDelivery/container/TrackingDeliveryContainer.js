import React, { Component } from 'react';
import {View, StyleSheet, Text, RefreshControl, ScrollView, TouchableOpacity, Image} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';
import StepIndicator from 'react-native-step-indicator';

// Actions
import {
  apiGetCustomerOrder,
  getDeliveryCanShowMap,
  getDeliveryDate, getDeliveryDateEnd,
  getOrderBillingAddress, getOrderCanReviewShipping,
  getOrderCity,
  getOrderFirstName,
  getOrderLastName,
  getOrderPostCode,
  getOrderRegionLabel,
  getOrderShippingAddress, getOrderShippingReviewDone,
  getOrderStreet,
  getPhone
} from '../../myAccount/orders/OrdersActions';
import {apiGetTrackingDelivery, getTabMessage, getTimeMessage} from 'modules/trackingDelivery/TrackingDeliveryActions';

// Managers
import {getLabelStep, getShippingStatus, getShippingStatusPosition} from '../TrackingDeliveryManager';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import {
  apiGetDigitalTicketById, getItemEntityId,
} from '../../digitalTicket/DigitalTicketActions';
import {Loading} from '../../../components';
import {getId} from '../../rating/managers/RatingManager';
import {localAssets} from "../../../resources/assets/assets";
import TagsAnalytics from "../../../services/analytics/TagsAnalytics";
import {analytics360} from "../../../services/analytics/AnalyticsActions";

const customStyles = {
  stepIndicatorSize: 25,
  currentStepIndicatorSize:35,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: Color.primary,
  stepStrokeWidth: 3,
  stepStrokeFinishedColor: Color.primary,
  stepStrokeUnFinishedColor: '#aaaaaa',
  separatorFinishedColor: Color.greenTextShopPrimary,
  separatorUnFinishedColor: '#aaaaaa',
  stepIndicatorFinishedColor: Color.white,
  stepIndicatorUnFinishedColor: Color.white,
  stepIndicatorCurrentColor: Color.primary,
  stepIndicatorLabelFontSize: 13,
  currentStepIndicatorLabelFontSize: 17,
  stepIndicatorLabelCurrentColor: Color.white,
  stepIndicatorLabelFinishedColor: Color.primary,
  stepIndicatorLabelUnFinishedColor: '#aaaaaa',
  labelColor: '#999999',
  labelSize: 14,
  currentStepLabelColor: Color.lightGrey
};

class TrackingDeliveryContainer extends Component {

  constructor(props) {
    super(props);
  }

  state = {
    currentPosition: 0
  };

  render() {
    const {isLoading, isLoadingOrder} = this.props;
    if (isLoading || isLoadingOrder){
      return(
        <View style={styles.container}>
          <Loading transparent={false} visible={true} />
        </View>
      )
    }


    return (
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollView}
          refreshControl={
            <RefreshControl
              refreshing={isLoading || isLoadingOrder}
              onRefresh={() => this._onFlatListRefresh()}
            />
          }
        >
        {this.renderButton()}
        {this.renderContent()}
        </ScrollView>
        {this.renderButtonRateHomeService()}
      </View>
    );
  }

  renderButton(){
    // TODO cambiar tiempo por uno que no sea dummy
    const {location, selectShop} = this.props;
    const timeMessage = getTabMessage(location);
    const canShowMap = getDeliveryCanShowMap(selectShop);

    if (canShowMap){

      return (
        <View style={styles.containerButton}>
          <TouchableOpacity
              style={[Buttons.buttonPrimary, styles.containerButtonMap]}
              color={Color.primary}
              onPress={() => this._onPressMaps()}
          >

            <Image
                fadeDuration={0}
                source={localAssets.icMarkerTracking}
                style={styles.imageMarket}
            />

            <Text numberOfLines={3} style={[Texts.textNormal, Texts.textColorWhite, Texts.textFontWeightBold, Texts.alignCenter, { width: '80%' , marginRight: Style.PADDING_LESS5 }]}>{timeMessage}</Text>

          </TouchableOpacity>
        </View>
      );
    }
    return(<View/>);
  }


  renderButtonRateHomeService() {
    const {location, selectShop, order} = this.props;
    const canShowButtonTicket = getOrderCanReviewShipping(selectShop);
    const shippingReviewDoneTicket = getOrderShippingReviewDone(selectShop);

    const canShowButtonOrder = getOrderCanReviewShipping(order);
    const shippingReviewDoneOrder = getOrderShippingReviewDone(order);


    if (canShowButtonTicket || shippingReviewDoneTicket || canShowButtonOrder || shippingReviewDoneOrder) {
      return (
        <View style={styles.containerContentBottom}>

          <Button
            title={shippingReviewDoneTicket || shippingReviewDoneOrder ?
              strings('button.purchaseRated') :
              strings('digitalTicketDetail.rateHomeService')
            }
            containerViewStyle={[Buttons.containerButtonAllWidth]}
            buttonStyle={[Buttons.buttonPrimary, {marginTop: 0}]}
            textStyle={[Buttons.buttonText, Texts.textColorWhite]}
            color={Color.white}
            onPress={() => shippingReviewDoneTicket || shippingReviewDoneOrder ? this.onPressRateSAD() : Routing.route(Routing.ratingGroupRatingHomeService)}
          />
        </View>
      )
    }
  }
  onPressRateSAD (){
     Routing.route(Routing.ratingGroupRatingHomeService)
     Routing.route(Routing.ratingHomeServiceResult, {type: 'replace'})
   }

  renderContent() {
    return(
      <View style={{ flex: 1, flexDirection: 'row'}}>
        <View style={{flex:1}}>
          {this.renderStep()}
        </View>
        <View style={styles.containerInfoShop}>
          {this.renderOrderShipping()}
          {/*this.renderOrderBilling()*/}
        </View>
      </View>
    );
  }

  renderStep() {
    const {shippingStatus, selectShop} = this.props;
    const labels                 = getLabelStep(shippingStatus);
    const currentShippingStatus  = getShippingStatus(selectShop);
    const shippingStatusPosition = getShippingStatusPosition(shippingStatus, currentShippingStatus);

    return (
      <StepIndicator
        customStyles={customStyles}
        currentPosition={shippingStatusPosition}
        labels={labels}
        stepCount={labels.length}
        direction={'vertical'}
        renderLabel={function (position){
          return (
            <Text style={[Texts.textNormal, Texts.textColorBlack]}>{position.label}</Text>
          )
        }}
      />
    )
  }
  renderOrderBilling = () => {
    const { selectShop }  = this.props;
    const billingAddress  = getOrderBillingAddress(selectShop);
    const city            = getOrderCity(billingAddress);
    const firstName       = getOrderFirstName(billingAddress);
    const lastName        = getOrderLastName(billingAddress);
    const postCode        = getOrderPostCode(billingAddress);
    const regionLabel     = getOrderRegionLabel(billingAddress);
    const street          = getOrderStreet(billingAddress);
    const phone           = getPhone(billingAddress);

    if (!postCode) {
      return <View/>;
    }

    return (
      <View style={ [styles.containerAddressBilling, {marginTop: Style.PADDING}] }>
        <Text style={ [styles.textOrderLabel, {marginBottom: Style.PADDING_LESS4}] }>{strings('orders.orderDataBilling')}</Text>
        <Text style={ [styles.textOrderGray, {paddingBottom: Style.PADDING}] }>
          {`${firstName} ${lastName}\n${street}\n${city}\n${postCode} ${regionLabel}\n${phone}`}
        </Text>
      </View>
    );
  };

  renderOrderShipping = () => {
    const { selectShop }  = this.props;
    const shippingAddress = getOrderShippingAddress(selectShop);
    const city            = getOrderCity(shippingAddress);
    const firstName       = getOrderFirstName(shippingAddress);
    const lastName        = getOrderLastName(shippingAddress);
    const postCode        = getOrderPostCode(shippingAddress);
    const regionLabel     = getOrderRegionLabel(shippingAddress);
    const street          = getOrderStreet(shippingAddress);
    const phone           = getPhone(shippingAddress);
    const deliveryDate    = getDeliveryDate(selectShop).split("de ");
    const deliveryHours   = deliveryDate[1] ? deliveryDate[1].split("a ") : [];

    if (!postCode) {
      return <View/>;
    }

    return (
      <View style={styles.containerAddress}>
        <Text style={ [styles.textOrderLabel, {marginBottom: 0}] }>{strings('orders.orderDataShipping')}</Text>
        <Text style={styles.textOrderGray}>
          {`${firstName} ${lastName}\n${street}\n${city}\n${postCode} ${regionLabel}\n${strings("label.phone")} ${phone}`}
        </Text>

        { !deliveryDate[0] ? <View/> :
          <Text style={[styles.textOrderLabel, {marginBottom: 0}]}>
            {strings("label.deliveryDay")} <Text style={styles.textOrderGray}>
              {deliveryDate[0]}
            </Text>
          </Text>
        }


        {!deliveryHours[0] || !deliveryHours[1] ? <View/> :
          <Text style={[styles.textOrderLabel, {marginBottom: 0}]}>
            {strings("label.timeZone")} <Text style={[styles.textOrderGray, {marginBottom: Style.PADDING_LESS4}]}>
            {`\n${deliveryHours[0]} - ${deliveryHours[1]}`}
          </Text>
          </Text>
        }


      </View>
    );
  };

  /** PRIVATE METHODS **/
  _apiGetCustomerOrder = () => {
    this.props.apiGetCustomerOrder(this.props);
  };

  _apiGetDigitalTicketById = () => {
    const { selectShop } = this.props;
    const entityId = getItemEntityId(selectShop);
    this.props.apiGetDigitalTicketById(entityId);
  };

  _apiGetTrackingDelivery = () => {
    const { itemSelect } = this.props;
    const id = getId(itemSelect);

    this.props.apiGetTrackingDelivery(id);
  };

  _onFlatListRefresh = () => {
    const {name} = this.props;

    if (name === Routing.orderTrackingDelivery){
      this._apiGetCustomerOrder()
    }

    if (name === Routing.digitalTicketTrackingDelivery) {
      this._apiGetDigitalTicketById()
    }


    this._apiGetTrackingDelivery();
  };
  _onPressMaps = () =>{
    const { selectShop, order, name } = this.props;
    const entityId = getItemEntityId(selectShop);
    const { order_id } = order;

    this.props.analytics360({tag: TagsAnalytics.AnalyticsEventHomeDeliveryMapClick, rating :name === Routing.orderTrackingDelivery? order_id : entityId} )
    Routing.route(Routing.mapsTrackingDelivery);

  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING,
  },
  containerAddress: {
    marginTop: Style.PADDING,
  },
  containerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerButtonMap:  {
    marginTop: 0,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection:'row'
  },
  containerContentBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    //borderTopWidth: 1,
    //borderColor: Color.lightGrey,
    padding: Style.PADDING,
    paddingBottom: Style.PADDING_LESS6,
  },
  containerInfoShop:{
    flex:1,
    flexDirection: 'column',
    marginTop: Style.PADDING2
  },
  textOrderGray: {
    fontSize: Style.FONT_SIZE,
    color: Color.gray
  },
  textOrderLabel: {
    fontSize: Style.FONT_SIZE,
    color: Color.primary,
    marginBottom: Style.PADDING
  },
  scrollView: {
    flex:1
  },
  imageMarket: {
    width: 26,
    height: 35,
    marginHorizontal: Style.PADDING_LESS5,
    tintColor: Color.white
  },
});

const mapStateToProps = ({ AppReducer, DigitalTicketReducer, OrdersReducer, TrackingDeliveryReducer }) => {
  const { shippingStatus } = AppReducer;
  const { isLoading, selectShop } = DigitalTicketReducer;
  const { location, itemSelect } = TrackingDeliveryReducer;
  const { order, isLoadingOrder } = OrdersReducer;
  return {
    shippingStatus,
    isLoading, selectShop,
    location, itemSelect,
    order, isLoadingOrder
  };
};

const mapStateToPropsAction = {
  analytics360,
  apiGetDigitalTicketById,
  apiGetCustomerOrder,
  apiGetTrackingDelivery
};

export default connect(mapStateToProps, mapStateToPropsAction)(TrackingDeliveryContainer);
