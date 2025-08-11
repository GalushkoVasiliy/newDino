import React, {Component} from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {getProductMainImage, getProductName, getProductPrice, setProductInfo} from 'modules/product/ProductActions';

// Components
import {AsyncImage, NoData} from 'components';

// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class ScanRecentContainer extends Component {

  state = {
    assets: getAsset(),
  };

  render() {
    return (
      <View style={styles.container}>
        {this.renderList()}
      </View>
    )
  }

  renderList(){
    const { scanRecentData } = this.props;
    return (
      <FlatList
        extraData={this.state}
        data={scanRecentData}
        keyExtractor={ (item, index) => index.toString() }
        renderItem={ ({ item }) => this._renderItem(item) }
        ListEmptyComponent={this._renderEmptyList}
      />
    )
  }

  /** PRIVATE METHODS **/
  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('scan.emptyList')}
      </NoData>
    );
  };

  _renderItem(item) {
    const { imagesBaseHost } = this.props;
    const { assets }         = this.state;
    const { products }       = this.props.imagesPaths;
    const { product_list }   = this.props.imagesResolutions;
    const mainImage          = getProductMainImage(item);
    const title              = getProductName(item);
    const price              = getProductPrice(item);
    const image              = `${imagesBaseHost}${products}${product_list}/${mainImage}`;

    return(
      <TouchableOpacity
        style={styles.containerItem}
        onPress={() => this._onPressProductDetail(item)}
      >
        {/* Product image */}
        <View style={styles.containerProductImage}>
          <AsyncImage
            source={{ uri: image }}
            resizeMode={'contain'}
            placeholderColor={Color.white}
            placeholderImage={localAssets.imgPlaceholder}
            style={styles.imageProduct}
          />
        </View>

        <View style={styles.containerProductData}>
          <View style={styles.containerProductInfo}>
            {/* Product name and price */}
              <View style={styles.containerProductName}>
                <Text style={[Texts.productTitle]} numberOfLines={3}>
                  {title}
                </Text>
              </View>
          </View>

          <View style={styles.containerProductPriceAndControl}>
            <View style={styles.containerProductPrice}>
              <Text style={[Texts.productTitle, styles.textPrice, {color: Color.primary}]} numberOfLines={1}>
                {price}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.containerImageArrow}>
          <Image
            style={styles.imageArrow}
            source={assets['arrow-right']}
            resizeMode={'center'}
          />
        </View>
      </TouchableOpacity>
    )
  }

  _onPressProductDetail = (item) => {
    this.props.setProductInfo(item);
    Routing.route(Routing.productDetail);
  };
}

const height        = 120;
const size          = Style.NAV_BAR_HEIGHT;
const iconArrowSize = size / 3;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white
  },
  containerProductData: {
    flex: 0.5,
    flexDirection: 'column',
  },
  containerItem: {
    flex: 1,
    flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: height,
    borderColor: Color.lightGrey,
    borderBottomWidth: 1,
    padding: Style.PADDING,
  },
  containerImageArrow: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerProduct: {
    flex: 1,
    flexDirection: 'row',
  },
  containerProductName: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems:'flex-start',
    paddingLeft: Style.PADDING_LESS2,
    paddingRight: Style.PADDING_LESS4,
  },
  containerProductNameAndPrice: {
    flexDirection: 'row'
  },
  containerProductImage: {
    flex: 0.3,
    justifyContent: 'center',
  },
  containerProductInfo: {
    flex: 0.65,
  },
  containerProductPriceAndControl: {
    flex: 0.35,
    flexDirection: 'row'
  },
  containerProductPrice: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems:'flex-start',
    padding: Style.PADDING_LESS2,
  },
  imageArrow: {
    width: iconArrowSize,
    height: iconArrowSize,
    tintColor: Color.primary,
  },
  imageProduct: {
    width: '100%',
    height: '100%',
  },
  textPrice: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.price,
    fontWeight: '800'
  },
});

const mapStateToProps = ({ AppReducer, ScanReducer }) => {
  const { scanRecentData } = ScanReducer;
  const { imagesBaseHost, imagesPaths,  imagesResolutions} = AppReducer;
  return {
    imagesBaseHost, imagesPaths,  imagesResolutions,
    scanRecentData
  };
};

const mapStateToPropsActions = {
  setProductInfo
};


export default connect( mapStateToProps, mapStateToPropsActions)(ScanRecentContainer);