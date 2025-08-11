import React, { Component } from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  getDinitos,
  getHasDinitos,
  getProductPrice,
  getProductPriceSpecial,
  getProductPum,
  getProductShowUnit,
  getShowUnitOldPrice,
  getOldPriceIfExistsSpecialPrice,
  getAtributes,
  getProductText,
} from 'modules/product/ProductActions';

// Resources
import {strings} from 'resources/locales/i18n';
import {Forms, ColorTags, Style, Texts} from 'resources/styles';
import {getProductTags} from '../../filters/ManagerFilter';
import {getCartProductMoreInfo} from '../../cart/CartActions';
import Color from 'resources/values/Color';

class ProductInfoContainer extends Component {

  render() {
    return this.renderView();
  }

  renderView() {
    const { blackFridayStore, data, attributes } = this.props;
    const pum              = getProductPum(data);
    const productText      = getProductText(data);
    const oldPrice         = getProductPrice(data);
    const specialPrice     = getProductPriceSpecial(data);
    const showUnit         = getProductShowUnit(data);
    const showOldPrice     = getOldPriceIfExistsSpecialPrice(oldPrice, specialPrice);
    const showUnitOldPrice = getShowUnitOldPrice(oldPrice, specialPrice, showUnit);
    const tags             = getProductTags(attributes, getAtributes(data), getHasDinitos(data), getDinitos(data));
    const moreInfo         = getCartProductMoreInfo(data);

    return (
      <View style={[styles.container]}>
        <View style={ Forms.width12} >
          {/* PUM */}
          {this.renderPum(pum)}
          {this.renderText(productText)}
          {this.renderMoreInfo(moreInfo)}
          {/* Tags */}
          {this.renderTags(tags)}
          {/* NewPrice and OldPrice */}
          <View style={styles.containerProductPrice}>
            <Text style={ [Texts.productPrice, blackFridayStore ? Texts.textColorBlack : Texts.textColorPrimary, styles.textPrice] }>
              {specialPrice ? specialPrice : oldPrice}{showUnit}
            </Text>
            <Text style={ [Texts.productOldPrice, styles.textPriceOld] }>
              {showOldPrice}{showUnitOldPrice}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  renderDinitos() {
    const { data }   = this.props;
    const dinitos    = getDinitos(data);
    const hasDinitos = getHasDinitos(data);

    if (!hasDinitos || !dinitos || dinitos.length === 0) {
      return null;
    }

    return (
      <View style={styles.containerDinitos}>
        <View style={[styles.containerOffer, styles.containerDinitosBackground]}>
          <Text style={[Texts.productPrice, Texts.textColorWhite]} numberOfLines={1}>
            {dinitos} {strings('title.dinitos')}
          </Text>
        </View>
      </View>
    )
  };

  renderTags = (tags) => {

    if (tags.length === 0){
      return null
    }
    return (
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {
          tags.map((item) => {
            return(
              <View style={[styles.containerOffer, {backgroundColor: 'green'}, ColorTags[item.replace(/\s/g, '').toLowerCase()]]}>
                <Text style={[Texts.navBarDrawer, Texts.textColorWhite]} numberOfLines={1}>
                  {item}
                </Text>
              </View>
            )
          })
        }
      </View>
    )
  };

  renderText(productText) {
    return (
      <FlatList
        extraData={this.state}
        contentContainerStyle={styles.containerFlatList}
        data={productText}
        removeClippedSubviews={true}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) =>
          <Text style={[Texts.textNormal, Texts.textColorGray, styles.textPum]}>
            {item}
          </Text>
        }
      />
    )
  }

  renderMoreInfo(renderMoreInfo) {
    if (renderMoreInfo){
      return(
        <View style={{paddingTop: Style.PADDING, paddingBottom: Style.PADDING }}>
          <Text style={[Texts.textNormal, styles.textPum, Texts.textColorBlack]}>{strings("product.moreInformation")}</Text>
          <Text style={[Texts.textNormal, Texts.textColorGray, styles.textPum]}>{renderMoreInfo}</Text>
        </View>
      )
    }

    return(
      <View/>
    )
  }

  renderPum(pum) {

    if (pum === ''){
      return null
    }

    return(
      <Text style={ [Texts.textNormal, Texts.textColorGray, styles.textPum] }>
        {pum}
      </Text>
    )
  }
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  containerDinitos: {
    flexDirection: 'row',
    paddingTop: Style.PADDING_LESS5,
    paddingBottom: Style.PADDING_LESS5,
  },
  containerDinitosBackground: {
    backgroundColor: Color.primary,
  },
  containerOffer: {
    justifyContent:'center',
    alignItems:'center',
    padding: Style.PADDING_LESS2,
    margin: Style.PADDING_LESS2,
    marginLeft: 0,
    marginRight: Style.PADDING_LESS4,
    borderRadius: 3,
  },
  containerProductPrice: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  textPrice: {
    fontSize: Style.FONT_SIZE_TITLE_BIG,
    paddingTop: Style.PADDING_LESS2,
    //paddingBottom: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  textPriceOld: {
    fontSize: Style.FONT_SIZE_TITLE,
    paddingTop: 0,
    paddingBottom: 0,
  },
  textPum: {
    //marginTop: Style.PADDING_LESS4,
    //marginBottom: Style.PADDING_LESS4
  },
});

const mapStateToProps = ({ ProductReducer, AppReducer }) => {
  const { blackFridayStore, attributes } = AppReducer;
  const { data, isLoading } = ProductReducer;
  return { blackFridayStore, attributes, data, isLoading };
};

export default connect(mapStateToProps, null)(ProductInfoContainer);
