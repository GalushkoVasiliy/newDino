import React, { Component } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  getCartCustomOptions,
  getCartCustomOptionsLabel,
  getCartName,
  getCartPrice,
  getCartProductDinitos,
  getCartProductHasDinitos,
  getCartProductId,
  getCartProductImage,
  getCartProductItemId,
  getCartProductMeasureUnit,
  getCartQuantity,
  getCartQuantityLabel,
  getCartRowTotal,
  getCartShowUnit,
  getCartSpecialPrice,
} from 'modules/cart/CartActions';
import {
  ALL_ITEMS,
  addProductsToCart,
  apiDelWishList,
  apiGetWishLists,
  apiPostWishListItemsRemove,
  getArrayItemIdFromWishList,
  getArrayPickerLists,
  getItemsFromWishListId,
  getItemsToRemoveProduct,
  openAddToLists,
  quantityDecrease,
  quantityIncrease,
  quantityModifyConfigurable,
  setListState,
} from 'modules/myAccount/lists/ListsActions';
import { setProductInfo } from 'modules/product/ProductActions';

// Components
import { CheckBoxItem } from 'components';
import TextInputLayoutPickerItem from '../../../../components/TextInputLayoutPickerItem';
import ListProductItem from '../components/ListProductItem';

// Managers
import DialogManager from 'utils/managers/DialogManager';
import { ListType, LoadingType } from '../managers/ListsTypes';

// Resources
import { Fragment } from 'react';
import { getAsset } from '@assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { DinoButton } from '../../../../components';

class ListDetailContainer extends Component {
  state = {
    assets: getAsset(),
    loading: '',
    selectedItems: [],
    index: 0,
    isOpen: false,
    updateQuantity: false,
    listOriginal: [],
  };

  render() {
    return (
      <View style={styles.container}>
        {/*this.renderTitle()*/}
        {this.renderContent()}
      </View>
    );
  }

  renderContent() {
    return (
      <Fragment>
        {this.renderPicker()}
        {this.renderListOptions()}
        <ScrollView>{this.renderFlatList()}</ScrollView>
        {this.renderFooter()}
      </Fragment>
    );
  }

  renderListOptions() {
    return (
      <CheckBoxItem
        containerStyle={{
          paddingHorizontal: Style.PADDING,
          paddingBottom: Style.PADDING * 0.5,
        }}
        textStyle={[Texts.textNormal, Texts.textColorPrimary]}
        text={strings('lists.selectAllProducts')}
        checkedIcon={'square'}
        uncheckedIcon={'square-o'}
        value={this.state.selectedItems.includes(ALL_ITEMS)}
        onPress={() => this._onPressCheckBox(ALL_ITEMS)}
      />
    );
  }

  renderFlatList() {
    const { dataList, dataListHD, isLoadingList, listSelected, listType } =
      this.props;

    if (listSelected === '-1') {
      return null;
    }

    const data = listType === ListType.LISTS_HD ? dataListHD : dataList;
    const items = getItemsFromWishListId(data, listSelected);
    const loadingList =
      this.state.loading === LoadingType.LIST && isLoadingList;

    return (
      <View style={styles.containerContent}>
        <FlatList
          contentContainerStyle={styles.containerFlatList}
          extraData={this.state}
          data={items}
          refreshing={loadingList}
          onRefresh={this._onFlatListRefresh}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => this._renderItem(item, index)}
        />
      </View>
    );
  }

  renderFooter() {
    const { isLoadingList, listType, listSelected } = this.props;
    const loadingAdd = this.state.loading === LoadingType.ADD && isLoadingList;
    const loadingRemove =
      this.state.loading === LoadingType.REMOVE && isLoadingList;
    const selectedItems = this.state.selectedItems;

    if (listSelected === '-1') {
      return null;
    }

    return (
      <View style={styles.containerFooter}>
        <DinoButton
          buttonText={!loadingAdd ? strings('button.add') : ''}
          loading={loadingAdd}
          disabled={!selectedItems || selectedItems.length === 0}
          onPress={() => (!loadingAdd ? this._onPressAddToCart() : null)}
        />
        {listType === ListType.LISTS_HD ? (
          <DinoButton
            buttonText={strings('button.copyToMyList')}
            type="outlined"
            loading={loadingRemove}
            onPress={() =>
              !loadingRemove ? this._onPressCopyList() : () => {}
            }
          />
        ) : (
          <DinoButton
            buttonText={strings('button.removeList')}
            buttonStyle={Buttons.buttonWhiteRedBorder}
            buttonTextColor={Color.red}
            loading={loadingRemove}
            onPress={() =>
              !loadingRemove ? this._onPressRemoveList() : () => {}
            }
          />
        )}
      </View>
    );
  }

  renderPicker() {
    const { dataList, dataListHD, listSelected, listType } = this.props;
    const { listOriginal } = this.state;
    const data = listType === ListType.LISTS_HD ? dataListHD : dataList;
    let list = getArrayPickerLists(data);

    if (list.length === listOriginal.length) {
      list = listOriginal;
    } else {
      this.setState({ listOriginal: list });
    }

    return (
      <View style={styles.containerPicker}>
        <TextInputLayoutPickerItem
          data={list}
          idSelect={listSelected}
          field={'listSelected'}
          onChange={this._handleValueChange}
        />
      </View>
    );
  }

  renderTitle() {
    return (
      <Text style={[Texts.title, Texts.textColorPrimary, styles.title]}>
        {strings('title.myLists')}
      </Text>
    );
  }

  /** PRIVATE METHODS **/
  _apiDelWishList = wishListId => {
    this.props.apiDelWishList(this.props, wishListId);
  };

  _apiGetWishLists = () => {
    this.props.apiGetWishLists(this.props);
  };

  _apiPostWishListItemRemove = items => {
    this.props.apiPostWishListItemsRemove(this.props, items);
  };

  _handleValueChange = (prop, value) => {
    this.setState({ selectedItems: [] }); // Reset selectedItems
    this.props.setListState({ prop, value });
  };

  _onFlatListRefresh = () => {
    this._apiGetWishLists();
  };

  _onPressAddToCart = () => {
    this.setState({ loading: LoadingType.ADD });
    this.props.addProductsToCart(this.props, this.state.selectedItems);
  };

  _onPressCopyList = () => {
    this.props.openAddToLists(ListType.LISTS_HD);
  };

  _onPressCustomOptions = item => {
    const productId = getCartProductId(item);
    this.props.setProductInfo(item);

    // Open/Close over the same product => Update flag
    if (this.state.index === productId) {
      this.setState({
        isOpen: !this.state.isOpen,
      });
      return;
    }

    // Open another product => Set new index and update flag
    this.setState({
      index: productId,
      isOpen: this.state.index === productId ? !this.state.isOpen : true,
    });
  };

  _onPressCheckBox = async id => {
    let ids = [id];

    // Value exists in the array => Remove
    if (this.state.selectedItems.includes(id)) {
      // Uncheck all items
      if (id === ALL_ITEMS) {
        await this.setState({ selectedItems: [] });
        return;
      }

      // Uncheck itemId passed by parameter and the ALL_ITEMS
      await this.setState({
        selectedItems: this.state.selectedItems.filter(
          item => item !== id && item !== ALL_ITEMS,
        ),
      });
      return;
    }

    // Add value to the array
    const { dataList, dataListHD, listSelected, listType } = this.props;
    const data = listType === ListType.LISTS_HD ? dataListHD : dataList;
    const allItemsId = getArrayItemIdFromWishList(data, listSelected);

    // Check all items
    if (id === ALL_ITEMS) {
      ids = [...ids, ...allItemsId];
    }

    // Check itemId passed by parameter
    await this.setState({
      selectedItems: [...this.state.selectedItems, ...ids],
    });

    // Check ALL_ITEMS value if all the products are checked
    if (this.state.selectedItems.length === allItemsId.length) {
      await this.setState({
        selectedItems: [...this.state.selectedItems, ALL_ITEMS],
      });
    }
  };

  _onPressRemoveItem = item => {
    const items = getItemsToRemoveProduct(item);
    this.setState({ loading: LoadingType.LIST });
    this._apiPostWishListItemRemove(items);
  };

  _onPressQuantityDecrease = item => {
    this.props.quantityDecrease(item);
    this.setState({ updateQuantity: !this.state.updateQuantity });
  };

  _onPressQuantityIncrease = item => {
    this.props.quantityIncrease(item);
    this.setState({ updateQuantity: !this.state.updateQuantity });
  };

  _onPressQuantityModifyConfigurable = item => {
    this.props.quantityModifyConfigurable();
    this.setState({ updateQuantity: !this.state.updateQuantity });
  };

  _onPressRemoveList = () => {
    const { listSelected } = this.props;
    this.setState({ loading: LoadingType.REMOVE });
    DialogManager.singleAlertTwoButtons(
      strings('title.removeList'),
      strings('lists.messageRemoveList'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => {
        this._apiDelWishList(listSelected);
      },
    );
  };

  _renderItem = item => {
    const { imagesBaseHost, listType } = this.props;
    const { products } = this.props.imagesPaths;
    const productId = getCartProductId(item);
    const itemId = getCartProductItemId(item);
    const image = getCartProductImage(item);
    const name = getCartName(item);
    const price = getCartPrice(item);
    const customOptions = getCartCustomOptions(item);
    const customOptionsLabel = getCartCustomOptionsLabel(item);
    const qty = getCartQuantity(item);
    const qtyLabel = getCartQuantityLabel(item);
    const rowTotal = getCartRowTotal(item);
    const measureUnit = getCartProductMeasureUnit(item);
    const showUnit = getCartShowUnit(item);
    const dinitos = getCartProductDinitos(item);
    const hasDinitos = getCartProductHasDinitos(item);
    const specialPrice = getCartSpecialPrice(item);

    return (
      <ListProductItem
        state={this.state}
        productId={productId}
        itemId={itemId}
        image={`${imagesBaseHost}${products}${image}`}
        title={name}
        price={price}
        specialPrice={specialPrice}
        quantity={qty}
        quantityLabel={qtyLabel}
        rowTotal={rowTotal}
        measureUnit={measureUnit}
        showUnit={showUnit}
        dinitos={dinitos}
        hasDinitos={hasDinitos}
        customOptions={customOptions}
        customOptionsLabel={customOptionsLabel}
        // TODO CHANGE QTY ITEM LIST
        hideButtonRemove={listType === ListType.LISTS_HD}
        onPressCustomOptions={() => this._onPressCustomOptions(item)}
        onPressCheckBox={() => this._onPressCheckBox(itemId)}
        onPressRemove={() => this._onPressRemoveItem(item)}
        //news
        onPressDecrease={() => this._onPressQuantityDecrease(item)}
        onPressIncrease={() => this._onPressQuantityIncrease(item)}
        onPressModify={() => this._onPressQuantityModifyConfigurable(item)}
      />
    );
  };
}

const size = Style.NAV_BAR_HEIGHT;
const iconSize = size / 3.5;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    //paddingTop: Style.PADDING,
  },
  containerContent: {
    flex: 1,
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING,
  },
  containerFlatList: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerFooter: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Color.grayCart,
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    padding: Style.PADDING,
    marginTop: Style.PADDING,
  },
  containerPicker: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  title: {
    paddingTop: Style.PADDING,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
});

const mapStateToProps = ({ AppReducer, ListsReducer, UserReducer }) => {
  const { imagesBaseHost, imagesPaths } = AppReducer;
  const { dataList, dataListHD, isLoadingList, listSelected } = ListsReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    imagesBaseHost,
    imagesPaths,
    dataList,
    dataListHD,
    isLoadingList,
    listSelected,
    accessToken,
    storeCode,
  };
};

const mapStateToPropsAction = {
  addProductsToCart,
  apiDelWishList,
  apiGetWishLists,
  apiPostWishListItemsRemove,
  openAddToLists,
  setListState,
  setProductInfo,
  quantityDecrease,
  quantityIncrease,
  quantityModifyConfigurable,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ListDetailContainer);
