import React, { Component } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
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
  apiGetDigitalTicketById,
  apiPostDigitalTicketReOrder,
  getItemCreatedAt,
  getItemEntityId,
  getItemInvoiceNumber,
  getItemPaymentMethod,
  getItemProducts,
  getItemShopIsRated,
  getItemShopName,
  getItemTicketId,
} from 'modules/digitalTicket/DigitalTicketActions';
import {
  getOrderDiscountAmount,
  getOrderDiscountBP,
  getOrderGrandTotal,
  getOrderShippingAmount,
  getOrderSubtotal,
} from 'modules/myAccount/orders/OrdersActions';
import { setProductInfo } from 'modules/product/ProductActions';

// Components
import { Loading, NoData, DinoButton } from '../../../components';
import OrderItem from 'modules/myAccount/orders/components/OrderItem';
import OrderTotal from 'modules/digitalTicket/components/OrderTotal';

// Resources
import { strings } from 'resources/locales/i18n';
import { Texts } from 'resources/styles';
import { Style } from 'resources/styles/Style';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import { localAssets } from '../../../resources/assets/assets';
import { getItemPaymentMethods } from '../DigitalTicketActions';
import { analytics360 } from '../../../services/analytics/AnalyticsActions';
import TagsAnalytics from '../../../services/analytics/TagsAnalytics';
import { dateDiff, formatDate } from '../../../utils';
import DialogManager from '../../../utils/managers/DialogManager';

class DigitalTicketDetailContainer extends Component {
  componentDidMount() {
    this._apiGetDigitalTicketById();
  }

  render() {
    const { isLoading } = this.props;

    if (isLoading) {
      return (
        <View style={styles.container}>
          <Loading transparent={false} visible={true} />
        </View>
      );
    }

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollView}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={() => this._onFlatListRefresh()}
            />
          }>
          {this.renderContentTop()}
          {this.renderButtonRate()}
          {this.renderContentInfo()}
        </ScrollView>
        {this.renderContentBottom()}
      </SafeAreaView>
    );
  }

  renderButtonRate() {
    const { isLoading, selectShop } = this.props;
    const isRated = getItemShopIsRated(selectShop);
    const buttonStyle =
      isRated || isRated === true
        ? {
            backgroundColor: Color.white,
            borderColor: Color.second,
            borderWidth: 2,
          }
        : { backgroundColor: Color.second };
    const textStyle = isRated || isRated === true ? Color.second : Color.white;
    const title =
      isRated || isRated === true
        ? strings('button.purchaseRated')
        : strings('button.ratePurchase');
    //const disabled = isRated || isRated === true;

    // This shopping is already rated or not available to rate
    if (isLoading) {
      return <View />;
    }

    return (
      <View style={styles.containerContentTop}>
        <DinoButton
          buttonText={title}
          buttonStyle={[buttonStyle, styles.buttonInView]}
          buttonTextColor={textStyle}
          //disabled={disabled}
          onPress={
            isRated ? this._onPressRatingShowResult : this._onPressRating
          }
        />
        <DinoButton
          buttonStyle={styles.buttonInView}
          buttonColor={Color.second}
          buttonText={strings('button.seePaperTicket')}
          onPress={this._onPressPaperTicket}
        />
      </View>
    );
  }

  renderContentBottom() {
    const { isLoadingReOrder } = this.props;

    return (
      <View style={styles.containerContentBottom}>
        <DinoButton
          buttonStyle={styles.buttonInView}
          buttonText={strings('digitalTicketDetail.requestInvoice')}
          onPress={this._onPressRequestInvoice}
        />

        <DinoButton
          buttonStyle={styles.buttonInView}
          buttonText={strings('digitalTicketDetail.repurchase')}
          loading={isLoadingReOrder}
          onPress={!isLoadingReOrder ? this._onPressRepurchase : null}
        />
      </View>
    );
  }

  renderContentInfo() {
    const { isLoading, selectShop } = this.props;
    const data = getItemProducts(selectShop);

    return (
      <FlatList
        contentContainerStyle={styles.containerContentInfo}
        data={data}
        refreshing={isLoading}
        //onRefresh={this._onFlatListRefresh}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => this._renderItem(item)}
        ListEmptyComponent={!isLoading && this._renderEmptyList}
        ListFooterComponent={this.renderContentInfoTotal()}
      />
    );
  }

  renderContentInfoTotal() {
    const { isLoading, selectShop } = this.props;
    const discountAmount = getOrderDiscountAmount(selectShop);
    const discountBP = getOrderDiscountBP(selectShop);
    const grandTotal = getOrderGrandTotal(selectShop);
    const shippingAmount = getOrderShippingAmount(selectShop);
    const subtotal = getOrderSubtotal(selectShop);
    const paymentMethods = getItemPaymentMethods(selectShop);

    if (isLoading || selectShop.length === 0) {
      return null;
    }

    return (
      <OrderTotal
        discountAmount={discountAmount}
        discountBP={discountBP}
        grandTotal={grandTotal}
        shippingAmount={'0,00'}
        subTotal={subtotal}
        paymentMethods={paymentMethods}
      />
    );
  }

  renderContentTop() {
    const { selectShop } = this.props;
    const date = getItemCreatedAt(selectShop);
    const invoiceNumber = getItemInvoiceNumber(selectShop);
    const name = getItemShopName(selectShop);
    const paymentMethod = getItemPaymentMethod(selectShop);
    const ticketId = getItemTicketId(selectShop);

    return (
      <View
        style={{
          flexDirection: 'row',
          padding: Style.PADDING,
          paddingBottom: 0,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          style={{ flex: 0.2, alignItems: 'center', justifyContent: 'center' }}>
          <Image
            source={localAssets.icShoppingCart}
            style={styles.imageTicket}
            resizeMode={'contain'}
          />
        </View>
        <View
          style={{
            flex: 0.8,
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            paddingLeft: Style.PADDING,
          }}>
          <Text style={[Texts.productTitle, Texts.productPrice]}>
            {strings('label.purchaseInStore').toUpperCase()}
          </Text>
          <Text style={Texts.detailTicketText}>{name}</Text>
          <Text style={[Texts.detailTicketText, styles.textCode]}>
            {strings('digitalTicketDetail.numberTicket', { value: ticketId })}
          </Text>
          <Text style={Texts.detailTicketText}>
            {strings('digitalTicketDetail.date', { value: date })}
          </Text>
          {paymentMethod.length > 0 && (
            <Text style={Texts.detailTicketText}>
              {strings('digitalTicketDetail.paymentMethod', {
                value: paymentMethod,
              })}
            </Text>
          )}
          {invoiceNumber.length > 0 && (
            <Text style={Texts.detailTicketText}>{invoiceNumber}</Text>
          )}
        </View>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetDigitalTicketById = () => {
    const { selectShop } = this.props;
    const entityId = getItemEntityId(selectShop);
    this.props.apiGetDigitalTicketById(entityId);
  };

  _apiPostDigitalTicketReOrder = () => {
    const { selectShop } = this.props;
    const entityId = getItemEntityId(selectShop);
    this.props.apiPostDigitalTicketReOrder(entityId);
  };

  _onFlatListRefresh = () => {
    this._apiGetDigitalTicketById();
  };

  _onPressItem = item => {
    this.props.setProductInfo(item);
    Routing.route(Routing.productDetail);
  };

  _onPressRating = () => {
    Routing.route(Routing.ratingGroup);
  };

  _onPressRatingShowResult = () => {
    Routing.route(Routing.ratingShowResult);
  };

  _onPressPaperTicket = () => {
    Routing.route(Routing.paperTicket);
  };

  _onPressRepurchase = () => {
    this._apiPostDigitalTicketReOrder();
  };

  _onPressRequestInvoice = () => {
    const { selectShop, invoiceFormData } = this.props;

    const createdAt = selectShop?.created_at;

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

    const entityId = getItemEntityId(selectShop);
    this.props.analytics360({
      tag: TagsAnalytics.AnalyticsEventRequestInvoiceClick,
      rating: entityId,
    });
    Routing.route(Routing.requestInvoiceGroup, {
      online: 0,
      purchaseId: selectShop?.ticket_id || '',
    });
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {strings('digitalTicketDetail.emptyList')}
      </NoData>
    );
  };

  _renderItem = item => {
    const { imagesBaseHost, imagesPaths } = this.props;
    const { products } = imagesPaths;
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
        onPress={() => this._onPressItem(item)}
      />
    );
  };
}

const styles = StyleSheet.create({
  button: {
    marginTop: 0,
  },
  buttonDisabled: {
    backgroundColor: Color.white,
  },
  container: {
    flex: 1,
  },
  containerButtonLeft: {
    flex: 0.5,
    justifyContent: 'center',
    marginRight: Style.PADDING_LESS5,
  },
  containerButtonRight: {
    flex: 0.5,
    justifyContent: 'center',
    marginLeft: Style.PADDING_LESS5,
  },
  containerContentBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    padding: Style.PADDING,
  },
  containerContentInfo: {
    padding: Style.PADDING,
  },
  containerContentTop: {
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
    padding: Style.PADDING,
    paddingTop: 0,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Style.PADDING,
  },
  textCode: {
    paddingTop: Style.PADDING_LESS5,
    paddingBottom: Style.PADDING_LESS5,
  },
  imageTicket: {
    tintColor: Color.primary,
    width: 90,
    height: 60,
  },
  buttonInView: {
    width: '48%',
  },
});

const mapStateToProps = ({ AppReducer, DigitalTicketReducer }) => {
  const { imagesBaseHost, imagesPaths, invoiceFormData } = AppReducer;
  const { isLoading, isLoadingReOrder, selectShop } = DigitalTicketReducer;
  return {
    imagesBaseHost,
    imagesPaths,
    isLoading,
    isLoadingReOrder,
    selectShop,
    invoiceFormData,
  };
};

const mapStateToPropsAction = {
  analytics360,
  apiGetDigitalTicketById,
  apiPostDigitalTicketReOrder,
  setProductInfo,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(DigitalTicketDetailContainer);
