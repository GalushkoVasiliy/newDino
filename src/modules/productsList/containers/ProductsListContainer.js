import React, { Component } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Platform,
  SafeAreaView,
  Linking,
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';


// Actions
import {
  apiGetSearch,
  deleteDataSearchHistory,
  setDataSearchHistory,
} from '../actions/SearchActions';
import {
  clearDataProduct,
  getAtributes,
  getDinitos,
  getHasDinitos,
  getOldPriceIfExistsSpecialPrice,
  getProductHasOptions,
  getProductMainImage,
  getProductMeasureUnit,
  getProductName,
  getProductPrice,
  getProductPriceSpecial,
  getProductShowUnit,
  getPromotion,
  getSku,
  setProductInfo,
} from 'modules/product/ProductActions';
import {
  addToCartFromList,
  apiGetCategoriesId,
  deleteDataState,
  updateProductList,
} from '../actions/ProductsListActions';
import {
  deleteDataFilter,
  deleteDataFilterAndBrand,
  getBrandFilterBanner,
  getFiltersCategoriesBanner,
  getFiltersFilterBanner,
  getFiltersProductListOrBrand,
  uncheckAllFilter,
} from '../../filters/FiltersAction';
import { setIdSelectCategories } from '../../categories/CategoriesActions';
import { openAddToLists } from 'modules/myAccount/lists/ListsActions';
import {
  getCartItems,
  getCartQuantity,
  getMinOrderQty,
  quantityDecrease,
  quantityIncrease,
  removeProducts,
  quantityUpdate,
} from 'modules/cart/CartActions';

// Components
import ElementProductList from '../components/ElementProductList';
import ElementButtonFilter from '../components/ElementButtonFilter';

// Containers
import SearchProductListContainer from '../../search/containers/SearchProductListContainer';

// Managers
import {
  getFilterIsActive,
  getProductInCart,
  getProductTags,
} from '../../filters/ManagerFilter';
import { ListType } from '../../myAccount/lists/managers/ListsTypes';
import DialogManager from '../../../utils/managers/DialogManager';

// Resources
import { getAsset } from '@assets/assets';
import { strings } from '../../../resources/locales/i18n';
import { Buttons, Style, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import Routing from '../../../Routing';
import Types from '../../filters/Types';

import Analytics from '../../../services/analytics/Analytics';
import TagsAnalytics from '../../../services/analytics/TagsAnalytics';
import ProductBanner from '../components/ProductBanner';
import BannerManager from '../../categories/BannerManager';
import { Loading } from '../../../components';
import { BannerType } from '../../home/HomeManager';

const rangeNumberLoadingProducts = 20;

class ProductsListContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      assets: getAsset(),
      showFilter: false,
      showSearch: false,
      search: '',
      searchInput: '',
      scrollToIndex: true,
      products: [],
      rangeNumber: rangeNumberLoadingProducts,
      numberOfGetProducts: 1,
      loading: false,
    };
    this.onEndReachedCalledDuringMomentum = true;
  }

  async componentDidMount() {
    const {
      previousScene,
      bannerIncludeFilters,
      bannerCategoriesFilters,
      idCategorySelect,
      storeCode,
    } = this.props;
    await this.props.deleteDataState();
    await this.props.deleteDataFilterAndBrand();

    console.log('=== ProductsListContainer DEBUG ===');
    console.log('1-Props:', this.props);
    console.log('1idCategory:', this.props.idCategory);
    console.log('1previousScene:', this.props.previousScene);
    console.log('1idCategorySelect:', this.props.idCategorySelect);
    console.log('storeCode:', this.props.storeCode);
    console.log('bannerIncludeFilters:', this.props.bannerIncludeFilters);
    console.log('bannerCategoriesFilters:', this.props.bannerCategoriesFilters);

    console.log('1-route?.params?.previousScene:', this.props.route?.params?.previousScene, '===Routing.search=', Routing.search);
      
    if (this.props.route?.params?.previousScene !== Routing.search) {
      console.log('huy 2')
      await this._apiGetCategoriesId();
      await this._getFiltersProductList();
      await this._getFiltersBrand();

      await Analytics.logEventViewCategories(idCategorySelect, storeCode);
      if (
        route?.params?.previousScene === 'Home' &&
        bannerIncludeFilters &&
        bannerCategoriesFilters 
      ) {
        await this._getFiltersFilterBanner();
        await this._getBrandFilterBanner();
      }
      await this._applyFilter();
    } else {
      this.props.deleteDataState();
      this.props.deleteDataFilter();
      this.props.setIdSelectCategories('');
    }
  }

  async componentDidUpdate(prevProps) {
    if (prevProps.route?.params?.previousScene !== this.props.route?.params?.previousScene) {
      if (this.props.route?.params?.previousScene === Routing.search) {
        await this.props.deleteDataFilter();
        await this.props.setIdSelectCategories('');
        await this.props.deleteDataState();
      }
    }

    if (
      prevProps.idCategorySelect !== this.props.idCategorySelect &&
      this.props.route?.params?.previousScene !== Routing.search &&
      this.props.loading === 'false'
    ) {
      this.setState({ search: '', searchInput: '' });
      await this.props.deleteDataFilterAndBrand();
      await this._apiGetCategoriesId();
      await this._getFiltersProductList();
      await this._getFiltersBrand();
      await this._applyFilter();
      await Analytics.logEventViewCategories(
        this.props.idCategorySelect,
        this.props.storeCode,
      );
    }

    if (
      this.props.isLoading !== prevProps.isLoading &&
      this.props.isLoading === false
    ) {
      this._getMoreProduct();
    }

    if (
      this.props.data.length !== prevProps.data.length ||
      this.props.reloadList !== prevProps.reloadList
    ) {
      await this.setState({
        products: [],
        rangeNumber: rangeNumberLoadingProducts,
        numberOfGetProducts: 1,
        loading: false,
      });
      this._getMoreProduct();
    }

    if (
      (this.props.data.length !== prevProps.data.length &&
        this.props.data.length !== 0) ||
      (this.props.dataOrder !== prevProps.dataOrder &&
        this.props.data.length !== 0)
    ) {
      this._scrollToIndex();
    }
  }
  
  render() {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          {this.renderSearch()}
          {this.renderContent()}
          {this.renderProductList()}
        </View>
      </SafeAreaView>
    );
  }

  renderContent() {
    const { search } = this.state;
    if (this.props.route?.params?.previousScene === Routing.search && !search) {
      return this.renderSearchHistory();
    }
    return this.renderElementFilter();
  }

  renderSearch() {
    const { searchInput } = this.state;
    const { route } = this.props;

    if (route?.params?.previousScene !== Routing.search) {
      return null;
    }

    return (
      <SearchProductListContainer
        search={searchInput}
        placeholder={strings('title.searchOfProduct')}
        changeSearch={value => this.setState({ searchInput: value })}
        clearSearch={() => this.setState({ searchInput: '' })}
        onPress={() => this._onPressSearch(searchInput)}
      />
    );
  }

  renderSearchHistory() {
    const { dataSearchHistory } = this.props;
    return (
      <FlatList
        extraData={this.props}
        data={dataSearchHistory}
        keyExtractor={item => getSku(item)}
        ListHeaderComponent={
          dataSearchHistory.length !== 0
            ? this._renderHeaderSearchHistory()
            : null
        }
        renderItem={({ item }) => this._renderItemSearchHistory(item)}
        ListEmptyComponent={this._emptyListSearchHistory}
      />
    );
  }

  renderProductList() {
    const { data, isLoading, iconsBaseHost, banner } = this.props;

    const { search, products, loading } = this.state;
    const styleFlatList =
      data.length > 0
        ? { flex: 1, minHeight: 100 }
        : { flex: 1, minHeight: 100 };

    if (this.props.route?.params?.previousScene === Routing.search && !search) {
      return <View />;
    }

    const bannerImage = BannerManager.getImageUrl(banner);
    const bannerType = BannerManager.bannerType(banner);
    const bannerValue = BannerManager.bannerValue(banner);

    return (
      <FlatList
        ListHeaderComponent={
          <ProductBanner
            type={bannerType}
            image={bannerImage ? `${iconsBaseHost}${bannerImage}` : ''}
            onPres={() => {
              this._onPressBanner(banner);
            }}
            value={bannerValue}
          />
        }
        ListFooterComponent={
          <View style={{ marginBottom: Platform.OS === 'ios' ? 320 : 0 }}>
            {data.length !== products.length && isLoading === false ? (
              <View
                style={{
                  height: 100,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Loading color={'gray'} visible={true} transparent={true} />
              </View>
            ) : (
              <View />
            )}
          </View>
        }
        ref={ref => {
          this.flatListRef = ref;
        }}
        numColumns={2}
        refreshing={isLoading}
        keyExtractor={(item, index) => index.toString()}
        onRefresh={() => this._onFlatListRefresh()}
        renderItem={({ item, index }) => this._renderItem(item, index)}
        ListEmptyComponent={!isLoading && this._emptyList}
        extraData={products}
        data={products || data}
        removeClippedSubviews={false}
        onEndReached={({ distanceFromEnd }) => {
          if (!this.onEndReachedCalledDuringMomentum || distanceFromEnd === 0) {
            this._getMoreProduct();
            this.onEndReachedCalledDuringMomentum = true;
          }
        }}
        onEndReachedThreshold={1}
        onMomentumScrollBegin={() => {
          this.onEndReachedCalledDuringMomentum = false;
        }}
      />
    );
  }

  renderElementFilter() {
    const {
      dataBrand,
      dataCategories,
      dataFilter,
      dataParent,
      data,
      isLoading,
      title,
      searchRecommended,
      sopladeraPostcode,
      postalCode,
      blackFridayStore,
    } = this.props;

    const { search } = this.state;
    const categoriesIsActive = getFilterIsActive(dataCategories);
    const FilterIsActive = getFilterIsActive(dataFilter);
    const BrandIsActive = getFilterIsActive(dataBrand);

    if (this.props.route?.params?.previousScene === Routing.search && !search) {
      return <View />;
    }

    return (
      <ElementButtonFilter
        image={this.state.assets['arrow-down']}
        search={isLoading === false ? this.state.search : ''}
        searchLength={data.length}
        searchRecommended={searchRecommended}
        title={title}
        showDeleteFilter={categoriesIsActive || FilterIsActive || BrandIsActive}
        categoriesIsActive={categoriesIsActive}
        FilterIsActive={FilterIsActive}
        BrandIsActive={BrandIsActive}
        ButtonCategoriesEnable={this._showBottom(dataCategories)}
        ButtonFilterEnable={this._showBottom(dataParent)}
        ButtonBrandEnable={this._showBottom(dataBrand)}
        onPressDeleteFilter={() => this._deleteAllFilter()}
        onPress={value =>
          Routing.route(Routing.productsFilters, {
            type: 'push',
            option: value,
          })
        }
        isSopladeraPostalCode={sopladeraPostcode === postalCode}
        blackFridayStore={blackFridayStore}
      />
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCategoriesId = async () => {
    const { idCategory } = this.props.route?.params;
    console.log('huy 3')
    await this.props.apiGetCategoriesId(this.props, idCategory);
  };

  _apiGetSearch = async () => {
    const { search } = this.state;

    if (search.trim().length <= 1) {
      return;
    }

    await this.props.apiGetSearch(this.props, search, false);
    this._getFiltersProductList();
    this._getFiltersBrand();
  };

  _apiGetSearchMoreResult = async () => {
    const { lastSearch } = this.props;
    this.setState({ scrollToIndex: false });
    await this.props.apiGetSearch(this.props, lastSearch, true);
    this._getFiltersProductList();
    this._getFiltersBrand();
  };

  _applyFilter = () => {
    const {
      attributes,
      dataBrand,
      dataCategories,
      dataFilter,
      dataParent,
      dataOrder,
      hasCustomFilters,
    } = this.props;
    this.props.updateProductList(
      dataParent,
      attributes,
      dataBrand,
      dataCategories,
      dataFilter,
      dataOrder,
      hasCustomFilters,
    );
  };

  _clearDataProduct = () => {
    this.props.clearDataProduct();
  };

  _deleteAllFilter() {
    const { dataParent } = this.props;
    this.props.uncheckAllFilter(dataParent);
  }

  _emptyList = () => {
    const { data, dataParent } = this.props;
    return (
      <View style={styles.containerListClear}>
        <Text style={[Texts.textNormal, styles.textError]}>
          {data.length === dataParent.length
            ? strings('productList.error.listClear')
            : strings('productList.error.filterEmpty')}
        </Text>
      </View>
    );
  };

  _emptyListSearchHistory = () => {
    return (
      <View style={styles.containerListClear}>
        <Text style={[Texts.textNormal, styles.textError]}>
          {strings('search.emptySearchHistory')}
        </Text>
      </View>
    );
  };

  _getFiltersBrand = () => {
    const { data, attributes } = this.props;
    this.props.getFiltersProductListOrBrand(
      Types.SET_DATA_BRAND_FILTER,
      data,
      attributes,
    );
  };

  _getFiltersFilterBanner = () => {
    const { dataFilter, bannerCategoriesFilters } = this.props;
    this.props.getFiltersFilterBanner(dataFilter, bannerCategoriesFilters);
  };

  _getBrandFilterBanner = () => {
    const { dataBrand, bannerCategoriesFilters } = this.props;
    this.props.getBrandFilterBanner(dataBrand, bannerCategoriesFilters);
  };

  _getFiltersProductList = () => {
    const { data, attributes } = this.props;
    this.props.getFiltersProductListOrBrand(
      Types.SET_DATA_FILTER_FILTER,
      data,
      attributes,
    );
  };

  _getMoreProduct() {
    const { data } = this.props;
    const { numberOfGetProducts, products, rangeNumber, loading } = this.state;

    if (data.length === 0 || products.length === data.length || loading) {
      return;
    }

    this.setState({
      loading: true,
    });

    let arrayShopTmp = [];
    let maxOrderShop = rangeNumber * numberOfGetProducts;

    data.map((item, index) => {
      if (index < maxOrderShop) {
        arrayShopTmp.push(item);
      }
    });

    this.setState({
      products: arrayShopTmp,
      numberOfGetProducts: numberOfGetProducts + 1,
      loading: false,
    });
  }

  _onFlatListRefresh = async () => {
    const { route } = this.props;

    if (route?.params?.previousScene === Routing.search) {
      await this._apiGetSearch();
    } else {
      await this._apiGetCategoriesId();
    }
    this._applyFilter();
  };

  _onPressBanner = item => {
    const bannerType = BannerManager.bannerType(item);
    const bannerTitle = BannerManager.bannerTitle(item);
    const bannerValue = BannerManager.bannerValue(item);
    const bannerCategories = BannerManager.bannerCategories(item);
    const bannerIncludeFilters = BannerManager.bannerIncludeFilters(item);
    const bannerCategoriesFilters = BannerManager.bannerCategoriesFilters(item);

    switch (bannerType) {
      case BannerType.BANNER:
        Linking.openURL(bannerValue);
        break;
      case BannerType.BANNER_CATEGORY:
        this.props.getFiltersCategoriesBanner(
          bannerCategories,
          bannerIncludeFilters,
          bannerCategoriesFilters,
        );
        Routing.pop(); //TODO FIX TMP
        Routing.route(Routing.productsLists, {
          idCategory: bannerValue,
          title: bannerTitle,
          previousScene: 'Home',
          bannerIncludeFilters: bannerIncludeFilters,
          bannerCategoriesFilters: bannerCategoriesFilters,
          banner: item,
        });
        break;
      case BannerType.BANNER_PRODUCT:
        this._clearDataProduct();
        Routing.route(Routing.productDetail, { product_id: bannerValue });
        break;
    }
  };

  _onPressProductDetail = async item => {
    await this._clearDataProduct();
    this.props.setProductInfo(item);
    this._onSendAnalytics(item);

    Routing.route(Routing.productDetail);
  };

  _onSendAnalytics = async item => {
    const { storeCode } = this.props;
    const name = await getProductName(item);
    const sku = await getSku(item);
    const promotion = getPromotion(item);
    const oldPrice = getProductPrice(item);
    const newPrice = getProductPriceSpecial(item);
    const hasDiscount = getOldPriceIfExistsSpecialPrice(oldPrice, newPrice);

    await Analytics.logEventViewItem(sku, name, storeCode);

    if (promotion || hasDiscount) {
      await Analytics.logEventViewItemOffer(sku, name, storeCode);
    }
  };

  _onPressAddToCart = async item => {
    await Analytics.logEvent(TagsAnalytics.AnalyticsEventAddToCart);
    this.props.addToCartFromList(item);
  };

  _onPressAddToLists = item => {
    this.props.openAddToLists(ListType.LISTS_USER, item);
  };

  _onPressDeleteSearch = () => {
    DialogManager.singleAlertTwoButtons(
      '',
      strings('search.deleteHistoryMessage'),
      strings('button.cancel'),
      strings('button.accept'),
      null,
      () => this.props.deleteDataSearchHistory(),
    );
  };

  _onPressItemSearchHistory = async item => {
    const { storeCode } = this.props;
    await Analytics.logEventViewSearch(item, storeCode);
    await this.setState({ searchInput: item, search: item });
    await this.props.setDataSearchHistory(item);
    await this._apiGetSearch();
  };

  _onPressQuantityDecrease = item => {
    this.props.quantityDecrease(item);
  };

  _onPressQuantityIncrease = item => {
    this.props.quantityIncrease(item);
  };

  _onPressQuantityUpdate = (item, qty) => {
    console.log('this', qty);
    if (qty === '') {
      return;
    }
    if (qty === '0') {
      return this._onPressRemoveProducts(item);
    }
    this.props.quantityUpdate(item, qty !== '' ? qty : 0);
  };

  _onPressRemoveProducts = data => {
    console.log('remove');
    this.props.removeProducts(data);
  };

  _onPressSearch = async searchInput => {
    if (searchInput.trim().length <= 1) {
      DialogManager.singleAlert(strings('search.errorMensaje'));
      return;
    }
    const { storeCode } = this.props;

    await Analytics.logEventViewSearch(searchInput, storeCode);
    await this.setState({ search: searchInput });
    await this.props.setDataSearchHistory(searchInput);
    await this._apiGetSearch();
  };

  _renderItem = (item, index) => {
    const {
      data,
      imagesBaseHost,
      attributes,
      cart,
      cartLoading,
      blackFridayStore,
    } = this.props;
    const { products } = this.props.imagesPaths;
    const { product_list } = this.props.imagesResolutions;
    const mainImage = getProductMainImage(item);
    const name = getProductName(item);
    const price = getProductPrice(item);
    const specialPrice = getProductPriceSpecial(item);
    const showUnit = getProductShowUnit(item);
    const measureUnit = getProductMeasureUnit(item);
    const hasOptions = getProductHasOptions(item);
    const promotion = getPromotion(item);
    const tags = getProductTags(
      attributes,
      getAtributes(item),
      getHasDinitos(item),
      getDinitos(item),
    );
    const cartItems = getCartItems(cart);
    const minOrderQty = getMinOrderQty(item);
    const productCart = getProductInCart(item, cartItems);
    const productCartQty = getCartQuantity(productCart);

    return (
      <ElementProductList
        assets={this.state.assets}
        image={`${imagesBaseHost}${products}${product_list}/${mainImage}`}
        title={name}
        oldPrice={price}
        newPrice={specialPrice}
        showUnit={showUnit}
        loading={data && data[index] && data[index].loading}
        loadingCartItem={productCart.loading || cartLoading}
        hasOptions={hasOptions}
        promotion={promotion}
        tags={tags}
        measureUnit={measureUnit}
        quantity={productCartQty}
        minOrderQty={minOrderQty}
        blackFridayStore={blackFridayStore}
        onPressAddToCart={() => this._onPressAddToCart(item)}
        onPressAddToLists={() => this._onPressAddToLists(item)}
        onPressDetails={() => this._onPressProductDetail(item)}
        onPressDecrease={() => this._onPressQuantityDecrease(productCart)}
        onPressIncrease={() => this._onPressQuantityIncrease(productCart)}
        onPressQuantityUpdate={qty =>
          this._onPressQuantityUpdate(productCart, qty)
        }
        onPressRemove={() => this._onPressRemoveProducts(productCart)}
      />
    );
  };

  _renderHeaderSearchHistory = () => {
    return (
      <View style={styles.containerHeaderSearchHistory}>
        <View style={{ flex: 1, justifyContent: 'flex-start' }}>
          <Text
            style={[
              Texts.productPrice,
              Texts.textColorPrimary,
              { fontWeight: '300' },
            ]}>
            {strings('search.recentSearch')}
          </Text>
        </View>

        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <Text
            style={[
              Texts.productPrice,
              Texts.textColorRed,
              Texts.alignRight,
              { fontWeight: '300' },
            ]}
            onPress={() => this._onPressDeleteSearch()}>
            {strings('search.deleteHistory')}
          </Text>
        </View>
      </View>
    );
  };

  _renderItemSearchHistory = item => {
    return (
      <View style={styles.containerSearchHistory}>
        <Text
          style={[Texts.productPrice, { fontWeight: '500' }]}
          onPress={() => {
            this._onPressItemSearchHistory(item);
          }}>
          {item}
        </Text>
      </View>
    );
  };

  _renderButtonSeeAllResult = () => {
    const { isLoading, data, showSeeMore, route } = this.props;

    if (route?.params?.previousScene !== Routing.search || !showSeeMore || data.length === 0) {
      return null;
    }

    return (
      <Button
        title={!isLoading ? strings('button.seeAllResults') : ''}
        buttonStyle={[Buttons.buttonWhitePrimaryBorder]}
        titleStyle={[Buttons.buttonText, Texts.textColorPrimary]}
        color={Color.primary}
        loadingStyle={{
          textAlign: 'center',
          width: '100%',
        }}
        loading={isLoading}
        onPress={!isLoading ? () => this._apiGetSearchMoreResult() : null}
      />
    );
  };

  _showBottom = array => {
    return array.length <= 1;
  };

  _scrollToIndex = () => {
    const { scrollToIndex } = this.state;
    if (!scrollToIndex) {
      return this.setState({ scrollToIndex: true });
    }
    this.flatListRef.scrollToIndex({ animated: false, index: 0 });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  containerFlatList: {
    minHeight: 50,
  },
  containerListClear: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Style.PADDING,
  },
  containerSearchHistory: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    paddingTop: Style.PADDING_LESS5,
    paddingBottom: Style.PADDING_LESS5,
  },
  containerHeaderSearchHistory: {
    flexDirection: 'row',
    padding: Style.PADDING,
    paddingBottom: Style.PADDING_LESS5,
  },
  textError: {
    textAlign: 'center',
  },
});

const mapStateToProps = ({
  AppReducer,
  CategoriesReducer,
  FiltersReducer,
  ProductsListReducer,
  UserReducer,
  CartReducer,
}) => {
  const {
    attributes,
    imagesBaseHost,
    imagesPaths,
    imagesResolutions,
    iconsBaseHost,
    sopladeraPostcode,
    blackFridayStore,
    catalogConfig: { is_active },
  } = AppReducer;
  const { dataBrand, dataCategories, dataFilter, dataOrder } = FiltersReducer;
  const {
    data,
    dataParent,
    dataSearchHistory,
    searchRecommended,
    lastSearch,
    showSeeMore,
    isLoading,
    reloadList,
  } = ProductsListReducer;
  const { idCategorySelect } = CategoriesReducer;
  const { storeCode, postalCode } = UserReducer;
  const { cart } = CartReducer;
  return {
    attributes,
    imagesBaseHost,
    imagesResolutions,
    imagesPaths,
    iconsBaseHost,
    sopladeraPostcode,
    blackFridayStore,
    dataBrand,
    dataCategories,
    dataFilter,
    dataOrder,
    data,
    dataParent,
    dataSearchHistory,
    searchRecommended,
    lastSearch,
    showSeeMore,
    isLoading,
    reloadList,
    idCategorySelect,
    storeCode,
    postalCode,
    cart,
    cartLoading: CartReducer.isLoading,
    hasCustomFilters: is_active,
  };
};

const mapStateToPropsAction = {
  addToCartFromList,
  apiGetSearch,
  apiGetCategoriesId,
  clearDataProduct,
  deleteDataState,
  deleteDataFilter,
  deleteDataFilterAndBrand,
  deleteDataSearchHistory,
  getBrandFilterBanner,
  getFiltersCategoriesBanner,
  getFiltersProductListOrBrand,
  getFiltersFilterBanner,
  openAddToLists,
  setDataSearchHistory,
  setIdSelectCategories,
  setProductInfo,
  updateProductList,
  uncheckAllFilter,
  quantityDecrease,
  quantityIncrease,
  quantityUpdate,
  removeProducts,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ProductsListContainer);
