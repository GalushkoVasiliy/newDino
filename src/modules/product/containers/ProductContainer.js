import React, { Component } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { connect } from 'react-redux';
// Actions
import {
  clearDataProduct,
  loadProductInfo,
  setQuantityDefault,
  setButtonActionText,
} from 'modules/product/ProductActions';
// Components
import { FloatingCloseButton, Loading } from 'components';
// Containers
import ProductActionsContainer from './ProductActionsContainer';
import ProductAttributesContainer from './ProductAttributesContainer';
import ProductImagesContainer from './ProductImagesContainer';
import ProductInfoContainer from './ProductInfoContainer';
// Resources
import { Forms, Style, Texts } from 'resources/styles/index';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import ProductNameContainer from './ProductNameContainer';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ProductManager from '../managers/ProductManager';
import { strings } from '../../../resources/locales/i18n';
// Resources

class ProductContainer extends Component {
  componentDidMount() {
    this._getProductInfo();

    if (!this.props.dontRefreshQuantity) {
      this.props.setQuantityDefault({ itemData: this.props.data });
    }
  }

  /* componentWillUnmount() {
    this.props.clearDataProduct();
  }
  */

  componentDidUpdate(prevProps, prevState) {
    const {
      customOptionsInCart,
      productsInCart,
      dataCustomOptionsValues,
      data,
    } = this.props;

    if (
      prevProps.data !== data ||
      !ProductManager.compareCustomOptionsValues({
        arrayValues1: prevProps.dataCustomOptionsValues,
        arrayValues2: dataCustomOptionsValues,
      })
    ) {
      let currentItemInCart = null;
      let hasOptions = false;

      if (!this.props.dontRefreshQuantity) {
        if (data?.product_options?.custom_options?.length) {
          hasOptions = true;
          currentItemInCart = ProductManager.getItemFoundInCartByCustomOptions({
            productsInCart,
            customOptionsInCart,
            currentValues: dataCustomOptionsValues,
          });
        }

        this.props.setQuantityDefault({
          itemData: data,
          fromCartWithOptions: hasOptions,
          productFromCartWithOptions: currentItemInCart,
        });
      }
    }
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.containerSafeArea}>{this.renderContent()}</View>
      </SafeAreaView>
    );
  }

  renderBlackFridayInfo() {
    const { blackFridayStore, blackFridayStockAdviceMsg } = this.props;

    if (!blackFridayStore && !blackFridayStockAdviceMsg) {
      return;
    }

    return (
      <View style={styles.containerBlackFriday}>
        <View style={Forms.width12}>
          <Text style={[Texts.textNormal]}>{blackFridayStockAdviceMsg}</Text>
        </View>
      </View>
    );
  }

  renderContent = () => {
    const { isLoading } = this.props;
    return (
      <KeyboardAwareScrollView
        contentContainerStyle={{ width: '100%' }}
        keyboardShouldPersistTaps={'handled'}>
        <View style={{ flex: 1 }}>
          {this.renderHeader()}
          {!isLoading && this.renderProductName()}
          {this.renderProductImages()}
          {isLoading && this.renderLoading()}
          {!isLoading && this.renderBlackFridayInfo()}
          {!isLoading && this.renderProductInfo()}
          {!isLoading && this.renderProductAttributes()}
          {!isLoading && this.renderProductActions()}
        </View>
      </KeyboardAwareScrollView>
    );
  };

  renderHeader() {
    const { blackFridayStore } = this.props;
    return (
      <FloatingCloseButton
        containerStyle={{
          padding: 15,
          position: 'relative',
          alignItems: 'flex-end',
          paddingBottom: 15,
        }}
        imageStyle={{
          tintColor: blackFridayStore ? Color.orangeBlackFriday : Color.second,
        }}
      />
    );
  }

  renderLoading = () => {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    );
  };

  renderProductActions = () => {
    const { lastScene } = this.props;
    return <ProductActionsContainer lastScene={lastScene} />;
  };

  renderProductAttributes = () => {
    return <ProductAttributesContainer isCart={false} />;
  };

  renderProductImages = () => {
    return <ProductImagesContainer />;
  };

  renderProductInfo = () => {
    return <ProductInfoContainer />;
  };

  renderProductName = () => {
    return <ProductNameContainer />;
  };

  /** PRIVATE METHODS **/
  _close = () => {
    Routing.pop();
  };

  _getProductInfo = () => {
    const { dontLoadProduct } = this.props;
    if (!dontLoadProduct) {
      this.props.loadProductInfo(this.props);
    }
  };
}

const iconSize = Style.ICON_SIZE;
const heightViewPager = Style.DEVICE_HEIGHT / 3;
const heightProductInfo = Style.DEVICE_HEIGHT - heightViewPager;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white'
  },
  containerBlackFriday: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Style.PADDING_LESS3,
  },
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 30,
  },
  containerLoading: {
    height: heightProductInfo,
    backgroundColor: Color.graySoft,
  },
  containerProductRelated: {
    paddingBottom: Style.PADDING,
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5,
    flexDirection: 'row',
  },
  containerSafeArea: {
    flex: 1,
  },
  closeButton: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.second,
  },
});

const mapStateToProps = ({ AppReducer, ProductReducer, UserReducer }) => {
  const { blackFridayStore, blackFridayStockAdviceMsg, imagesPaths } =
    AppReducer;
  const {
    data,
    isLoading,
    dataCustomOptionsValues,
    customOptionsInCart,
    productsInCart,
    dataCustomOptions,
  } = ProductReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    blackFridayStore,
    blackFridayStockAdviceMsg,
    imagesPaths,
    data,
    isLoading,
    accessToken,
    storeCode,
    dataCustomOptionsValues,
    customOptionsInCart,
    productsInCart,
    dataCustomOptions,
  };
};

const mapStateToPropsAction = {
  clearDataProduct,
  loadProductInfo,
  setQuantityDefault,
  setButtonActionText,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ProductContainer);
