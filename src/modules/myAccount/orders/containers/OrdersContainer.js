import React, { Component } from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiGetCustomerOrders, apiGetCustomerOrdersList,
  getOrderCreatedAt,
  getOrderGrandTotal, getOrderId, getOrderIncrementId,
  getOrderStatusLabel, setOrdersState
} from 'modules/myAccount/orders/OrdersActions';
import {getShippingStatusOpenShippingTab} from "../../../trackingDelivery/TrackingDeliveryManager";
import {getTicketShippingStatus} from "../../../digitalTicket/managers/DigitalTicketManager";
import {updateItemSelect} from "../../../trackingDelivery/TrackingDeliveryActions";

// Components
import { NoData } from 'components';

// Resources
import { strings } from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import {setShopSelected} from "../../../digitalTicket/DigitalTicketActions";

class OrdersContainer extends Component {

  componentDidMount() {
    //this._apiGetOrders();
    this._apiGetOrdersList();
  }

  render() {
    const { orders, isLoading } = this.props;
    return (
      <View style={styles.container}>
        <FlatList
          contentContainerStyle={{ padding: Style.PADDING }}
          data={orders}
          refreshing={isLoading}
          onRefresh={this._onFlatListRefresh}
          removeClippedSubviews={true}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item }) => this._renderItem(item) }
          ListEmptyComponent={!isLoading && this._renderEmptyList}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetOrders = () => {
    this.props.apiGetCustomerOrders(this.props);
  };

  _apiGetOrdersList = () => {
    this.props.apiGetCustomerOrdersList(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setOrdersState({ prop, value });
  };

  _onFlatListRefresh = () => {
    this._apiGetOrdersList();
  };

  _onPressSeeDetail = (order) => {
    this._handleValueChange('order', []);
    this._handleValueChange('orderId', getOrderId(order));
    this._handleValueChange('incrementId', getOrderIncrementId(order));

    const shippingStatusItem = getTicketShippingStatus(order);
    const {shippingStatus} = this.props;
    const openShippingTab =  getShippingStatusOpenShippingTab(shippingStatus, shippingStatusItem);

    if ( openShippingTab ){
      this.props.setShopSelected(order);
      this.props.updateItemSelect(order.increment_id, order.shipping_address);
      return Routing.route(Routing.ordersGroup, {type: 'push'});
    }

    Routing.route(Routing.ordersDetail);
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {strings('orders.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item) => {
    const createdAt   = getOrderCreatedAt(item);
    const grandTotal  = getOrderGrandTotal(item);
    const incrementId = getOrderIncrementId(item);
    const statusLabel = getOrderStatusLabel(item);

    return(
      <View style={styles.containerItem}>
        <View style={styles.containerOrder}>
          <Text style={ [Texts.textNormal, styles.containerBlockOne]}>{statusLabel}</Text>
          <Text style={ [Texts.textNormal, Texts.alignRight, styles.containerBlockTwo] }>{grandTotal}</Text>
        </View>
        <Text style={ [Texts.textNormal, Texts.textColorGray] }>{incrementId}</Text>
        <View style={styles.containerOrder}>
          <Text style={ [Texts.textNormal, Texts.textColorGray, styles.containerBlockOne] }>{createdAt}</Text>
          <TouchableOpacity
            style={[styles.containerBlockTwo, styles.containerButton] }
            onPress={() => this._onPressSeeDetail(item)}
          >
            <Text style={ [styles.buttonSeeDetail] }>{strings('button.see')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  };
}

const height = 80;
const styles = StyleSheet.create({
  buttonSeeDetail: {
    color: Color.primary,
    fontSize: Style.FONT_SIZE,
    fontWeight: '600'
  },
  container: {
    flex: 1,
  },
  containerBlockOne: {
    flex: 0.7,
  },
  containerBlockTwo: {
    flex: 0.3,
  },
  containerButton: {
    alignItems: 'flex-end',
  },
  containerItem: {
    flex: 1,
    height: height,
    borderBottomWidth: 0.5,
    borderColor: Color.lightGrey,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    marginTop: Style.PADDING_LESS4,
    marginBottom: Style.PADDING_LESS4,
  },
  containerOrder: {
    flexDirection: 'row',
  },
  textMarginBottom: {
    marginBottom: 10
  },
});

const mapStateToProps = ({ AppReducer, OrdersReducer, UserReducer }) => {
  const { shippingStatus } = AppReducer;
  const { orders, isLoading } = OrdersReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    orders, isLoading,
    accessToken, storeCode,
    shippingStatus
  };
};

const mapStateToPropsAction = {
  apiGetCustomerOrders,
  apiGetCustomerOrdersList,
  setOrdersState,
  updateItemSelect,
  setShopSelected,
};

export default connect(mapStateToProps, mapStateToPropsAction)(OrdersContainer);
