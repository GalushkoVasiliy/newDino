import React, {Component} from 'react';
import {FlatList, View} from 'react-native';
import { connect } from 'react-redux';

//Modules
import {
  getAtributes,
  getDinitos,
  getHasDinitos,
  getProductHasOptions,
  getProductMainImage,
  getProductName,
  getProductPrice,
  getProductPriceSpecial,
  getProductShowUnit,
  setProductInfo
} from 'modules/product/ProductActions';
import {strings} from '../../../resources/locales/i18n';
import {addToCartFromList} from '../../productsList/actions/ProductsListActions';
import {openAddToLists} from 'modules/myAccount/lists/ListsActions';

//Component
import {NoData} from 'components';
import Title from '../components/Title';
import ElementDoNotForget from '../components/ElementDoNotForget';

// Resources
import {getAsset} from 'resources/assets/assets';
import {Texts} from 'resources/styles';
import {getProductTags} from '../../filters/ManagerFilter';
import Routing from 'Routing';


class CheckoutDoNotForget extends Component {

  state = {
    assets: getAsset(),
  };

  render() {
    const { dataDoNotForget, isLoadingDoNotForget } = this.props;

    // Don't show if no data
    if (dataDoNotForget && dataDoNotForget.length === 0) {
      return null;
    }

    return (
      <View>
        <Title subtitle={strings('checkout.doNotForget')}/>
        <FlatList
          extradata={this.state}
          data={dataDoNotForget}
          refreshing={isLoadingDoNotForget}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item, index }) => this._renderItem(item, index) }
          ListEmptyComponent={!isLoadingDoNotForget && this._renderEmptyList}
        />
      </View>
    );
  };

  _onPressProductDetail = (item) => {
    this.props.setProductInfo(item);
    Routing.route(Routing.productDetail);
  };

  _onPressAddToCart = (item) => {
    this.props.addToCartFromList(item);
  };

  _renderItem = (item, index) => {
    const { imagesBaseHost, attributes } = this.props;
    const { products }       = this.props.imagesPaths;
    const { product_item }   = this.props.imagesResolutions;
    const mainImage          = getProductMainImage(item);
    const name               = getProductName(item);
    const price              = getProductPrice(item);
    const specialPrice       = getProductPriceSpecial(item);
    const showUnit           = getProductShowUnit(item);
    const hasOptions         = getProductHasOptions(item);
    const tags               = getProductTags(attributes, getAtributes(item), getHasDinitos(item), getDinitos(item));

    return (
      <ElementDoNotForget
        sassets={this.state.assets}
        image={`${imagesBaseHost}${products}${product_item}/${mainImage}`}
        title={name}
        oldPrice={price}
        newPrice={specialPrice}
        showUnit={showUnit}
        loading={item.loading}
        hasOptions={hasOptions}
        tags={tags}
        onPressAddToCart={() => this._onPressAddToCart(item)}
        onPressAddToLists={() => this._onPressAddToLists(item)}
        onPressDetails={() => this._onPressProductDetail(item)}
      />
    )
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {strings('productList.error.listClear')}
      </NoData>
    );
  };
}

const mapStateToProps = ({ AppReducer, CartReducer, UserReducer, CheckoutReducer }) => {
  const { attributes, imagesBaseHost, imagesPaths, imagesResolutions } = AppReducer;
  const { accessToken, storeCode, } = UserReducer;
  const { dataDoNotForget, isLoadingDoNotForget } = CheckoutReducer;

  return {
    attributes, imagesBaseHost, imagesPaths, imagesResolutions,
    accessToken, storeCode,
    dataDoNotForget, isLoadingDoNotForget
  }
};

const mapStateToPropsAction = {
  addToCartFromList,
  openAddToLists,
  setProductInfo,
};

export default connect(mapStateToProps, mapStateToPropsAction)(CheckoutDoNotForget);
