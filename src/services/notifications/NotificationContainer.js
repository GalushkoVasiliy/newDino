import React, { Component } from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';

//Actions
import { routingViewPushNotification } from '../app/AppActions';
import DialogManager from '../../utils/managers/DialogManager';
import { strings } from '../../resources/locales/i18n';
import Routing from '../../Routing';
import { intervalRoutingUserView } from './NotificationActions';
import {
  apiGetDatePurchases,
  apiGetDigitalTicketById,
  apiGetPurchases,
  setDigitalTicketState,
  setShopSelected,
} from '../../modules/digitalTicket/DigitalTicketActions';
import { apiGetCustomerOrder } from '../../modules/myAccount/orders/OrdersActions';
import moment from 'moment';
import {
  apiGetShippingTracking,
  setTrackingDeliveryState,
} from '../../modules/trackingDelivery/TrackingDeliveryActions';
import CouponsManager from '../../modules/myAccount/coupones/managers/CouponsManager';
import {analytics360} from "../analytics/AnalyticsActions";
import TagsAnalytics from "../analytics/TagsAnalytics";
class NotificationContainer extends Component {
  constructor(props) {
    super(props);
    const {
      accessToken,
      dataInternalLink,
      dataEntityId,
      foreground,
      typeEntityId,
      homaiConfig,
      message,
      anniversaryTitle,
    } = this.props;

    const routingView = routingViewPushNotification(
      dataInternalLink,
      dataEntityId,
      typeEntityId,
      accessToken,
      anniversaryTitle,
    );
    const isCouponActive = CouponsManager.getEnabled(homaiConfig);

    if(dataInternalLink === Routing.dinoTurn){
      this.props.analytics360({tag: TagsAnalytics.AnalyticsEventDinoTurnThreeTurnsLeft})
    }

    if(dataInternalLink === Routing.rating){
      this.props.analytics360({tag: TagsAnalytics.AnalyticsEventPurchaseRatingPushNotification})


      let startOfMonth = moment().startOf('month').format('YYYY-MM-DD');
      let endOfMonth = moment().endOf('month').format('YYYY-MM-DD');
      this.props.apiGetPurchases(startOfMonth, endOfMonth);

      startOfMonth = moment()
        .subtract(1, 'months')
        .startOf('month')
        .format('YYYY-MM-DD');
      endOfMonth = moment()
        .subtract(1, 'months')
        .endOf('month')
        .format('YYYY-MM-DD');
      this.props.apiGetPurchases(startOfMonth, endOfMonth, false);

      startOfMonth = moment()
        .subtract(2, 'months')
        .startOf('month')
        .format('YYYY-MM-DD');
      endOfMonth = moment()
        .subtract(2, 'months')
        .endOf('month')
        .format('YYYY-MM-DD');
      this.props.apiGetPurchases(startOfMonth, endOfMonth, false);
    }

    if (
      dataInternalLink === Routing.digitalTicketGroup ||
      dataInternalLink === Routing.digitalTicketTrackingDelivery
    ) {
      this.props.setDigitalTicketState('idDigitalTicket', dataEntityId);
      this.props.apiGetShippingTracking(this.props);
      this.props.apiGetDigitalTicketById(dataEntityId);
    }

    if (
      dataInternalLink === Routing.ordersGroup ||
      dataInternalLink === Routing.orderTrackingDelivery
    ) {
      this.props.apiGetCustomerOrder({
        ...this.props,
        incrementId: dataEntityId,
      });
      this.props.apiGetShippingTracking(this.props);
    }

    if(dataInternalLink === Routing.ratingHomeService){
      this.props.analytics360(TagsAnalytics.AnalyticsEventHomeDeliveryRatingPushNotification)

      if (typeEntityId === 1){
        this.props.setDigitalTicketState('idDigitalTicket', dataEntityId);
        this.props.apiGetDigitalTicketById(dataEntityId);
      } else {
        this.props.apiGetCustomerOrder({
          ...this.props,
          incrementId: dataEntityId,
        });
      }
      this.props.setTrackingDeliveryState({ prop: 'showView', value: false });
    }

    if (!foreground) {
      if (!isCouponActive) {
        return Routing.pop();
      }
      this.props.intervalRoutingUserView(routingView);
      return Routing.pop();
    }

    Routing.pop();
    return DialogManager.singleAlertTwoButtons(
      '',
      message,
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      routingView,
    );
  }

  render() {
    return <View />;
  }
}

const mapStateToProps = ({ AppReducer, UserReducer }) => {
  const {
    appIsReady,
    homaiConfig,
    anniversary2020: { title },
  } = AppReducer;
  const { accessToken } = UserReducer;
  return {
    appIsReady,
    homaiConfig,
    accessToken,
    anniversaryTitle: title,
  };
};

const mapStateToPropsActions = {
  apiGetCustomerOrder,
  apiGetDigitalTicketById,
  apiGetPurchases,
  apiGetShippingTracking,
  intervalRoutingUserView,
  setShopSelected,
  setTrackingDeliveryState,
  setDigitalTicketState,
  analytics360
};

export default connect(
  mapStateToProps,
  mapStateToPropsActions,
)(NotificationContainer);
