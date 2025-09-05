import React, {Component} from 'react';
import {FlatList, SafeAreaView, StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';
import moment from 'moment';

// Actions
import {
  apiGetPurchases,
  apiPostDigitalTicketAdd,
  getItemCreatedAt,
  getItemGrandTotal,
  getItemShopName,
  getItemStatusLabel,
  getItemTicketId,
  setShopSelected
} from 'modules/digitalTicket/DigitalTicketActions';

// Components
import {NoData, Spinner} from 'components';
import DigitalTicketItem from '../components/DigitalTicketItem';


// Containers
import DigitalTicketBanner from './DigitalTicketBannerContainer';

// Managers
import {getShippingStatusOpenShippingTab} from '../../trackingDelivery/TrackingDeliveryManager';
import {getHasDelivery, getTicketIsTicket, getTicketShippingStatus} from '../managers/DigitalTicketManager';

// Resources
import {getAsset} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import {setTrackingDeliveryState, updateItemSelect} from "../../trackingDelivery/TrackingDeliveryActions";
import {getEntityId} from '../../myAccount/giftCard/managers/GiftCardManager';
import {getOrderId, setOrdersState} from '../../myAccount/orders/OrdersActions';
import {apiGetDatePurchases, clearDataDigitalTicket, setDataDigitalTicketsYears} from '../DigitalTicketActions';
import Utils from '../../../utils/Utils';
import {analytics360} from "../../../services/analytics/AnalyticsActions";
import TagsAnalytics from "../../../services/analytics/TagsAnalytics";



class DigitalTicketContainer extends Component {
  
  state = {
    assets: getAsset()
  };

  async componentDidMount() {
    console.log('DigitalTicketContainer componentDidMount', this.props)
    const startOfMonth = moment().startOf('month').format('YYYY-MM-DD');
    const endOfMonth   = moment().endOf('month').format('YYYY-MM-DD');

    await this._clearDataDigitalTicket();
    await this._apiGetDatePurchases();
    await this._apiGetPurchases(startOfMonth, endOfMonth);
  }

  render() {
    const { dataDigitalTicketsDates, isLoading } = this.props;

    return(
      <SafeAreaView style={styles.container}>
        <View style={styles.containerList}>
          <DigitalTicketBanner/>
          <FlatList
            data={dataDigitalTicketsDates}
            refreshing={isLoading}
            onRefresh={this._handleFlatListRefresh}
            keyExtractor={ (item, index) => index.toString()}
            renderItem={ ({ item }) => this._renderItemYear(item) }
            ListEmptyComponent={!isLoading && this._renderEmptyList}
          />
        </View>
        <View style={styles.containerButton}>
          <View style={[Buttons.containerButtonAllWidth]}>
            <TouchableOpacity
              onPress={this._onPressScan}
              style={[
                Buttons.buttonPrimary,
                {marginTop: 0, justifyContent: 'center', alignItems: 'center'}
              ]}
            >
              <Text style={[Buttons.buttonText, Texts.textColorWhite]}>{strings('digitalTicket.buttonName')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    )
  }

  _renderItemYear(itemYear){
    return(
      <View>
      <View style={{ backgroundColor: Color.second, padding: Style.PADDING_LESS5, paddingLeft: Style.PADDING }}>
        <Text style={[Texts.title, Texts.textColorWhite, {marginBottom: 0}]}>
          { itemYear.year }
        </Text>
      </View>
      <FlatList
        data={itemYear.months}
        renderItem={ ({ item }) => this._renderItemMonths(item, itemYear.year) }
      />
      </View>
    )
  }

  _renderItemMonths(item, year){

    let month = Utils.stringCapitalized(moment(item.months, "MM").format("MMMM"))
    return(
      <View>
      <TouchableOpacity style={{
        borderBottomWidth: 1,
        borderBottomColor: Color.grayBorderLineHeader,
        padding: Style.PADDING,
        paddingLeft: 0,
        paddingRight: 0,
        marginLeft: Style.PADDING,
        marginRight: Style.PADDING,
        flexDirection: 'row'
      }}
      onPress={() => { this._onPressItem(`${item.months}-${year}`, item.months, year, item) }}
      >
        <View style={{flex: 0.5}}>
          <Text style={[Texts.textNormal, {marginBottom: 0}]}>
            {month}
          </Text>
        </View>
        <View style={{flex: 0.5}}>
          <Text style={[Texts.textNormal, Texts.alignRight, Texts.textColorGrayDisabled, {marginBottom: 0}]}>
            { !item.isOpen ? strings("button.show") : strings("button.hidden") }
          </Text>
        </View>
      </TouchableOpacity>
        {this.renderItemContent(item)}

      </View>
    )
  }

  renderItemContent (item) {
    if (item.isOpen && item.isLoading){
      return(
        <View style={{marginBottom: Style.PADDING, marginTop: Style.PADDING}}>
          <Spinner/>
        </View>
      )
    }

    if (item.isOpen) {
      return(
        <FlatList
          data={item.dataOrders}
          refreshing={item.isLoading}
          keyExtractor={ (item, index) => index.toString()}
          renderItem={ ({ item }) => this._renderItem(item) }
          ListEmptyComponent={!item.isLoading && this._renderEmptyList}
        />
      )
    }
  }

  /** CALLBACKS **/
  _callbackScan = (data) => {
    if (__DEV__) console.log("_callbackScan: ", data);
    Routing.pop();
    this.props.apiPostDigitalTicketAdd(data);
  };

  /** PRIVATE METHODS **/
  _apiGetDatePurchases = () => {
    this.props.apiGetDatePurchases();
  };

  _apiGetPurchases = (startOfMonth, endOfMonth, showTab) => {
    this.props.apiGetPurchases(startOfMonth, endOfMonth, showTab);
  };

  _clearDataDigitalTicket (){
    this.props.clearDataDigitalTicket()
  }

  _handleValueChange = (prop, value) => {
    this.props.setOrdersState({ prop, value });
  };

  _handleFlatListRefresh = () => {
    let startOfMonth = moment().startOf('month').format('YYYY-MM-DD');
    let endOfMonth   = moment().endOf('month').format('YYYY-MM-DD');
    this._apiGetPurchases(startOfMonth, endOfMonth);

    startOfMonth = moment().subtract(1, 'months').startOf('month').format('YYYY-MM-DD');
    endOfMonth   = moment().subtract(1, 'months').endOf('month').format('YYYY-MM-DD');
    this._apiGetPurchases(startOfMonth, endOfMonth, false);

    startOfMonth = moment().subtract(2, 'months').startOf('month').format('YYYY-MM-DD');
    endOfMonth   = moment().subtract(2, 'months').endOf('month').format('YYYY-MM-DD');
    this._apiGetPurchases(startOfMonth, endOfMonth, false);
  };

  _onPressDetailTicket = (item) => {
    const shippingIsTicket    = getTicketIsTicket(item);

    const shippingStatusItem = getTicketShippingStatus(item);
    const {shippingStatus} = this.props;
    const shippingHasDelivery =  getShippingStatusOpenShippingTab(shippingStatus, shippingStatusItem);

    if (shippingIsTicket) {
      this.props.setShopSelected(item);

      if (shippingHasDelivery) {
        this.props.updateItemSelect(getEntityId(item), item.shipping_address);
        this.props.setTrackingDeliveryState({ 'prop': 'isOrder', 'value': false });
        this.props.analytics360({tag: TagsAnalytics.AnalyticsEventHomeDeliverySectionAccess, rating: getEntityId(item)});
        return Routing.route(Routing.digitalTicketGroup, {type: 'push'});
      }
      return Routing.route(Routing.digitalTicketDetail, {type: 'push'});
    } else {
      this._handleValueChange('order', item);
      this._handleValueChange('orderId', getOrderId(item));

      if (shippingHasDelivery) {
        this.props.setShopSelected(item);
        this.props.updateItemSelect(item.order_id, item.shipping_address);
        this.props.setTrackingDeliveryState({ 'prop': 'isOrder', 'value': true });
        this.props.analytics360({tag: TagsAnalytics.AnalyticsEventHomeDeliverySectionAccess, rating: item.order_id});
        return Routing.route(Routing.ordersGroup, {type: 'push'});
      }

      Routing.route(Routing.ordersDetail);
    }
  };

  _onPressItem (date, months, year, item){
    const startOfMonth = moment(date, 'MM-YYYYY').startOf('month').format('YYYY-MM-DD');
    const endOfMonth   = moment(date, 'MM-YYYYY').endOf('month').format('YYYY-MM-DD');

    if(!item.isLoaded){
      this.props.setDataDigitalTicketsYears(months, year, true)
      return this._apiGetPurchases(startOfMonth, endOfMonth);
    }

    this.props.setDataDigitalTicketsYears(months, year, false)

  }

  _onPressScan = () => {
    this.props.analytics360({tag: TagsAnalytics.AnalyticsEventDigitalTicketQrClick});
    Routing.route(Routing.scan, {
      type:      'push',
      modalInfo: true,
      callback:  this._callbackScan,
      isProduct: false
    });
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {strings('digitalTicket.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item) => {
    const createdAt = getItemCreatedAt(item);
    const name      = getItemShopName(item);
    const price     = getItemGrandTotal(item);
    const ticketId  = getItemTicketId(item);
    const status    = getItemStatusLabel(item);
    const isTicket  = getTicketIsTicket(item);

    return (
      <DigitalTicketItem
        name={name}
        ticketId={ticketId}
        createdAt={createdAt}
        price={price}
        statusLabel={status}
        isTicket={isTicket}
        onPress={() => this._onPressDetailTicket(item)}
      />
    )
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  containerList: {
    //flex: 0.85
    flex: 1
  },
  containerButton: {
    flex: 0.15,
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Style.PADDING
  },
});

const mapStateToProps = ({ AppReducer, DigitalTicketReducer }) => {
  const { shippingStatus } = AppReducer;
  const { dataDigitalTickets, isLoading, dataDigitalTicketsDates } = DigitalTicketReducer;
  return { dataDigitalTickets, shippingStatus, isLoading, dataDigitalTicketsDates };
};

const mapStateToPropsAction = {
  apiGetPurchases,
  apiGetDatePurchases,
  apiPostDigitalTicketAdd,
  analytics360,
  clearDataDigitalTicket,
  setDataDigitalTicketsYears,
  setTrackingDeliveryState,
  setShopSelected,
  setOrdersState,
  updateItemSelect
};

export default connect(mapStateToProps, mapStateToPropsAction)(DigitalTicketContainer);
