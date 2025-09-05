import React, { Component } from 'react';
import {Animated, FlatList, Keyboard, StyleSheet, View, TextInput, Image, TouchableOpacity} from 'react-native';
import {connect} from 'react-redux';
import {SearchBar, Button, Text} from 'react-native-elements';

// Actions
import {apiGetSearch, clearDataSearch} from 'modules/search/SearchActions';
import {
  getProductMainImage,
  getProductName,
  getProductPrice,
  getProductPriceSpecial,
  getProductShowUnit,
  getPromotion,
  setProductInfo,
} from 'modules/product/ProductActions';

// Components
import {NoData} from 'components';
import {addToCartFromList} from '../../productsList/actions/ProductsListActions';
import ElementSearchList from '../../productsList/components/ElementProductList';
import TextLink from '../components/TextLink';

// Resources
import { strings } from 'resources/locales/i18n';
import {Buttons, Style, Texts } from 'resources/styles/index';
import {Search} from 'resources/styles/Forms';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';
import QRIcon from 'resources/assets/icons/svg/qr';


class SearchContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      opacity: new Animated.Value(0),
      search: '',
      showSearchRecommended: false,
    };
  }

  componentDidMount() {
    this.keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide', this._keyboardWillHide);

    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow', this._keyboardWillShow);
    this.props.clearDataSearch();
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
    this.props.clearDataSearch();
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderSearchBar()}
        {this.renderSearchRecommended()}
        {this.renderResult()}
      </View>
    );
  }

  renderButtom() {
    return (
      <View>
        <Button
          title={`${strings('search.bottom')} ${this.state.search}`}
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={ [Buttons.buttonWhiteBlackBorder, styles.button] }
          textStyle={ [Buttons.buttonText, Texts.textColorBlack] }
          onPress={ () => Routing.route(Routing.productsLists, { type: 'replace' }) }
        />
      </View>
    );
  }

  renderResult() {
    const { dataProducts, imagesBaseHost, imagesPaths, isLoading } = this.props;

    console.log('this.props =====================>', this.props);
    
    // Debug logging
    console.log('=== renderResult DEBUG ===');
    console.log('dataProducts:', dataProducts);
    console.log('dataProducts length:', dataProducts ? dataProducts.length : 'undefined');
    console.log('imagesBaseHost:', imagesBaseHost);
    console.log('imagesPaths:', imagesPaths);
    console.log('isLoading:', isLoading);
    
    //const mainImage = ProductManager.getMainImage(item);

    return(
      <FlatList
        refreshing={isLoading}
        onRefresh={() => this._apiGetSearch()}
        onEndReachedThreshold
        data={dataProducts}
        numColumns={2}
        removeClippedSubviews
        keyExtractor={item => item.product_id}
        renderItem={({ item }) => this._renderItem(item)}
        ListEmptyComponent={!isLoading && this._emptyList}
      />
    );
  }

  renderSearchBar() {
    return (
      <View>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: 60,
          borderBottomWidth: 1,
          borderColor: Color.grayInputBorder,
          paddingHorizontal: 15
        }}>
          <View>
          <SimpleLineIcons name={'magnifier'} color={Color.second} size={25} />
          </View>
          <View style={{flex: 1}}>
            <TextInput
              value={this.state.search}
              onChangeText={(textInput) => this.setState({ search: textInput })}
              onSubmitEditing = {() => this._apiGetSearch()}
              placeholder={strings('title.search')}
              textInputRef='search'
              style={{
                flex: 1,
                padding: 10
              }}
              returnKeyType='search'
            />
          </View>
          <TouchableOpacity onPress={() => this.setState({ search: '' })}>
            <SimpleLineIcons name={'close'} color={Color.second} size={25} />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              borderLeftWidth: 1,
              paddingLeft: 15,
              height: 25,
              overflow: 'hidden',
              marginLeft: 20
            }}
            onPress={() => Routing.route('Scan', { isProduct: true })}>
            <View style={{backgroundColor: Color.primary, height: 30, width: 30}} />
            <Image
              style={{
                width: 30,
                height: 32,
                position: 'absolute',
                top: -4,
                left: 15,
                right: 0,
                bottom: 0,
                zIndex: 1
              }}
              source={require('../../../resources/assets/icons/ic_barcode.png')}
              resizeMode={'cover'} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  renderSearchRecommended() {
    if (this.state.showKeyboard) {
      return (
        <Animated.View style={[styles.containerTextLink, { height: this.state.opacity }]}>
        {this.state.showSearchRecommended &&
          <View>
          <TextLink
            text={'hello'}
            onPress={() => this._setStateSearch('hello')}
          />
          <TextLink
            text={'hello1'}
            onPress={() => this._setStateSearch('hello1')}
          />
          <TextLink
            text={'hello2'}
            onPress={() => this._setStateSearch('hello2')}
          />
          <TextLink
            text={'hello3'}
            onPress={() => this._setStateSearch('hello3')}
          />
          <TextLink
            text={'hello4'}
            onPress={() => this._setStateSearch('hello4')}
          />
          </View>
        }
        </Animated.View>
      );
    }
  }

  /** PRIVATE METHODS **/
  _apiGetSearch = () => {
    const { search } = this.state;
    
    // Debug logging
    console.log('=== _apiGetSearch DEBUG ===-==========');
    console.log('search term:', search);
    console.log('props:', this.props);
    
    this.props.apiGetSearch(this.props, search);
  };

  _emptyList = () => {
    const { searchPerformed } = this.props;
    
    // Debug logging
    console.log('=== _emptyList DEBUG ===');
    console.log('searchPerformed:', searchPerformed);
    console.log('strings search.emptyList:', strings('search.emptyList'));
    
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {searchPerformed && strings('search.emptyList')}
      </NoData>
    );
  };

  _keyboardWillHide = () => {
    Animated.timing(this.state.opacity, {
      duration: 300,
      toValue: 0,
    }).start(() => this.setState({ showKeyboard: false }));
    this.setState({ showSearchRecommended: false });
  };

  _keyboardWillShow = () => {
    this.setState({ showKeyboard: true, showSearchRecommended: true });
    Animated.timing(this.state.opacity, {
      duration: 200,
      toValue: 200,
    }).start();
  };

  _renderItem = (item) => {
    const { imagesBaseHost } = this.props;
    const { products }       = this.props.imagesPaths;
    const { product_list }   = this.props.imagesResolutions;
    const mainImage          = getProductMainImage(item);
    const name               = getProductName(item);
    const price              = getProductPrice(item);
    const specialPrice       = getProductPriceSpecial(item);
    const showUnit           = getProductShowUnit(item);
    const promotion          = getPromotion(item);

    return(
      <ElementSearchList
        image={`${imagesBaseHost}${products}${product_list}/${mainImage}`}
        title={name}
        oldPrice={price}
        newPrice={specialPrice}
        showUnit={showUnit}
        loading={item.loading}
        onPressAddToCart={() => this._onPressAddToCart(item)}
        onPressDetails={() => this._onPressProductDetail(item)}
        promotion={promotion}
      />
    )
  };

  _onPressAddToCart = (item) => {
    this.props.addToCartFromList(item);
  };

  _onPressProductDetail = (item) => {
    this.props.setProductInfo(item);
    Routing.route(Routing.productDetail);
  };

  _setStateSearch = (text) => {
    this.setState({
      search: text,
      opacity: new Animated.Value(0),
    });
  };

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  button: {
    borderLeftWidth: 0,
    borderRightWidth: 0,
    marginTop: 0,
  },

  containerListClear: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerResultOfTheSearchLink: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerTextLink: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    borderBottomWidth: 1,
    borderBottomColor: Color.black
  },
  textError: {
    textAlign: 'center'
  }
});

const mapStateToProps = ({ AppReducer, SearchReducer, UserReducer }) => {
  const { imagesBaseHost, imagesPaths, imagesResolutions } = AppReducer;
  const { dataCategories, dataProducts, dataSuggestions, isLoading, searchPerformed } = SearchReducer;
  const { storeCode } = UserReducer;
  
  console.log('=== SearchContainer mapStateToProps ===');
  console.log('SearchReducer:', SearchReducer);
  console.log('dataProducts:', dataProducts);
  console.log('dataProducts.length:', dataProducts ? dataProducts.length : 'undefined');
  
  return {
    imagesBaseHost, imagesPaths, imagesResolutions,
    dataCategories, dataProducts, dataSuggestions, isLoading, searchPerformed,
    storeCode
  };
};

const mapStateToPropsAction = {
  apiGetSearch,
  clearDataSearch,
  addToCartFromList,
  setProductInfo
};

export default connect(mapStateToProps, mapStateToPropsAction)(SearchContainer);