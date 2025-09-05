import React, {Component} from 'react';
import {FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';

// Actions
import {
  addToCartFromRecipe,
  getCartCustomOptions,
  getCartCustomOptionsLabel,
  getCartName,
  getCartPrice,
  getCartProductDinitos,
  getCartProductHasDinitos,
  getCartProductId,
  getCartProductImage,
  getCartProductMeasureUnit,
  getCartProductPromotion,
  getCartQuantity,
  getCartQuantityLabel,
  getCartRowTotal,
  getCartShowUnit,
  getMinOrderQty
} from 'modules/cart/CartActions';
import {openAddToLists} from 'modules/myAccount/lists/ListsActions';
import {setProductInfo} from 'modules/product/ProductActions';
import {
  apiGetRecipesDetails,
  clearDataRecipesDetail,
  getRecipePreparation,
  getRecipeProducts,
  getRecipesContent,
  getRecipesDifficulty,
  getRecipesImage,
  getRecipesPublishedAt,
  getRecipesServes,
  getRecipesTime,
  getRecipesTitle,
  quantityDecrease,
  quantityIncrease,
  quantityModifyConfigurable
} from 'modules/recipes/RecipesActions';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

// Components
import {AsyncImage, Breadcrumb, Loading, Step} from 'components';
import CartItem from '../../cart/components/CartItem';

// Managers
import {ListType} from '../../myAccount/lists/managers/ListsTypes';

// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Forms, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class RecipesDetailsContainer extends Component {

  state = {
    assets: getAsset(),
    isLoading: false,
    index: 0,
    isOpen: false
  };

  componentDidMount () {
    this._clearDataRecipesDetail();
    this._apiGetRecipesDetails();
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderBreadCrumb()}
        {this.renderContent()}
      </View>
    );
  }

  /** Old **/
  // render() {
  //   const { dataRecipesDetails } = this.props;
  //   const title = getRecipesTitle(dataRecipesDetails);
  //   const html  = getRecipesContentHtml(dataRecipesDetails);
  //
  //   return (
  //     <View style={ styles.containers } pointerEvents={this.state.isLoading ? 'none' : 'auto'}>
  //       <Breadcrumb
  //         step={Step.LAST}
  //         newsDetailName={title}
  //         onPressHome={() => this._onPressBreadCrumb(Routing.home)}
  //         onPressTitleMiddle={() => this._onPressBreadCrumb(Routing.recipes)}
  //         titleMiddle={strings('title.recipes')}
  //       />
  //       {/*<Text style={[ Texts.title, Texts.alignLeft, styles.textTitle]}>*/}
  //         {/*{title}*/}
  //       {/*</Text>*/}
  //       <WebView
  //         key={this.state.key}
  //         ref={webViewRef =>  webView = webViewRef}
  //         style={styles.webView}
  //         source={{html: html, baseUrl: ''}}
  //         scalesPageToFit={ Platform.OS !== 'ios' }
  //         automaticallyAdjustContentInsets={true}
  //         onLoadEnd={ () => this.setState({ isLoading: false }) }   // WebView ends loading
  //         onLoadStart={ () => this.setState({ isLoading: true }) }  // WebView starts loading
  //       />
  //       {
  //         this.state.isLoading ?
  //           <Loading visible={ this.state.isLoading } transparent={ true }/>
  //           :
  //           <View/>
  //       }
  //     </View>
  //   )
  // }
  /** End Old **/

  renderBreadCrumb() {
    const { dataRecipesDetails } = this.props;
    const title = getRecipesTitle(dataRecipesDetails);

    return (
      <Breadcrumb
        step={Step.LAST}
        newsDetailName={title}
        onPressHome={() => this._onPressBreadCrumb(Routing.home)}
        onPressTitleMiddle={() => this._onPressBreadCrumb(Routing.recipes)}
        titleMiddle={strings('title.recipes')}
      />
    );
  }

  renderContent() {
    const { isLoadingRecipes } = this.props;

    // Loading
    if (isLoadingRecipes) {
      return <Loading transparent={true} visible={isLoadingRecipes}/>
    }

    return (
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.containerContent}>
        {this.renderHeader()}
        {this.renderImage()}
        {this.renderDescription()}
        {this.renderInformation()}
        {this.renderProducts()}
        {this.renderPreparation()}
      </ScrollView>
    )
  }

  renderDescription() {
    const { dataRecipesDetails } = this.props;
    const content = getRecipesContent(dataRecipesDetails);

    return (
      <View>
        {this.renderTitle(strings('label.description'))}
        <Text style={ [Texts.textNormal, Texts.textColorGray] }>
          {content}
        </Text>
      </View>
    )
  }

  renderHeader() {
    const { dataRecipesDetails } = this.props;
    const title       = getRecipesTitle(dataRecipesDetails);
    const publishedAt = getRecipesPublishedAt(dataRecipesDetails);

    return (
      <View>
        {this.renderTitle(title)}
        <Text style={ [Texts.textSmall, Texts.alignLeft, styles.textDate] }>
          {publishedAt}
        </Text>
      </View>
    )
  }

  renderImage() {
    const { dataRecipesDetails, imagesBaseHost, imagesPaths } = this.props;
    const { blog_path } = imagesPaths;
    const image = getRecipesImage(dataRecipesDetails);
    const uri   = `${imagesBaseHost}${blog_path}${image}`;

    return (
      <AsyncImage
        style={styles.image}
        source={{ uri: uri }}
        resizeMode={'cover'}
        placeholderColor={Color.white}
        placeholderImage={localAssets.imgPlaceholder}
      />
    )
  }

  renderPreparation() {
    const { dataRecipesDetails } = this.props;
    const preparation = getRecipePreparation(dataRecipesDetails);

    return (
      <View>
        {this.renderTitle(strings('label.preparation'))}
        <Text style={ [Texts.textNormal, Texts.textColorGray] }>
          {preparation}
        </Text>
      </View>
    )
  }

  renderInformation() {
    const { dataRecipesDetails } = this.props;
    const time       = getRecipesTime(dataRecipesDetails);
    const difficulty = getRecipesDifficulty(dataRecipesDetails);
    const serves     = getRecipesServes(dataRecipesDetails);
    return (
      time || serves || difficulty
        ? <View>
            {this.renderTitle(strings('recipes.information'))}
            {
              time
                ? <View style={styles.containerInformation}>
                    {/* <Image
                      style={styles.icon}
                      source={this.state.assets.hourglass} 
                      resizeMode={'contain'}
                    /> */}
                    <SimpleLineIcons name={'hourglass'} color={Color.primary} size={25} />
                    <Text style={[Texts.textNormal, Texts.textColorGray]}>
                      {strings('recipes.min', {min: time})}
                    </Text>
                  </View>
                : <View />
            }

            {
              serves
                ? <View style={styles.containerInformation}>
                    <SimpleLineIcons name={'people'} color={Color.primary} size={25} />
                    <Text style={[Texts.textNormal, Texts.textColorGray]}>
                      {strings('recipes.people', {people: serves})}
                    </Text>
                  </View>
                : <View />
            }

            {
              difficulty
                ? <View style={styles.containerInformation}>
                    <SimpleLineIcons name={'fire'} color={Color.primary} size={25} />
                    <Text style={[Texts.textNormal, Texts.textColorGray]}>
                      {strings('recipes.difficulty', {quantity: difficulty})}
                    </Text>
                  </View>
                : <View />
            }
          </View>
        : <View/>
    )
  }

  renderProducts() {
    const { dataRecipesDetails, isLoading } = this.props;
    const products = getRecipeProducts(dataRecipesDetails);

    return (
      <View>
        {this.renderTitle(strings('label.products'))}
        <FlatList
          onScroll={false}
          contentContainerStyle={styles.containerFlatList}
          extraData={this.state}
          data={products}
          removeClippedSubviews
          keyExtractor={ (item, index) => index.toString() }
          renderItem={({ item, index }) => this._renderItem(item, index)}
        />
        <Button
          title={!isLoading ? strings('button.add') : ''}
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={Buttons.buttonPrimary}
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          color={Color.white}
          loading={isLoading}
          onPress={() => !isLoading ? this._onPressAddToCart(products) : null}
        />
        <TouchableOpacity
          style={ [Forms.width12, Buttons.buttonTransparent, styles.buttonAddToList] }
          onPress={this._onPressAddToList}
        >
          <Image
            style={styles.iconAddToList}
            source={this.state.assets['options-vertical']}
            resizeMode={'contain'}
          />
          <Text style={ [Texts.textNormal, Texts.textColorGray] }>
            {strings('button.addToList')}
          </Text>
        </TouchableOpacity>
      </View>
    )
  }

  renderTitle(title) {
    return (
      <Text style={ [Texts.title, Texts.alignLeft, styles.textTitle] }>
        {title}
      </Text>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetRecipesDetails = () => {
    this.props.apiGetRecipesDetails(this.props);
  };

  _clearDataRecipesDetail = () => {
    this.props.clearDataRecipesDetail();
  };

  _onPressAddToCart = (products) => {
    this.props.addToCartFromRecipe(products);
  };

  _onPressAddToList = () => {
    this.props.openAddToLists(ListType.LISTS_RECIPES);
  };

  _onPressBreadCrumb = (tag) => {
    switch (tag) {
      case Routing.home:
        return Routing.route(Routing.home, {type: 'replace'});

      case Routing.recipes:
        return Routing.pop();
    }
  };

  _renderItem = (item) => {
    /*
    const { imagesBaseHost } = this.props;
    const { products }       = this.props.imagesPaths;
    const { product_list }   = this.props.imagesResolutions;
    const productId          = getProductId(item);
    const image              = getProductMainImage(item);
    const name               = getProductName(item);
    const price              = getProductPrice(item);
    let   qty                = getProductCartQty(item);
    const specialPrice       = getProductPriceSpecial(item);
    const showUnit           = getProductShowUnit(item);
    const dinitos            = getDinitos(item);
    const hasDinitos         = getHasDinitos(item);
    const measureUnit        = getCartProductMeasureUnit(item);
    const customOptions      = ProductManager.getCustomOptions(item);
    const customOptionsLabel = ProductManager.getCustomOptionsLabel(customOptions);
    let   qtyLabel           = ProductManager.getCartQty(item);
    const textPrice          = ProductManager.getTextPriceLabel(showUnit, qty);
    const minOrderQty        = getMinOrderQty(item);
    const totalPriceProduct  = getCartRowTotal(item);
    const promotion          = getCartProductPromotion(item);

    let showUnitProduct = false;
    if (textPrice !== ''){
      qty = textPrice;
      showUnitProduct = true
   }

    if ((!customOptions || customOptions.length === 0) && measureUnit !== MeasureUnit.KG) {
      qtyLabel = '';
    }

    const kgs = CartManager.getQtyKgs(qtyLabel);
    const grs = CartManager.getQtyGrs(qtyLabel);
    qtyLabel = (kgs && kgs > 0)
      ? `${strings('cart.kgs', {count: kgs})} ${strings('cart.grs', {grs: grs})}`
      : `${strings('cart.grs', {grs: grs})}`;
    */

   /* return(
        <ListProductItem
          image={`${imagesBaseHost}${products}${product_list}/${image}`}
          title={name}
          price={price}
          specialPrice={specialPrice}
          quantity={qty}
          showUnit={showUnit}
          dinitos={dinitos}
          hasDinitos={hasDinitos}
          hideButtonRemove={true}
          measureUnit={measureUnit}
          customOptions={customOptions}
          customOptionsLabel={customOptionsLabel}
          qtyLabel={qtyLabel}
          onPressCheckBox={() => {}}
          onPressRemove={() => {}}
          showUnitProduct = {showUnitProduct}
        />
      );*/

    const { imagesBaseHost } = this.props;
    const { products }       = this.props.imagesPaths;
    const { product_list }   = this.props.imagesResolutions;
    const productId          = getCartProductId(item);
    const image              = getCartProductImage(item);
    const name               = getCartName(item);
    const price              = getCartPrice(item);
    const customOptions      = getCartCustomOptions(item);
    const customOptionsLabel = getCartCustomOptionsLabel(item);
    const measureUnit        = getCartProductMeasureUnit(item);
    const qty                = getCartQuantity(item);
    const qtyLabel           = getCartQuantityLabel(item);
    const totalPriceProduct  = getCartRowTotal(item);
    const showUnit           = getCartShowUnit(item);
    const minOrderQty        = getMinOrderQty(item);
    const dinitos            = getCartProductDinitos(item);
    const hasDinitos         = getCartProductHasDinitos(item);
    const promotion          = getCartProductPromotion(item);

    return (
      <CartItem
        state={this.state}
        productId={productId}
        image={`${imagesBaseHost}${products}${product_list}/${image}`}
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
        minOrderQty={minOrderQty}
        dinitos={dinitos}
        promotion={promotion}
        hasDinitos={hasDinitos}
        onPressCustomOptions={() => this._onPressCustomOptions(item)}
        onPressItem={() => this._onPressItem(item)}
        onPressDecrease={() => this._onPressQuantityDecrease(item)}
        onPressIncrease={() => this._onPressQuantityIncrease(item)}
        onPressModify={() => this._onPressQuantityModifyConfigurable(item)}
        onPressRemove={null}
        isRecipe={true}
      />
    )
  };

  _onPressItem = (data) => {
    this.setState({ isOpen: false });
    this.props.setProductInfo(data);
    Routing.route(Routing.productDetail)
  };

  _onPressQuantityDecrease = (item) => {
    this.props.quantityDecrease(item);
  };

  _onPressQuantityIncrease = (item) => {
    this.props.quantityIncrease(item);
  };

  _onPressQuantityModifyConfigurable = (item) => {
    this.props.quantityModifyConfigurable(item);
  };

  _onPressCustomOptions = (item) => {
    const productId = getCartProductId(item);
    this.props.setProductInfo(item);

    // Open/Close over the same product => Update flag
    if (this.state.index === productId) {
      this.setState({
        isOpen: !this.state.isOpen
      });
      return;
    }

    // Open another product => Set new index and update flag
    this.setState({
      index: productId,
      isOpen: this.state.index === productId ? !this.state.isOpen : true
    })
  };
}

const iconSize  = Style.ICON_SIZE;
const imageSize = 200;
const styles = StyleSheet.create({
  buttonAddToList: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  containerContent: {
    paddingLeft: Style.PADDING_LESS8,
    paddingRight: Style.PADDING_LESS8,
    paddingBottom: Style.PADDING,
  },
  containerFlatList: {
    paddingTop: Style.PADDING_LESS8,
    paddingBottom: Style.PADDING_LESS8,
  },
  containerInformation:{
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Style.PADDING_LESS3,
    paddingBottom: Style.PADDING_LESS3,
    gap: 10,
  },
  icon: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.primary,
    marginRight: Style.PADDING_LESS2
  },
  iconAddToList: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.second,
    marginRight: Style.PADDING_LESS4
  },
  image: {
    width: '100%',
    height: imageSize,
    borderRadius: 8,
    overflow: 'hidden'
  },
  textDate: {
    color: Color.second,
    paddingBottom: Style.PADDING_LESS8,
  },
  textTitle: {
    color: Color.primary,
    paddingTop: Style.PADDING_LESS8,
  },
  webView: {
    flex: 1,
  }
});

const mapStateToProps = ({ AppReducer, CartReducer, RecipesReducer, UserReducer }) => {
  const { imagesBaseHost, imagesPaths, imagesResolutions } = AppReducer;
  const { isLoading } = CartReducer;
  const { dataRecipesDetails, idSelectRecipes, isLoadingRecipes, aaa } = RecipesReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    imagesBaseHost, imagesPaths, imagesResolutions,
    isLoading,
    dataRecipesDetails, idSelectRecipes, isLoadingRecipes, aaa,
    accessToken, storeCode,
  };
};

const mapStateToPropsAction = {
  addToCartFromRecipe,
  apiGetRecipesDetails,
  clearDataRecipesDetail,
  openAddToLists,
  setProductInfo,
  quantityIncrease,
  quantityDecrease,
  quantityModifyConfigurable,
};

export default connect(mapStateToProps, mapStateToPropsAction)(RecipesDetailsContainer);

