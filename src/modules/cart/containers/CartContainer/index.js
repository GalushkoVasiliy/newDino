import React, { Component } from 'react';
import {
  FlatList,
  Image,
  Platform,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';

// Action
import {
  addToCart,
  apiGetCart,
  apiGetCartConditions,
  getCartAnniversary,
  getCartAnniversaryInfo,
  getCartCustomOptions,
  getCartCustomOptionsLabel,
  getCartDiscountDescription,
  getCartItems,
  getCartName,
  getCartPrice,
  getCartProductDinitos,
  getCartProductHasDinitos,
  getCartProductId,
  getCartProductImage,
  getCartProductItemId,
  getCartProductMeasureUnit,
  getCartProductPromotion,
  getCartQuantity,
  getCartQuantityLabel,
  getCartRowTotal,
  getCartShipping,
  getCartShowUnit,
  getCartSubtotal,
  getCartSubtotalWithDiscount,
  getCartTotalDiscount,
  getDinitosQuantity,
  getMinOrderQty,
  quantityDecrease,
  quantityIncrease,
  removeProducts,
} from 'modules/cart/CartActions';
import { apiGetAddresses } from 'modules/myAccount/addresses/actions/AddressesActions';
import {
  apiGetCartShipping,
  clearDataCheckout,
  apiGetTotalDinitosInCheckout,
  apiGetDinitosReward,
} from 'modules/checkout/CheckoutAction';
import {
  apiGetProduct,
  getProductHasOptions,
  setCustomOptionValue,
  setProductDetailsState,
  setProductInfo,
  setQuantityDefault,
  setProductState,
} from 'modules/product/ProductActions';
import { setHomeDataState } from 'modules/home/HomeActions';
import { apiGetCustomerExtraInfo } from 'services/userExtraInfo/UserExtraInfoActions';
import { setCmsState } from 'modules/cms/CmsActions';
// Components
import { Loading, NoData } from 'components';
import CartItem from 'modules/cart/components/CartItem';
import Dinitos from 'modules/cart/components/Dinitos';
import ItemCategories from 'modules/categories/components/ItemCategories';
import SummaryPrice from 'modules/cart/components/SummaryPrice';

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { getAsset, localAssets } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Forms, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import Analytics from 'services/analytics/Analytics';
import TagsAnalytics from 'services/analytics/TagsAnalytics';
import { clearWalletCheckoutData } from 'modules/myAccount/wallet/WalletActions';
import NavBarCart from 'modules/navigation/NavBarCart';
import getCartItemsCartManager from 'modules/cart/managers/CartManager';
import { ItemType } from 'modules/product/managers/AttributeTypes';
import DinitosRewardsAdvice from './DinitosRewardsAdvice';
import { cartStyles } from 'modules/cart/styles';
import RNUxcam from 'react-native-ux-cam';

const styles = cartStyles;

class CartContainer extends Component {
  state = {
    assets: getAsset(),
    index: 0,
    isOpen: false,
    loadingOpen: false,
  };

  componentDidMount() {
    const { accessToken } = this.props;

    /*
    if (typeof loadApiCart !== 'undefined' && loadApiCart === false) {
      this.props.setHomeDataState({prop: 'loadApiHomes', value: true});
      console.log("Not load any api call again!!");
      return;
    } */

    if (accessToken && accessToken.length > 0) {
      this._apiGetCart();
      this._apiGetRewardsInfo();
    }
  }

  render() {
    const { cart, accessToken } = this.props;
    const { loadingOpen } = this.state;

    if (loadingOpen) {
      return (
        <View style={styles.container}>
          {/* <NavBarCart /> */}
          {this.renderRecalculateCart()}
          {this.renderDinitos()}
          <View style={styles.loaderContainer}>
            <Loading transparent={true} visible={true} color={Color.primary} />
          </View>
        </View>
      );
    }

    if (
      !cart ||
      !cart.items ||
      cart.items.length === 0 ||
      (!accessToken && accessToken.length === 0)
    ) {
      return (
        <View style={styles.container}>
          {/* <NavBarCart /> */}
          {this.renderRecalculateCart()}
          {this.renderCartEmpty()}
        </View>
      );
    }

    return (
      <View style={styles.container}>
        {/* <NavBarCart /> */}
        {this.renderRecalculateCart()}
        {this.renderDinitos()}
        {this.renderCartItems()}
        {this.renderCartFooter()}
      </View>
    );
  }

  renderCartEmpty = () => {
    const { dataOriginal, iconsBaseHost } = this.props;

    return (
      <ScrollView contentContainerStyle={styles.containerScrollView}>
        <View style={[Forms.width12, styles.containerScrollViewContent]}>
          <View style={styles.containerImage}>
            <Image
              style={styles.image}
              source={localAssets.imgCartEmpty}
              resizeMode={'contain'}
            />
          </View>
          <Text style={styles.textTitle}>{strings('cart.emptyCart')}</Text>
          <View style={styles.containerLine} />
          <Text style={styles.textNormal}>
            {strings('cart.addProductsFromLists')}
          </Text>
          <Text style={styles.textNormal}>
            {strings('cart.addProductsFromCatalog')}
          </Text>

          <FlatList
            contentContainerStyle={[
              Forms.width12,
              { flex: 1 },
              dataOriginal && dataOriginal.length
                ? null
                : { justifyContent: 'center' },
            ]}
            data={dataOriginal}
            numColumns={2}
            keyExtractor={item => item.category_id}
            renderItem={({ item, index }) => (
              <ItemCategories
                containerStyle={[styles.containerItem, {maxWidth: '50%'}]}
                textStyle={styles.textItem}
                item={item}
                indexDad={index}
                iconsBaseHost={iconsBaseHost}
                defaultImage={localAssets.icDefaultCategory}
                arrowDown={null}
                arrowRight={null}
                showChildren={false}
                disabled={true}
                onPress={() => {}}
              />
            )}
          />
        </View>
      </ScrollView>
    );
  };

  renderCartFooter = () => {
    const {
      cart,
      isLoadingCheckout,
      isLoadingAddresses,
      isLoadingCondtions,
      sopladeraPostcode,
      isLoadingCustomerExtraInfo,
      postalCode,
      blackFridayStore,
    } = this.props;
    const discount = getCartTotalDiscount(cart);
    const discountDesc = getCartDiscountDescription(cart);
    const subTotal = getCartSubtotal(cart);
    const subTotalDiscount = getCartSubtotalWithDiscount(cart);
    const shipping = getCartShipping(cart);
    const anniversaryInfo = getCartAnniversaryInfo(cart);
    const anniversary = getCartAnniversary(anniversaryInfo);

    let backgroundColor = Color.primary;

    if (sopladeraPostcode === postalCode) {
      backgroundColor = Color.primaryOrange;
    }
    if (blackFridayStore) {
      backgroundColor = Color.orangeBlackFriday;
    }

    return (
      <View style={styles.containerFooter}>
        <SummaryPrice
          blackFridayStore={blackFridayStore}
          anniversary={anniversary}
          discount={discount}
          discountDesc={discountDesc}
          shipping={shipping}
          subtotal={subTotal}
          total={subTotalDiscount}
        />
        <Button
          title={
            isLoadingCheckout ||
            isLoadingAddresses ||
            isLoadingCustomerExtraInfo
              ? ''
              : strings('button.makeAnOrder')
          }
          containerViewStyle={[Buttons.containerButtonAllWidth, { width: '100%' }]}
          buttonStyle={[
            Buttons.buttonPrimary,
            { marginTop: 0, marginBottom: 0, backgroundColor: backgroundColor, alignItems: 'center', width: '100%', },
          ]}
          textStyle={[
            styles.buttonText,
            blackFridayStore ? Texts.textColorBlack : Texts.textColorWhite,
            {
              textAlign: 'center',
              width: '100%',
            }
          ]}
          titleStyle={{
            textAlign: 'center',
            width: '100%',
          }}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
          color={blackFridayStore ? Color.black : Color.white}
          loading={
            isLoadingCheckout ||
            isLoadingAddresses ||
            isLoadingCustomerExtraInfo ||
            isLoadingCondtions
          }
          onPress={() =>
            isLoadingCheckout || isLoadingAddresses || isLoadingCondtions
              ? {}
              : this._onCheckingCartInfo()
          }
        />
      </View>
    );
  };

  renderCartItems = () => {
    const { cart, isLoading } = this.props;
    const data = getCartItems(cart);

    return (
      <View style={styles.container}>
        <FlatList
          // contentContainerStyle={[ { flexGrow: 1 } , data && data.length ? null : { justifyContent: 'center'} ]}
          extraData={this.state}
          data={data}
          refreshing={isLoading}
          onRefresh={this._onFlatListRefresh}
          removeClippedSubviews={true}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => this._renderItem(item, index)}
          ListEmptyComponent={!isLoading && this._renderEmptyList}
        />
      </View>
    );
  };

  renderDinitos = () => {
    const {
      blackFridayStore,
      deliveryDinitosEnable,
      deliveryDinitosLimit,
      pickupDinitosEnable,
      pickupDinitosLimit,
      pickupPointDinitosEnable,
      pickupPointDinitosLimit,
      cart,
      dinitosCmsBlock,
      dinitosAccumulatedEnabled,
      rewards,
      totalDinitosUpdated,
    } = this.props;

    if (dinitosAccumulatedEnabled) {
      return (
        <DinitosRewardsAdvice
          rewards={rewards}
          rewardsOnCart={cart?.dinitos_rewards_quote || []}
          totalDinitosUpdated={totalDinitosUpdated}
        />
      );
    }

    if (
      !deliveryDinitosEnable &&
      !pickupDinitosEnable &&
      !pickupPointDinitosEnable
    ) {
      return <View />;
    }

    return (
      <Dinitos
        dinitoQty={getDinitosQuantity(cart)}
        deliveryDinitosEnable={deliveryDinitosEnable}
        deliveryDinitosLimit={deliveryDinitosLimit}
        pickupDinitosEnable={pickupDinitosEnable}
        pickupDinitosLimit={pickupDinitosLimit}
        pickupPointDinitosEnable={pickupPointDinitosEnable}
        pickupPointDinitosLimit={pickupPointDinitosLimit}
        blackFridayStore={blackFridayStore}
        dinitosCms={dinitosCmsBlock}
        onPressDinitosCms={this._onPressOpenDinitosCms}
      />
    );
  };

  renderRecalculateCart = () => {
    const { isLoading } = this.props;

    if (isLoading) {
      return (
        <View style={styles.containerRecalculateCart}>
          <Text style={[Texts.alignCenter, { color: Color.white }]}>
            {strings('cart.recalculateCart')}
          </Text>
        </View>
      );
    }
    return <View />;
  };

  /** PRIVATE METHODS **/
  _apiGetAddresses = () => {
    const { emailOriginal, cart } = this.props;
    const subTotalDiscount = getCartSubtotalWithDiscount(cart);

    this.props.apiGetAddresses(this.props, () => {
      console.log('_apiGetAddresses - CallBackSuccess');

      RNUxcam.setUserIdentity(emailOriginal);

      /* RNUxcam.logEvent('cart', {
        email: emailOriginal,
        subtotal: subTotalDiscount,
      }); */

      RNUxcam.setUserProperty('cart_subtotal', subTotalDiscount);

      Routing.route(Routing.checkout);
    });
  };

  _apiGetCart = async () => {
    this.setState({ loadingOpen: true });
    await this.props.apiGetCart(this.props);
    this.setState({ loadingOpen: false });
  };

  _apiGetRewardsInfo = async () => {
    const { dinitosAccumulatedEnabled } = this.props;
    if (dinitosAccumulatedEnabled) {
      await this.props?.apiGetTotalDinitosInCheckout();
      await this.props?.apiGetDinitosReward(true);
    }
  };

  _apiGetCartShipping = () => {
    this.props.apiGetCartShipping(this.props, () => {
      this._apiGetAddresses();
    });
  };

  _apiGetProduct = async id => {
    await this.props.apiGetProduct(this.props, id);
  };

  _apiGetCustomerExtraInfo = async () => {
    const { accessToken } = this.props;
    if (accessToken && accessToken.length > 0) {
      await this.props.apiGetCustomerExtraInfo(this.props);
    }
  };

  _clearDataCheckout = () => {
    this.props.clearDataCheckout();
    this.props.clearWalletCheckoutData();
  };

  _onFlatListRefresh = () => {
    this._apiGetCart();
  };

  _onPressCheckout = async () => {
    await Analytics.logEvent(TagsAnalytics.AnalyticsEventBeginCheckout);
    this._clearDataCheckout();
    this._clearDataCheckout();
    await this._apiGetCustomerExtraInfo();
    await this._apiGetCartShipping();
  };

  _onCheckingCartInfo = async () => {
    await this.props.apiGetCartConditions(this._onPressCheckout);
  };

  _onPressEmptyCart = () => {
    const { cart } = this.props;
    const cartItems = getCartItems(cart);

    DialogManager.singleAlertTwoButtons(
      strings('cart.titleEmptyCart'),
      strings('cart.messageEmptyCart'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => {
        this._onPressRemoveProducts(cartItems);
      },
    );
  };

  _onPressCustomOptions = async item => {
    const ProductItemId = getCartProductItemId(item);
    const productId = getCartProductId(item);
    const hasOptions = getProductHasOptions(item);

    this.props.setQuantityDefault({ itemData: item, quantityFromCart: true });

    // Open/Close over the same product => Update flag
    if (this.state.index === ProductItemId) {
      this.setState({
        isOpen: !this.state.isOpen,
      });
      return;
    }

    // Open another product => Set new index and update flag
    this.setState({
      index: ProductItemId,
      isOpen: this.state.index === ProductItemId ? !this.state.isOpen : true,
    });

    if (hasOptions) {
      const customOptions = getCartItemsCartManager.getCustomOptions(item);
      await this._apiGetProduct(productId);
      this.props.setProductDetailsState({
        prop: 'item_type',
        value: ItemType.CART,
      });
      this.props.setProductDetailsState({
        prop: 'item_id',
        value: item.item_id,
      });

      customOptions.map((itemCustomOptions, index) => {
        this.props.setCustomOptionValue(index, itemCustomOptions.option_value);
      });

      return;
    }

    this.props.setProductInfo(item);
  };

  _onPressItem = async item => {
    const productId = getCartProductId(item);
    const hasOptions = getProductHasOptions(item);
    this.setState({ isOpen: false });
    this.props.setProductInfo(item);

    this.props.setQuantityDefault({ itemData: item, quantityFromCart: true });

    console.log('=========================== press item', hasOptions, item);

    if (hasOptions) {
      Routing.route(Routing.productDetail, {
        dontLoadProduct: true,
        dontRefreshQuantity: true,
      });
      const customOptions = getCartItemsCartManager.getCustomOptions(item);
      await this._apiGetProduct(productId);
      this.props.setProductDetailsState({
        prop: 'item_type',
        value: ItemType.CART,
      });
      this.props.setProductDetailsState({
        prop: 'item_id',
        value: item.item_id,
      });

      customOptions.map((itemCustomOptions, index) => {
        this.props.setCustomOptionValue(index, itemCustomOptions.option_value);
      });

      return;
    }
  };

  _onPressOpenDinitosCms = () => {
    const { dinitosCmsBlock } = this.props;
    const customTextSize =
      Platform.OS === 'ios'
        ? `
      const textElements = document.querySelectorAll("span, p");
      textElements.forEach((element) => {
        if (element && element.style && typeof element.style !== 'undefined') {
          element.style.fontSize = "3rem";
        }
      });
    `
        : '';
    if (dinitosCmsBlock) {
      this.props.setCmsState({
        prop: 'cmsBlockSelect',
        value: dinitosCmsBlock,
      });
      Routing.route(Routing.cmsFullScreen, {
        customInjectedJavaScript:
          `const images = document.querySelectorAll("img"); images.forEach(img => {
          if (img && img.style && typeof img.style !== 'undefined') {
            img.style.width = "100%";
          }
        });` + customTextSize,
        title: strings('title.dinitos'),
        isCmsBlock: true,
        hasCustomImgSize: false,
      });
    }
  };

  _onPressQuantityDecrease = item => {
    this.props.quantityDecrease(item);
  };

  _onPressQuantityIncrease = item => {
    this.props.quantityIncrease(item);
  };

  _onPressQuantityModifyConfigurable = item => {
    this.props.addToCart();
    this._apiGetRewardsInfo();
  };

  _onPressRemoveProducts = data => {
    this.props.removeProducts(data);
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {strings('cart.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item, index) => {
    const { isLoadingProduct } = this.props;
    const { blackFridayStore, imagesBaseHost, isLoading } = this.props;
    const { products } = this.props.imagesPaths;
    const { product_item } = this.props.imagesResolutions;
    const productId = getCartProductId(item);
    const productItemId = getCartProductItemId(item);
    const image = getCartProductImage(item);
    const name = getCartName(item);
    const price = getCartPrice(item);
    const customOptions = getCartCustomOptions(item);
    const customOptionsLabel = getCartCustomOptionsLabel(item);
    const measureUnit = getCartProductMeasureUnit(item);
    const qty = getCartQuantity(item);
    const qtyLabel = getCartQuantityLabel(item);
    const totalPriceProduct = getCartRowTotal(item);
    const showUnit = getCartShowUnit(item);
    const minOrderQty = getMinOrderQty(item);
    const dinitos = getCartProductDinitos(item);
    const hasDinitos = getCartProductHasDinitos(item);
    const promotion = getCartProductPromotion(item);

    return (
      <CartItem
        state={this.state}
        productId={productId}
        productItemId={productItemId}
        image={`${imagesBaseHost}${products}${product_item}/${image}`}
        title={name}
        price={price}
        quantity={qty}
        quantityLabel={qtyLabel}
        customOptions={customOptions}
        customOptionsLabel={customOptionsLabel}
        totalPriceProduct={totalPriceProduct}
        showUnit={showUnit}
        measureUnit={measureUnit}
        loading={item.loading}
        loadingCart={isLoading}
        loadingCustomOptions={isLoadingProduct}
        minOrderQty={minOrderQty}
        dinitos={dinitos}
        promotion={promotion}
        hasDinitos={hasDinitos}
        onPressCustomOptions={() => this._onPressCustomOptions(item)}
        onPressItem={() => this._onPressItem(item)}
        onPressDecrease={() => this._onPressQuantityDecrease(item)}
        onPressIncrease={() => this._onPressQuantityIncrease(item)}
        onPressModify={() => this._onPressQuantityModifyConfigurable(item)}
        onPressRemove={() => this._onPressRemoveProducts(item)}
        blackFridayStore={blackFridayStore}
      />
    );
  };
}

const mapStateToProps = ({
  AccessDataReducer,
  AppReducer,
  AddressesReducer,
  CartReducer,
  CategoriesReducer,
  CheckoutReducer,
  UserReducer,
  HomeReducer,
  UserExtraInfoReducer,
  ProductReducer,
}) => {
  const {
    imagesBaseHost,
    imagesPaths,
    imagesResolutions,
    deliveryDinitosEnable,
    deliveryDinitosLimit,
    iconsBaseHost,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
    sopladeraPostcode,
    blackFridayStore,
    dinitosCmsBlock,
    dinitosAccumulatedEnabled,
  } = AppReducer;
  const { emailOriginal } = AccessDataReducer;
  const { cart, isLoading, isLoadingCondtions } = CartReducer;
  const { dataOriginal } = CategoriesReducer;
  const { accessToken, storeCode, postalCode } = UserReducer;
  const { loadApiCart } = HomeReducer;
  const { rewards, totalDinitosUpdated } = CheckoutReducer;
  return {
    imagesBaseHost,
    imagesPaths,
    imagesResolutions,
    deliveryDinitosEnable,
    deliveryDinitosLimit,
    dinitosCmsBlock,
    iconsBaseHost,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
    sopladeraPostcode,
    blackFridayStore,
    cart,
    isLoading,
    dataOriginal,
    loadApiCart,
    isLoadingCheckout: CheckoutReducer.isLoading,
    accessToken,
    storeCode,
    postalCode,
    isLoadingAddresses: AddressesReducer.isLoading,
    isLoadingProduct: ProductReducer.isLoading,
    isLoadingCustomerExtraInfo: UserExtraInfoReducer.isLoading,
    isLoadingCondtions,
    dinitosAccumulatedEnabled,
    rewards,
    totalDinitosUpdated,
    emailOriginal,
  };
};

const mapStateToPropsAction = {
  addToCart,
  apiGetAddresses,
  apiGetProduct,
  apiGetCart,
  apiGetCartConditions,
  apiGetCartShipping,
  apiGetCustomerExtraInfo,
  clearDataCheckout,
  clearWalletCheckoutData,
  quantityDecrease,
  quantityIncrease,
  removeProducts,
  setProductInfo,
  setQuantityDefault,
  setCustomOptionValue,
  setCmsState,
  setHomeDataState,
  setProductDetailsState,
  setProductState,
  apiGetTotalDinitosInCheckout,
  apiGetDinitosReward,
};

export default connect(mapStateToProps, mapStateToPropsAction)(CartContainer);
