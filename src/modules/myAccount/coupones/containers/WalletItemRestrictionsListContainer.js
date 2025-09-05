import React, { Component } from 'react';
import { Button } from '@rneui/themed';
import { FlatList, StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { apiPostRemoveProducts, setWalletState } from "../WalletActions";
import { apiGetCart } from "../../../cart/CartActions.js";

// Components
import { AsyncImage, Loading } from 'components';

// Containers

// Resources
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { localAssets } from '@assets/assets';
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';
import CartManager from '../../../cart/managers/CartManager.js'
import WalletManager from '../managers/WalletManager'



class WalletItemRestrictionsListContainer extends Component {

  state = {
    cart: ''
  }

  componentDidMount() {
    this.setState({ cart: this.props.cart }) //* Set cart state to prevent the list from being re-rendered after removing the products
  }

  componentWillUnmount() {
    this._clearWalletItemRestrictionsList();
  }

  render() {

    return (
      <ScrollView style={styles.container}>
        {this.renderTexts()}
        {this.renderItemList()}
        {this.renderButtons()}
      </ScrollView>
    );
  }

  renderButtons() {
    const { isLoadingPostRemoveProducts } = this.props;

    return (
      <View style={styles.containerButtons}>
        <Button
          title={!isLoadingPostRemoveProducts ? strings('wallet.removeProducts') : ''}
          containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerApplyButton]}
          buttonStyle={Buttons.buttonPrimary}
          textStyle={[Buttons.buttonText, Texts.textColorWhite]}
          color={Color.white}
          loading={isLoadingPostRemoveProducts}
          titleStyle={{
            textAlign: 'center',
            width: '100%',
          }}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
          onPress={!isLoadingPostRemoveProducts ? () => this._apiPostRemoveProducts() : null}
        />
        <TouchableOpacity style={[styles.cancelButton]} onPress={() => this._goBack()}>
          <Text style={[Texts.textNormal, Texts.textColorGray]}> {strings('wallet.cancel')}</Text>
        </TouchableOpacity>
      </View>

    )
  }

  _renderItem = (item, index) => {
    const { imagesBaseHost } = this.props
    const { products } = this.props.imagesPaths;
    const { product_item } = this.props.imagesResolutions;
    const imageId = CartManager.getMainImage(item);

    const name = WalletManager.getCartName(item);
    const qty = WalletManager.getCartQty(item);
    const totalPriceProduct = WalletManager.getCartTotalPriceProduct(item);

    const image = `${imagesBaseHost}${products}${product_item}/${imageId}`

    return (
      <View style={styles.containerProductList}>
        <View style={styles.containerContent}>
          {/* Product image and info */}
          <View style={styles.containerProduct}>
            {/* Product image */}
            <View style={styles.containerProductImage}>
              <AsyncImage
                source={{ uri: image }}
                resizeMode={'cover'}
                placeholderColor={Color.white}
                placeholderImage={localAssets.imgPlaceholder}
                style={styles.imageProduct}
              />
            </View>
            {/* Product info */}
            <View style={styles.containerProductData}>
              <View style={styles.containerProductInfo}>
                {/* Product name and price */}
                <View style={styles.containerProductNameAndPrice}>
                  <View style={styles.containerProductName}>
                    <Text style={[Texts.productTitle]} numberOfLines={3}>
                      {name}
                    </Text>
                  </View>
                  <View style={styles.containerProductTotalPrice}>
                    <Text style={[Texts.productPrice, Texts.textColorSecond]} numberOfLines={1}>
                      {totalPriceProduct}
                    </Text>
                    <Text style={[Texts.textSmall, Texts.textColorSecond]} numberOfLines={1}>
                      {qty}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    )
  }

  renderItemList() {
    const { restrictedProductsData } = this.props;
    const { cart } = this.state;
    const restrictedProductsInfo = WalletManager.getRestrictedProductsInfo(cart, restrictedProductsData)
    return (

      <View style={styles.containerFlatList}>
        <FlatList
          extraData={this.state}
          data={restrictedProductsInfo}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => this._renderItem(item, index)}
        />
      </View>
    );
  }

  renderLoading() {

    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  renderTexts() {

    return (
      <>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{strings('title.cardRestrictions')}</Text>
        <Text>
          <Text style={[Texts.textNormal, Texts.textColorGray]}>{strings('wallet.restrictions.first')}</Text>
          <Text style={[Texts.textNormal, Texts.textColorBlack]}> {strings('wallet.restrictions.second')}</Text>
          <Text style={[Texts.textNormal, Texts.textColorGray]}> {strings('wallet.restrictions.third')}</Text>
        </Text>
      </>
    )
  }

  /** PRIVATE METHODS **/
  _clearWalletItemRestrictionsList() {
    this._handleValueChange('restrictedProductsData', []);
  }

  _goBack() {
    Routing.pop();
  }

  _handleValueChange = (prop, value) => {
    this.props.setWalletState({ prop, value });
  };

  _apiPostRemoveProducts() {
    this.props.apiPostRemoveProducts(() => this.props.apiGetCart(this.props))
  }

}

/** STYLES **/

const height = 120;
const styles = StyleSheet.create({
  cancelButton: {
    marginTop: 25,
    padding: Style.PADDING
  },
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING
  },
  containerApplyButton: {
    marginBottom: Style.PADDING_LESS5,
  },
  containerButtons: {
    flex: 1,
    alignItems: 'center',
  },
  containerContent: {
    height: height,
    marginTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerFlatList: {
    flex: 1,
    backgroundColor: Color.white,
    marginVertical: Style.PADDING5,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerProduct: {
    flex: 1,
    flexDirection: 'row'
  },
  containerProductData: {
    flex: 0.7,
    flexDirection: 'column',
  },
  containerProductInfo: {
    flex: 0.65,
  },
  containerProductImage: {
    flex: 0.3,
    justifyContent: 'center',
  },
  containerProductList: {
    flex: 1,
    borderColor: Color.lightGrey,
    borderBottomWidth: 1,
    marginHorizontal: Style.PADDING,
  },
  containerProductName: {
    flex: 0.6,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingLeft: Style.PADDING_LESS2,
    paddingRight: Style.PADDING_LESS4,
  },
  containerProductNameAndPrice: {
    flexDirection: 'row'
  },
  containerProductPrice: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: Style.PADDING_LESS2,
  },
  containerProductTotalPrice: {
    flex: 0.4,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  containerRemoveButton: {
  },
  imageProduct: {
    width: '100%',
    height: '100%',
  },
  textTitle: {
    color: Color.second,
    marginBottom: Style.PADDING
  },
});


const mapStateToProps = ({ AppReducer, CartReducer, UserReducer, WalletReducer }) => {
  const { restrictedProductsData, isLoadingPostRemoveProducts } = WalletReducer;
  const { accessToken, storeCode, postalCode } = UserReducer;
  const { cart } = CartReducer;
  const { imagesBaseHost, imagesPaths, imagesResolutions } = AppReducer;

  return {
    accessToken, storeCode, postalCode,
    restrictedProductsData, isLoadingPostRemoveProducts,
    cart,
    imagesBaseHost, imagesPaths, imagesResolutions,
  };
};

const mapStateToPropsAction = {
  apiGetCart,
  apiPostRemoveProducts,
  setWalletState
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletItemRestrictionsListContainer);
