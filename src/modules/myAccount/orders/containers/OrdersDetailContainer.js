import React, { Component } from 'react';
import {
  FlatList,
  Image,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  getCartAnniversary,
  getCartAnniversaryInfo,
  getCartCustomOptions,
  getCartName,
  getCartPrice,
  getCartProductImage,
  getCartProductMeasureUnit,
  getCartQuantity,
  getCartQuantityLabel,
  getCartRowTotal,
  getCartSpecialPrice,
} from 'modules/cart/CartActions';
import {
  apiGetCustomerOrder,
  apiGetOrderInfo,
  apiPostCustomerCancelOrder,
  apiPostCustomerReOrder,
  getDeliveryDate,
  getDetail,
  getOrderBillingAddress,
  getOrderCity,
  getOrderCouponsHomaiList,
  getOrderCreatedAt,
  getOrderDiscountAmount,
  getOrderDiscountBP,
  getOrderFirstName,
  getOrderGrandTotal,
  getOrderIncrementId,
  getOrderItems,
  getOrderLastName,
  getOrderPostCode,
  getOrderRegionLabel,
  getOrderShippingAddress,
  getOrderShippingAmount,
  getOrderStatusLabel,
  getOrderStreet,
  getOrderSubtotal,
  getPaymentDescription,
  getPhone,
  getShippingDescription,
} from 'modules/myAccount/orders/OrdersActions';
import { setProductInfo } from 'modules/product/ProductActions';

// Components
import { Loading, NoData } from 'components';
import OrderItem from 'modules/myAccount/orders/components/OrderItem';
import OrderTotal from 'modules/myAccount/orders/components/OrderTotal';

// Resources
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { DinoButton } from '../../../../components';
import { localAssets } from '../../../../resources/assets/assets';
import { analytics360 } from '../../../../services/analytics/AnalyticsActions';
import TagsAnalytics from '../../../../services/analytics/TagsAnalytics';
import { dateDiff, formatDate } from '../../../../utils';
import DialogManager from '../../../../utils/managers/DialogManager';
import AnniversaryManager from '../../../anniversary/AnniversaryManager';
import WalletManager from '../../wallet/managers/WalletManager';
import { getOrderStatusCode } from '../OrdersActions';
import { OrderStatus } from '../OrdersStatus';

const StatusCode = Object.freeze({
  PROCESSING_TOKENIZED: 'processing_tokenized',
  PENDING: 'pendiente_preparar',
  PROCESSING_PAYED: 'processing_payed',
});

class OrdersDetailContainer extends Component {
  componentDidMount() {
    this._apiGetCustomerOrder();
    this._apiGetOrderInfo();
  }

  render() {
    return this.renderContent();
  }

  renderContent() {
    const { isLoadingOrder } = this.props;
    if (isLoadingOrder) {
      return (
        <View style={styles.container}>
          <Loading fullScreen={false} />
        </View>
      );
    } else {
      return (
        <SafeAreaView style={styles.container}>
          <View style={styles.container}>
            <ScrollView
              contentContainerStyle={styles.containerScrollView}
              refreshControl={
                <RefreshControl
                  refreshing={isLoadingOrder}
                  onRefresh={() => this._apiGetCustomerOrder()}
                />
              }>
              {this.renderOrderInfo()}
              {this.renderOrderShipping()}
              {this.renderOrderBilling()}
              {this.renderOrderItems()}
              {this.renderOrderTotal()}
              {this.renderAnniversary2020()}
            </ScrollView>
          </View>
          <View style={styles.containerButton}>
            {this.renderButtonsBottom()}
          </View>
        </SafeAreaView>
      );
    }
  }

  renderAnniversary2020 = () => {
    const { anniversary2020 } = this.props;
    const anniversary2020IsActive =
      AnniversaryManager.getActive(anniversary2020);
    const textLegal = AnniversaryManager.getTextEmailPromotion(anniversary2020);
    const title = AnniversaryManager.getTittle(anniversary2020);

    if (anniversary2020IsActive && textLegal) {
      return (
        <View style={styles.containerAnniversary2020}>
          <Text style={[Texts.title, Texts.textColorPrimary]}>{title}</Text>
          <Text
            style={Texts.textNormal}
            // onPress={() => {
            //   Actions.popTo(Routing.anniversaryContainer, { title });
            // }}
          >
            {textLegal}
          </Text>
        </View>
      );
    }
    return <View />;
  };

  renderButtonsBottom() {
    const { isLoading, order } = this.props;
    const statusCode = getOrderStatusCode(order);
    let isStateComplete =
      order?.state_code !== undefined
        ? order?.state_code === OrderStatus.COMPLETE
        : undefined;
    if (isStateComplete === undefined) {
      isStateComplete =
        statusCode === OrderStatus.COMPLETE ||
        statusCode === OrderStatus.DISPONIBLE_EN_TAQUILLA ||
        statusCode === OrderStatus.FACTURADO_MANUAL ||
        statusCode === OrderStatus.RECOGIDO_TAQUILLA;
    }

    const hasTwoButtons =
      statusCode === OrderStatus.COMPLETE ||
      statusCode === StatusCode.PROCESSING_TOKENIZED ||
      statusCode === StatusCode.PROCESSING_PAYED ||
      statusCode === StatusCode.PENDING ||
      isStateComplete;

    return (
      <View
        style={[
          styles.containerButtonsBottom,
          hasTwoButtons ? { justifyContent: 'space-between' } : {},
        ]}>
        {statusCode === StatusCode.PROCESSING_TOKENIZED ||
        statusCode === StatusCode.PROCESSING_PAYED ||
        statusCode === StatusCode.PENDING
          ? this.renderButtonCancelOrder()
          : null}
        {isStateComplete && (
          <DinoButton
            buttonText={strings('digitalTicketDetail.requestInvoice')}
            buttonStyle={styles.buttonInView}
            onPress={this._onPressRequestInvoice}
          />
        )}
        <DinoButton
          fullWidth={!hasTwoButtons}
          buttonText={strings('button.tryCart')}
          buttonStyle={hasTwoButtons ? styles.buttonInView : {}}
          loading={isLoading}
          onPress={!isLoading ? this._onPressReOrder : () => {}}
        />
      </View>
    );
  }

  renderButtonCancelOrder = () => {
    const { isLoadingCancel } = this.props;
    return (
      <DinoButton
        buttonText={strings('button.cancelOrder')}
        buttonStyle={[styles.buttonCancelOrder, styles.buttonInView]}
        buttonTextColor={Color.red}
        loading={isLoadingCancel}
        onPress={!isLoadingCancel ? this._onPressCancelOrder : () => {}}
      />
    );
  };

  renderOrderBilling = () => {
    const { order } = this.props;
    const billingAddress = getOrderBillingAddress(order);
    const city = getOrderCity(billingAddress);
    const firstName = getOrderFirstName(billingAddress);
    const lastName = getOrderLastName(billingAddress);
    const postCode = getOrderPostCode(billingAddress);
    const regionLabel = getOrderRegionLabel(billingAddress);
    const street = getOrderStreet(billingAddress);
    const phone = getPhone(billingAddress);

    return (
      <View style={[styles.containerAddressBilling]}>
        <Text
          style={[
            styles.textOrderLabel,
            { marginBottom: Style.PADDING_LESS4 },
          ]}>
          {strings('orders.orderDataBilling')}
        </Text>
        <Text style={[styles.textOrderGray, { paddingBottom: Style.PADDING }]}>
          {`${firstName} ${lastName}\n${street}\n${city}\n${postCode} ${regionLabel}\n${phone}`}
        </Text>
      </View>
    );
  };

  renderOrderInfo = () => {
    const { order } = this.props;
    const createdAt = getOrderCreatedAt(order);
    const detail = getDetail(order);
    const incrementId = getOrderIncrementId(order);
    const statusLabel = getOrderStatusLabel(order);
    const shippingDescription = getShippingDescription(order);
    const paymentMethod = getPaymentDescription(order);
    const deliveryDate = getDeliveryDate(order);

    return (
      <View style={styles.containerInfo}>
        <View style={{ flexDirection: 'row', marginBottom: Style.PADDING }}>
          <View
            style={{
              flex: 0.2,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Image
              source={localAssets.icShoppingOnline}
              style={styles.imageTicket}
              resizeMode={'contain'}
            />
          </View>
          <View style={{ flex: 0.8, justifyContent: 'space-around' }}>
            <Text style={[Texts.productTitle, Texts.productPrice]}>
              {strings('label.purchaseOnline').toUpperCase()}
            </Text>
            <View>
              <Text style={[Texts.title, styles.title, { marginBottom: 0 }]}>
                {strings('orders.orderDetails')}
              </Text>
              <Text style={[Texts.textNormal, styles.textOrderNumber]}>
                {strings('orders.orderNumber', {
                  order: incrementId,
                }).toUpperCase()}
              </Text>
            </View>
          </View>
        </View>
        <Text
          style={[
            styles.textOrderLabel,
            { marginBottom: Style.PADDING_LESS4, marginTop: Style.PADDING },
          ]}>
          {strings('orders.orderState')}{' '}
          {<Text style={styles.textOrderGray}>{statusLabel}</Text>}
        </Text>
        <Text
          style={[
            styles.textOrderLabel,
            { marginBottom: Style.PADDING_LESS4 },
          ]}>
          {strings('orders.orderDate')}{' '}
          {<Text style={styles.textOrderGray}>{createdAt}</Text>}
        </Text>
        <Text
          style={[
            styles.textOrderLabel,
            { marginBottom: Style.PADDING_LESS4 },
          ]}>
          {strings('orders.shippingMethod')}{' '}
          {<Text style={styles.textOrderGray}>{shippingDescription}</Text>}
        </Text>
        <Text
          style={[
            styles.textOrderLabel,
            { marginBottom: Style.PADDING_LESS4 },
          ]}>
          {strings('orders.paymentMethod')}{' '}
          {<Text style={styles.textOrderGray}>{paymentMethod}</Text>}
        </Text>
        <Text
          style={[
            styles.textOrderLabel,
            detail ? { marginBottom: Style.PADDING_LESS4 } : {},
          ]}>
          {strings('orders.deliveryDay')}{' '}
          {<Text style={styles.textOrderGray}>{deliveryDate}</Text>}
        </Text>
        {detail ? (
          <Text style={[styles.textOrderLabel]}>
            {strings('orders.observations')}{' '}
            {<Text style={styles.textOrderGray}>{detail}</Text>}
          </Text>
        ) : (
          <View />
        )}
      </View>
    );
  };

  renderOrderItems = () => {
    const { order } = this.props;
    const items = getOrderItems(order);
    return (
      <View style={styles.containerAddress}>
        <Text style={styles.textOrderLabel}>{strings('orders.yourOrder')}</Text>
        <FlatList
          data={items}
          removeClippedSubviews={true}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => this._renderItem(item)}
        />
      </View>
    );
  };

  renderOrderShipping = () => {
    const { order } = this.props;
    const shippingAddress = getOrderShippingAddress(order);
    const city = getOrderCity(shippingAddress);
    const firstName = getOrderFirstName(shippingAddress);
    const lastName = getOrderLastName(shippingAddress);
    const postCode = getOrderPostCode(shippingAddress);
    const regionLabel = getOrderRegionLabel(shippingAddress);
    const street = getOrderStreet(shippingAddress);
    const phone = getPhone(shippingAddress);
    return (
      <View style={styles.containerAddress}>
        <Text
          style={[
            styles.textOrderLabel,
            { marginBottom: Style.PADDING_LESS4 },
          ]}>
          {strings('orders.orderDataShipping')}
        </Text>
        <Text style={styles.textOrderGray}>
          {`${firstName} ${lastName}\n${street}\n${city}\n${postCode} ${regionLabel}\n${phone}`}
        </Text>
      </View>
    );
  };

  renderOrderTotal = () => {
    const { order, orderInfo, bagRewardText } = this.props;
    const couponsHomaiList = getOrderCouponsHomaiList(order);
    const discountAmount = getOrderDiscountAmount(order);
    const discountBP = getOrderDiscountBP(order);
    const grandTotal = getOrderGrandTotal(order);
    const shippingAmount = getOrderShippingAmount(order);
    const subtotal = getOrderSubtotal(order);
    const anniversaryInfo = getCartAnniversaryInfo(order);
    const anniversary = getCartAnniversary(anniversaryInfo);

    const appliedCards = WalletManager.getAppliedCards(orderInfo);
    const isWalletGrandTotalEnabled =
      WalletManager.getWalletGrandTotalEnabled(orderInfo);
    const walletGrandTotalFormatted =
      WalletManager.getWalletGrandTotalFormatted(orderInfo);

    const dinitosRewardsValue =
      order?.dinitos_bags_reward?.discount_amount || 0;
    const dinitosRewardsName = bagRewardText;
    return (
      <OrderTotal
        appliedCards={appliedCards}
        couponsHomaiList={couponsHomaiList}
        discountAmount={discountAmount}
        discountBP={discountBP}
        grandTotal={grandTotal}
        isWalletGrandTotalEnabled={isWalletGrandTotalEnabled}
        shippingAmount={shippingAmount}
        subTotal={subtotal}
        anniversary={anniversary}
        anniversaryInfo={anniversaryInfo}
        walletGrandTotalFormatted={walletGrandTotalFormatted}
        dinitosRewardsValue={dinitosRewardsValue}
        dinitosRewardsName={dinitosRewardsName}
      />
    );
  };

  /** PRIVATE METHODS **/
  _apiGetCustomerOrder = () => {
    this.props.apiGetCustomerOrder(this.props);
  };

  _apiGetOrderInfo = () => {
    const { order_id } = this.props.order;
    this.props.apiGetOrderInfo(order_id);
  };

  _apiPostCustomerCancelOrder = () => {
    const { order_id } = this.props.order;
    this.props.apiPostCustomerCancelOrder(this.props, order_id);
  };

  _apiPostCustomerReorder = () => {
    const { increment_id } = this.props.order;
    this.props.apiPostCustomerReOrder(this.props, increment_id);
  };

  _onPressDetails = item => {
    this.props.setProductInfo(item);
    Routing.route(Routing.productDetail);
  };

  _onPressCancelOrder = () => {
    this._apiPostCustomerCancelOrder();
  };

  _onPressReOrder = () => {
    this._apiPostCustomerReorder();
  };

  _onPressRequestInvoice = () => {
    const { invoiceFormData, order } = this.props;

    const createdAt = order?.created_at;

    const datesDifference = dateDiff({
      previousDate: new Date(formatDate(createdAt)),
    });

    if (
      invoiceFormData?.expiration_days &&
      datesDifference > Number(invoiceFormData?.expiration_days)
    ) {
      DialogManager.singleAlert(invoiceFormData?.expired_message || '');
      return;
    }

    this.props.analytics360({
      tag: TagsAnalytics.AnalyticsEventRequestInvoiceClick,
      rating: order?.order_id || '',
    });
    Routing.route(Routing.requestInvoiceGroup, {
      online: 1,
      purchaseId: order?.increment_id || '',
    });
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {strings('orders.emptyListProducts')}
      </NoData>
    );
  };

  _renderItem = item => {
    const { imagesBaseHost } = this.props;
    const { products } = this.props.imagesPaths;
    const image = getCartProductImage(item);
    const name = getCartName(item);
    const price = getCartPrice(item);
    const specialPrice = getCartSpecialPrice(item);
    const qty = getCartQuantity(item);
    const qtyLabel = getCartQuantityLabel(item);
    const rowTotal = getCartRowTotal(item);
    const measureUnit = getCartProductMeasureUnit(item);
    const customOptions = getCartCustomOptions(item);

    return (
      <OrderItem
        image={`${imagesBaseHost}${products}${image}`}
        title={name}
        price={price}
        specialPrice={specialPrice}
        quantity={qty}
        quantityLabel={qtyLabel}
        rowTotal={rowTotal}
        measureUnit={measureUnit}
        customOptions={customOptions}
        onPress={() => this._onPressDetails(item)}
      />
    );
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerAddress: {
    marginTop: Style.PADDING,
  },
  containerAddressBilling: {
    borderBottomWidth: 0.5,
    borderColor: Color.lightGrey,
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING_LESS4,
  },
  containerButton: {
    flex: 0.15,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Style.PADDING,
  },
  containerButtonLeft: {
    flex: 0.5,
    justifyContent: 'center',
    marginRight: Style.PADDING_LESS5,
    marginLeft: 0,
  },
  containerButtonRight: {
    flex: 0.5,
    justifyContent: 'center',
    marginRight: 0,
    marginLeft: Style.PADDING_LESS5,
  },
  containerButtonFullView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Style.PADDING_LESS5,
  },
  containerButtonsBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    // padding: Style.PADDING
  },
  containerAnniversary2020: {
    marginBottom: Style.PADDING,
    marginTop: Style.PADDING,
  },
  containerInfo: {
    borderBottomWidth: 0.5,
    borderColor: Color.lightGrey,
    marginBottom: Style.PADDING_LESS4,
  },
  containerScrollView: {
    padding: Style.PADDING,
  },
  containerSubtotal: {
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerTotal: {
    paddingTop: Style.PADDING,
  },
  containerTotalRow: {
    flexDirection: 'row',
  },
  textOrderGray: {
    fontSize: Style.FONT_SIZE,
    color: Color.gray,
  },
  textOrderLabel: {
    fontSize: Style.FONT_SIZE,
    color: Color.primary,
    marginBottom: Style.PADDING,
  },
  textOrderNumber: {},
  textRowTitle: {
    flex: 0.65,
    fontSize: Style.FONT_SIZE,
    textAlign: 'right',
    //padding: Style.PADDING_LESS2
  },
  textRowValue: {
    flex: 0.35,
    textAlign: 'right',
    padding: Style.PADDING_LESS2,
  },
  title: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.primary,
    fontWeight: '600',
    marginBottom: Style.PADDING,
  },
  imageTicket: {
    tintColor: Color.primary,
    width: 90,
    height: 60,
  },
  buttonInView: {
    width: '48%',
  },
  buttonCancelOrder: {
    backgroundColor: Color.white,
    borderColor: Color.red,
    borderWidth: 2,
  },
});

const mapStateToProps = ({ AppReducer, OrdersReducer, UserReducer }) => {
  const {
    hispamerCoupons,
    imagesBaseHost,
    imagesPaths,
    anniversary2020,
    invoiceFormData,
    rewardText,
  } = AppReducer;
  const {
    isLoading,
    isLoadingOrder,
    isLoadingCancel,
    order,
    incrementId,
    orderInfo,
  } = OrdersReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    hispamerCoupons,
    imagesBaseHost,
    imagesPaths,
    anniversary2020,
    isLoading,
    isLoadingOrder,
    isLoadingCancel,
    order,
    incrementId,
    orderInfo,
    accessToken,
    storeCode,
    invoiceFormData,
    bagRewardText: rewardText?.bags_reward_text || '',
  };
};

const mapStateToPropsAction = {
  analytics360,
  apiGetCustomerOrder,
  apiGetOrderInfo,
  apiPostCustomerCancelOrder,
  apiPostCustomerReOrder,
  setProductInfo,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(OrdersDetailContainer);
