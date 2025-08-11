import React, { Component } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  getProductCustomOptionsFromItemCart,
  getProductCustomOptionsByMeasureUnit,
  getProductCustomOptionsValue,
  getProductGroupedOptions,
  getProductItemType,
  getProductMeasureUnit,
  getProductCustomOptionsValuesSorted,
  quantityDecrease,
  quantityIncrease,
  setCustomOptionInit,
  setCustomOptionValue,
  setProductState,
  setQuantityFromCustomOptionsState,
  getProductCustomOptionsValuesOneRow,
} from 'modules/product/ProductActions';

// Components
import { CheckBoxItem } from 'components';
import WeightSelector from '../components/WeightSelector';
import OptionSelector from '../components/OptionSelector';
import UnitSelector from '../components/UnitSelector';

// Managers
import { ItemType, MeasureUnit, WeightUnit } from '../managers/AttributeTypes';

// Resources
import { getAsset } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Forms, Style, PickerSize } from 'resources/styles';
import Color from 'resources/values/Color';
import {
  getCartItems,
  getCartQuantity,
  removeProducts,
} from 'modules/cart/CartActions';
import { getProductInCart } from '../../filters/ManagerFilter';
import { quantityUpdate } from '../ProductActions';

class ProductAttributesContainer extends Component {
  state = {
    assets: getAsset(),
    changeOption: 0,
  };

  render() {
    const { data } = this.props;
    const itemType = getProductItemType(data);

    return (
      <View style={styles.container}>
        <View style={Forms.width12}>
          {itemType &&
          (itemType !== ItemType.CART || itemType === ItemType.WISHLIST)
            ? this.renderProductAttributesCart()
            : this.renderProductAttributes()}
          {/*{this.renderProductAttributes()}*/}
        </View>
      </View>
    );
  }

  renderProductAttributes = () => {
    const { checkBoxUnits, checkBoxWeight, data, dataCustomOptions, isCart } =
      this.props;
    const measureUnit = getProductMeasureUnit(data);
    const groupedOptions = getProductGroupedOptions(data);

    // No measure_unit value in json
    if (!measureUnit) {
      return null;
    }

    // measure_unit=KG && grouped_options
    if (
      measureUnit === MeasureUnit.KG &&
      groupedOptions &&
      groupedOptions.length > 0
    ) {
      const dataCustomUN = getProductCustomOptionsByMeasureUnit(
        dataCustomOptions,
        MeasureUnit.UN,
      );
      const dataCustomKG = getProductCustomOptionsByMeasureUnit(
        dataCustomOptions,
        MeasureUnit.KG,
      );

      return (
        <View style={styles.containerAttributes}>
          {this.renderProductAttributesGrouped()}
          {checkBoxUnits &&
            this.renderProductAttributesCustom(dataCustomUN, true)}
          {checkBoxWeight &&
            this.renderProductAttributesCustom(dataCustomKG, true)}
          {checkBoxUnits && this.renderProductAttributesMeasureUN()}
          {checkBoxWeight && this.renderProductAttributesMeasureKG()}
        </View>
      );
    }

    // measure_unit=KG && custom_options
    if (measureUnit === MeasureUnit.KG) {
      return (
        <View style={styles.containerAttributes}>
          {isCart === true ? (
            <View style={{ marginBottom: Style.PADDING_LESS8 }}>
              {this.renderProductAttributesLabel(
                strings('product.selectWeight'),
              )}
            </View>
          ) : (
            <></>
          )}
          {this.renderProductAttributesCustom(dataCustomOptions, false)}
          {this.renderProductAttributesMeasureKG()}
        </View>
      );
    }

    // measure_unit=UN && custom_options
    return (
      <View style={styles.containerAttributes}>
        {this.renderProductAttributesCustom(dataCustomOptions, false)}
        {this.renderProductAttributesMeasureUN()}
      </View>
    );
  };

  renderProductAttributesCart = () => {
    const { data } = this.props;
    const measureUnit = getProductMeasureUnit(data);
    const dataCustomOptions = getProductCustomOptionsFromItemCart(data);

    if (measureUnit === MeasureUnit.KG) {
      return (
        <View style={styles.containerAttributes}>
          {this.renderProductAttributesCustomCart(dataCustomOptions)}
          {this.renderProductAttributesMeasureKG()}
        </View>
      );
    }

    // measure_unit=UN && custom_options
    return (
      <View style={styles.containerAttributes}>
        {this.renderProductAttributesCustomCart(dataCustomOptions)}
        {this.renderProductAttributesMeasureUN()}
      </View>
    );
  };

  renderProductAttributesCustom = (data, isIntoGrouped) => {
    const { dataCustomOptionsValues } = this.props;
    const customOptions = getProductCustomOptionsValue(data, isIntoGrouped);

    if (!customOptions || customOptions.length === 0) {
      return null;
    }

    return (
      <View style={styles.container}>
        <FlatList
          extraData={this.state}
          contentContainerStyle={styles.containerFlatList}
          numColumns={2}
          data={customOptions}
          removeClippedSubviews={true}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View
              style={{
                width: customOptions.length > 1 ? '50%' : '100%',
                paddingRight:
                  index % 2 === 0 && customOptions.length > 1
                    ? Style.PADDING_LESS25
                    : 0,
                paddingLeft:
                  index % 2 !== 0 && customOptions.length > 1
                    ? Style.PADDING_LESS25
                    : 0,
              }}>
              <OptionSelector
                // containerStyle={Forms.inputControlPicker}
                containerPickerStyle={{
                  height: PickerSize.PICKER_50,
                  marginTop: 0,
                }}
                label={item.label}
                field={index}
                optionData={getProductCustomOptionsValuesSorted(
                  item.label,
                  item.options,
                )}
                value={dataCustomOptionsValues[index]}
                onOptionSelected={this._handleDataCustomOptions}
              />
            </View>
          )}
        />
      </View>
    );
  };

  renderProductAttributesCustomCart = data => {
    return (
      <View style={styles.container}>
        <FlatList
          extraData={this.state}
          contentContainerStyle={styles.containerFlatList}
          numColumns={2}
          data={data}
          removeClippedSubviews={true}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View
              style={{
                width: data.length > 1 ? '50%' : '100%',
                paddingRight:
                  index % 2 === 0 && data.length > 1 ? Style.PADDING_LESS25 : 0,
                paddingLeft:
                  index % 2 !== 0 && data.length > 1 ? Style.PADDING_LESS25 : 0,
              }}>
              <OptionSelector
                // containerStyle={Forms.inputControlPicker}
                containerPickerStyle={{
                  height: PickerSize.PICKER_50,
                  marginTop: 0,
                }}
                label={item.label}
                field={-1}
                optionData={getProductCustomOptionsValuesOneRow(item.value)}
                value={''}
                disabled={true}
                onOptionSelected={() => {}}
              />
            </View>
          )}
        />
      </View>
    );
  };

  renderProductAttributesGrouped = () => {
    const { checkBoxUnits, checkBoxWeight, data } = this.props;
    const groupedOptions = getProductGroupedOptions(data);

    if (!groupedOptions || groupedOptions.length === 0) {
      return null;
    }

    return (
      <View style={styles.containerGrouped}>
        {this.renderProductAttributesLabel(strings('product.quantity'))}
        <View style={styles.containerGroupedCheckBox}>
          <View style={styles.containerCheckBox}>
            <CheckBoxItem
              // containerStyle={styles.containerCheckBox}
              textStyle={styles.textCheckBox}
              text={strings('product.byUnits')}
              value={checkBoxUnits}
              checkedIcon={'circle'}
              uncheckedIcon={'circle-o'}
              onPress={() => {
                checkBoxWeight &&
                  this._handleValueChange('checkBoxWeight', !checkBoxWeight);
                this._handleValueChange('checkBoxUnits', !checkBoxUnits);
              }}
            />
          </View>
          <View style={styles.containerCheckBox}>
            <CheckBoxItem
              // containerStyle={styles.containerCheckBox}
              textStyle={styles.textCheckBox}
              text={strings('product.byWeight')}
              value={checkBoxWeight}
              checkedIcon={'circle'}
              uncheckedIcon={'circle-o'}
              onPress={() => {
                checkBoxUnits &&
                  this._handleValueChange('checkBoxUnits', !checkBoxUnits);
                this._handleValueChange('checkBoxWeight', !checkBoxWeight);
              }}
            />
          </View>
        </View>
      </View>
    );
  };

  renderProductAttributesLabel = label => {
    return (
      <View style={styles.containerLine}>
        <View style={styles.line} />
        <Text style={styles.lineText}>{label}</Text>
        <View style={styles.line} />
      </View>
    );
  };

  renderProductAttributesMeasureKG = () => {
    const {
      quantityKgs,
      quantityGrs,
      quantityKgsDefault,
      quantityGrsDefault,
      isCart,
    } = this.props;

    // Set Grs to default value if quantity of Kgs and Grs are Zero
    if (parseFloat(quantityKgs) === 0 && parseFloat(quantityGrs) === 0) {
      console.log('Zero Quantity!!');
      this._handleValueChange('quantityGrs', quantityGrsDefault);
    }

    return (
      <View style={styles.containerAttributesOptions}>
        {isCart ? (
          <></>
        ) : (
          this.renderProductAttributesLabel(strings('product.selectWeight'))
        )}
        <View style={styles.containerControls}>
          <View style={{ flex: 0.49 }}>
            <WeightSelector
              assets={this.state.assets}
              unit={WeightUnit.KG}
              unitLabel={strings('product.kgs')}
              value={quantityKgs}
              valueDefault={quantityKgsDefault}
              decrease={() =>
                this.props.quantityDecrease(
                  quantityKgs,
                  quantityKgsDefault,
                  WeightUnit.KG,
                  quantityKgs > quantityKgsDefault,
                )
              }
              increase={() =>
                this.props.quantityIncrease(quantityKgs, WeightUnit.KG)
              }
            />
          </View>
          <View style={{ flex: 0.02 }} />
          <View style={{ flex: 0.49 }}>
            <WeightSelector
              assets={this.state.assets}
              unit={WeightUnit.GRS}
              unitLabel={strings('product.grs')}
              value={quantityGrs}
              valueDefault={
                quantityKgs <= quantityKgsDefault
                  ? quantityGrsDefault
                  : quantityGrs
              }
              decrease={() =>
                this.props.quantityDecrease(
                  quantityGrs,
                  quantityGrsDefault,
                  WeightUnit.GRS,
                  quantityKgs > quantityKgsDefault,
                )
              }
              increase={() =>
                this.props.quantityIncrease(quantityGrs, WeightUnit.GRS)
              }
            />
          </View>
        </View>
      </View>
    );
  };

  renderProductAttributesMeasureUN = () => {
    const {
      quantityUn,
      quantityUnDefault,
      data,
      cart,
      blackFridayStore,
      isCart,
    } = this.props;
    const itemType = getProductItemType(data);
    const cartItems = getCartItems(cart);
    const productCart = getProductInCart(data, cartItems);

    return (
      <View style={styles.containerAttributesOptions}>
        {this.renderProductAttributesLabel(strings('product.selectAmount'))}
        <UnitSelector
          assets={this.state.assets}
          value={quantityUn}
          valueDefault={quantityUnDefault}
          itemType={itemType}
          productCart={productCart}
          blackFridayStore={blackFridayStore}
          decrease={() =>
            this.props.quantityDecrease(
              quantityUn,
              quantityUnDefault,
              WeightUnit.UN,
              false,
            )
          }
          increase={() =>
            this.props.quantityIncrease(quantityUn, WeightUnit.UN)
          }
          update={value =>
            this.props.quantityUpdate(value, quantityUnDefault, WeightUnit.UN)
          }
          onPressRemove={() => this.props.removeProducts(productCart)}
          isCart={isCart}
        />
      </View>
    );
  };

  /** PRIVATE METHODS **/
  _customOptionsInit = () => {
    const { data } = this.props;
    this.props.setCustomOptionInit(data);
  };

  _handleDataCustomOptions = (index, value) => {
    this.setState({ count: this.state.changeOption++ });
    this.props.setCustomOptionValue(index, value);
  };

  _handleValueChange = async (prop, value) => {
    // Clear previous values selected when change checkBox
    if (prop === 'checkBoxUnits' || prop === 'checkBoxWeight') {
      this._customOptionsInit();
    }

    await this.props.setProductState({ prop, value });
    await this._updateDefaultQuantity();
  };

  _updateDefaultQuantity = () => {
    this.props.setQuantityFromCustomOptionsState(this.props);
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  containerAttributes: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginTop: 15,
  },
  containerAttributesCustom: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: Style.PADDING,
  },
  containerAttributesOptions: {
    width: '100%',
    alignItems: 'center',
    marginTop: 0,
  },
  containerBackGroundGray: {
    backgroundColor: Color.lightGrey,
  },
  containerCheckBox: {
    flex: 0.5,
    alignItems: 'center',
    marginTop: Style.PADDING_LESS5,
  },
  containerControls: {
    flex: 1,
    flexDirection: 'row',
    marginTop: Style.PADDING_LESS5,
  },
  containerFlatList: {
    flex: 1,
    marginBottom: Style.PADDING,
  },
  containerGrouped: {
    flex: 1,
    width: '100%',
    marginBottom: Style.PADDING,
  },
  containerGroupedCheckBox: {
    flexDirection: 'row',
  },
  containerLine: {
    width: '100%',
    flexDirection: 'row',
  },
  containerOptionSelector: {
    //width: '50%',
    width: Style.DEVICE_WIDTH / 2,
  },
  line: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: Color.grayLine,
    marginTop: 10,
    marginBottom: 10,
  },
  lineText: {
    // flex: 0.1,
    textAlign: 'center',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  textCheckBox: {
    marginRight: Style.PADDING,
  },
});

const mapStateToProps = ({ AppReducer, CartReducer, ProductReducer }) => {
  const { blackFridayStore } = AppReducer;
  const {
    checkBoxUnits,
    checkBoxWeight,
    data,
    dataCustomOptions,
    dataCustomOptionsValues,
    quantityKgs,
    quantityGrs,
    quantityUn,
    quantityKgsDefault,
    quantityGrsDefault,
    quantityUnDefault,
    isLoading,
  } = ProductReducer;
  const { cart } = CartReducer;
  return {
    blackFridayStore,
    checkBoxUnits,
    checkBoxWeight,
    data,
    dataCustomOptions,
    dataCustomOptionsValues,
    quantityKgs,
    quantityGrs,
    quantityUn,
    quantityKgsDefault,
    quantityGrsDefault,
    quantityUnDefault,
    isLoading,
    cart,
  };
};

const mapStateToPropsAction = {
  quantityDecrease,
  quantityIncrease,
  quantityUpdate,
  setCustomOptionInit,
  setCustomOptionValue,
  setProductState,
  setQuantityFromCustomOptionsState,
  getCartQuantity,
  removeProducts,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ProductAttributesContainer);
