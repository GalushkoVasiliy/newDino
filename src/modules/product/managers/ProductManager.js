import { MeasureUnit, WeightUnit } from './AttributeTypes';

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { strings } from 'resources/locales/i18n';
import Analytics from '../../../services/analytics/Analytics';

// Utils
import Utils from '../../../utils/Utils';

const imageSeparator = '_';
const imageSuffix = '.jpg';

const { parseIntBase10 } = Utils;

export default class ProductManager {
  static getAtributes = data => {
    return data && data.attributes ? data.attributes : [];
  };

  static getCartQty = data => {
    return data && data.cart_qty ? data.cart_qty : '';
  };

  static getCustomOptions = data => {
    return data && data.product_options && data.product_options.custom_options
      ? data.product_options.custom_options
      : [];
  };

  static getCustomOptionsLabel = customOptions => {
    //const customOptions = getCustomOptions(data);
    let label = '';

    // One value
    if (customOptions && customOptions.length === 2) {
      customOptions &&
        customOptions.map((item, index) => {
          if (item.options && item.options.length === 1) {
            label =
              index === 0
                ? item.options[0].option_label + ' - '
                : label + item.options[0].option_label;
          }
        });
    }

    return label;
  };

  static getCustomOptionsValue = customOptions => {
    let array = [];

    // One value
    if (customOptions && customOptions.length === 2) {
      customOptions &&
        customOptions.map((item, index) => {
          if (item.options && item.options.length === 1) {
            array.push(item.options[0].option_value);
          }
        });
    }

    return array;
  };

  static getCustomOptionsFromItemCart = data => {
    return data && data.custom_options ? data.custom_options : [];
  };

  static getCustomOptionsFromRecipes = data => {
    const customOptions = [];
    data.map(item => {
      customOptions.push({
        option_id: item.option_id,
        option_value: item.option_value,
      });
    });

    return customOptions;
  };

  static getCustomOptionsByMeasureUnit = (data, measureUnit) => {
    return (
      data &&
      data.find(item => {
        return item.measure_unit === measureUnit;
      })
    );
  };

  static getCustomOptionsUN = data => {
    return (
      data &&
      data.find(item => {
        return item.measure_unit === MeasureUnit.UN;
      })
    );
  };

  static getCustomOptionsValues = (data, isIntoGrouped) => {
    return isIntoGrouped
      ? ProductManager.getCustomOptionsIntoGroupedOptions(data)
      : data;
  };

  static getCustomOptionsIntoGroupedOptions = data => {
    return data && data.custom_options ? data.custom_options : [];
  };

  static getDinitos = data => {
    return data && data.dinitos_qty ? data.dinitos_qty : '';
  };

  static getGroupedOptions = data => {
    return data && data.product_options && data.product_options.grouped_options
      ? data.product_options.grouped_options
      : [];
  };

  static getHasDinitos = data => {
    return data && data.has_dinitos ? data.has_dinitos : false;
  };

  static getHasOptions = data => {
    return data && data.has_options ? data.has_options : false;
  };

  static getImages = data => {
    let images = [];
    const count = data && data.images_count;

    for (let i = 1; i <= count; i++) {
      if (data.image_sku) {
        images.push(`${data.image_sku}${imageSeparator}${i}${imageSuffix}`);
      }
    }

    return images;
  };

  static getItemType = data => {
    return data && data.item_type ? data.item_type : '';
  };

  static getMainImage = data => {
    return data && data.image_sku /*&& data.images_count > 0*/
      ? `${data.image_sku}${imageSeparator}1${imageSuffix}`
      : '';
  };

  static getMeasureUnit = data => {
    return data && data.measure_unit ? data.measure_unit : '';
  };

  static getMoreInfo = data => {
    return data && data.more_info ? data.more_info : '';
  };

  static getName = data => {
    return data && data.name ? data.name : '';
  };

  static getNumericPrice = data => {
    return data && data.numeric_price ? data.numeric_price : '0';
  };

  static getOldPriceIfExistsSpecialPrice = (oldPrice, specialPrice) => {
    return typeof specialPrice === 'string' &&
      specialPrice.length > 0 &&
      oldPrice !== specialPrice
      ? oldPrice
      : '';
  };

  static getOptionsSorted = array => {
    return array && array.length > 0
      ? array.sort((a, b) => a.position - b.position) // Sort by position (ASC)
      : array;
  };

  static getPrice = data => {
    return data && data.price ? data.price : '';
  };

  static getProductId = data => {
    return data && data.product_id ? data.product_id : '';
  };

  static getProductText = data => {
    return data && data.product_texts ? data.product_texts : [];
  };

  static getPromotion = data => {
    return data && data.promotion ? data.promotion : '';
  };

  static getPromotionDescription = data => {
    return data && data.product_options ? data.promotion_description : '';
  };

  static getPum = data => {
    return data && data.pum_text ? data.pum_text : '';
  };

  static getQuantityWeight = (quantityKgs, quantityGrs) => {
    const quantityKgsFloat = parseFloat(quantityKgs) * 1000;
    const quantityGrsFloat = parseFloat(quantityGrs);
    const quantityTotal = (quantityKgsFloat + quantityGrsFloat) / 1000;

    return quantityTotal.toFixed(3);
  };

  static getShowUnit = data => {
    return data && data.show_unit && data.show_unit === MeasureUnit.KG
      ? '/' + strings('label.kg')
      : '';
  };

  static getShowUnitOldPrice = (oldPrice, specialPrice, showUnit) => {
    return typeof specialPrice === 'string' &&
      specialPrice.length > 0 &&
      oldPrice !== specialPrice
      ? showUnit
      : '';
  };

  static getSku = data => {
    return data && data.sku ? data.sku : '';
  };

  static getSpecialPrice = data => {
    return data && data.special_price ? data.special_price : '';
  };

  static getTextPriceLabel = (showUnit, qty) => {
    let n = qty.indexOf('.');

    if (showUnit === '/' + strings('label.kg') && qty.length > 3) {
      let kg = qty.substring(0, n);
      let grs = qty.substring(n + 1, qty.length);

      if (parseFloat(qty) >= 1) {
        if (parseFloat(qty) >= 2) {
          return (
            strings('cart.kgs.other', { count: kg }) +
            ' ' +
            strings('cart.grs', { grs: grs })
          );
        }
        return (
          strings('cart.kgs.one', { count: kg }) +
          ' ' +
          strings('cart.grs', { grs: grs })
        );
      } else {
        return strings('cart.grs', { grs: grs });
      }
    }
    return '';
  };

  static quantityDecrease = (
    quantity,
    quantityDefault,
    unit,
    isQuantityKgs,
  ) => {
    if (!quantity) {
      quantity = quantityDefault;
    }

    // Allow decrease GRS if KGS > 0 => E.j.(1Kgs | 0Grs)
    if (unit === WeightUnit.GRS && isQuantityKgs && isQuantityKgs === true) {
      quantityDefault = 0;
    }
    // KG/UN: 1 | GRS: 50
    const factor = unit === WeightUnit.KG || unit === WeightUnit.UN ? 1 : 50;

    return parseInt(quantity) > parseInt(quantityDefault)
      ? parseInt(quantity) - factor
      : parseInt(quantity);
  };

  static quantityIncrease = (quantity, unit) => {
    if (!quantity) {
      quantity = 0;
    }

    // KG/UN: 1 | GRS: 50
    const factor = unit === WeightUnit.KG || unit === WeightUnit.UN ? 1 : 50;

    return parseInt(quantity) + factor < 1000
      ? parseInt(quantity) + factor
      : parseInt(quantity);
  };

  static quantity = (quantity, quantityDefault, unit) => {
    if (!quantity) {
      quantity = quantityDefault;
    }

    return parseInt(quantity) > parseInt(quantityDefault)
      ? parseInt(quantity)
      : parseInt(quantityDefault);
  };

  /** ******* **/
  /** ACTIONS **/
  /** ******* **/
  static getJsonCustomOptions = props => {
    const { dataCustomOptions, dataCustomOptionsValues } = props;
    let customOptions = dataCustomOptions;
    let options = [];

    if (dataCustomOptionsValues && dataCustomOptionsValues.length > 0) {
      const index = dataCustomOptionsValues.findIndex(item => {
        return !item || item === '';
      });
      if (typeof index !== undefined && index !== -1) {
        DialogManager.singleAlert(
          strings('product.selectCustomOption', {
            label: customOptions[index].label,
          }),
        );
        return null;
      }

      customOptions &&
        customOptions.map((item, index) => {
          return options.push({
            option_id: item.id,
            option_value: dataCustomOptionsValues[index],
          });
        });
    }

    return options;
  };

  static getJsonCustomOptionsIntoGrouped = props => {
    const { checkBoxWeight, dataCustomOptions, dataCustomOptionsValues } =
      props;
    const dataCustomUN = ProductManager.getCustomOptionsByMeasureUnit(
      dataCustomOptions,
      MeasureUnit.UN,
    );
    const dataCustomKG = ProductManager.getCustomOptionsByMeasureUnit(
      dataCustomOptions,
      MeasureUnit.KG,
    );
    let customOptions;
    let customOptionsGrouped;
    let options = [];

    // Check if product has custom_options array into every grouped_options
    customOptionsGrouped = checkBoxWeight
      ? ProductManager.getCustomOptionsValues(dataCustomKG, true)
      : ProductManager.getCustomOptionsValues(dataCustomUN, true);

    customOptions =
      customOptionsGrouped && customOptionsGrouped.length > 0
        ? customOptionsGrouped
        : dataCustomOptions;

    if (!customOptionsGrouped || customOptionsGrouped.length === 0) {
      console.log('CustomOptions are in the parent of every GroupedOptions');
      return options;
    }

    // Product has custom_options array into every grouped_options
    if (dataCustomOptionsValues && dataCustomOptionsValues.length > 0) {
      const index = dataCustomOptionsValues.findIndex(item => {
        return !item || item === '';
      });
      if (typeof index !== undefined && index !== -1) {
        DialogManager.singleAlert(
          strings('product.selectCustomOption', {
            label: customOptions[index].label,
          }),
        );
        return null;
      }

      customOptions &&
        customOptions.map((item, index) => {
          return options.push({
            option_id: item.id,
            option_value: dataCustomOptionsValues[index],
          });
        });
    }

    return options;
  };

  static getJsonProducts = (props, wishListId) => {
    const {
      checkBoxUnits,
      checkBoxWeight,
      data,
      quantityKgs,
      quantityGrs,
      quantityUn,
    } = props;
    const measureUnit = ProductManager.getMeasureUnit(data);
    const groupedOptions = ProductManager.getGroupedOptions(data);
    let productId = ProductManager.getProductId(data);
    let products = [];
    let options = [];
    let quantity = '';

    // measure_unit=KG && grouped_options
    if (
      measureUnit === MeasureUnit.KG &&
      groupedOptions &&
      groupedOptions.length > 0
    ) {
      if (!checkBoxUnits && !checkBoxWeight) {
        DialogManager.singleAlert(strings('product.selectTypeOfQuantity'));
        return null;
      }

      options = ProductManager.getJsonCustomOptionsIntoGrouped(props);
      if (options === null) {
        console.log('Error: Select custom options!!');
        return null;
      }

      productId = checkBoxWeight
        ? ProductManager.getProductIdFromChildren(props, MeasureUnit.KG)
        : ProductManager.getProductIdFromChildren(props, MeasureUnit.UN);

      quantity = checkBoxWeight
        ? ProductManager.getQuantityWeight(quantityKgs, quantityGrs)
        : quantityUn;
    }

    // measure_unit=KG && custom_options
    if (
      (measureUnit === MeasureUnit.KG && !groupedOptions) ||
      groupedOptions.length === 0
    ) {
      options = ProductManager.getJsonCustomOptions(props);
      if (options === null) {
        console.log('Error: Select custom options!!');
        return null;
      }
      quantity = ProductManager.getQuantityWeight(quantityKgs, quantityGrs);
    }

    // measure_unit=UN && custom_options
    if (measureUnit === MeasureUnit.UN) {
      options = ProductManager.getJsonCustomOptions(props);
      if (options === null) {
        console.log('Error: Select custom options!!');
        return null;
      }
      quantity = quantityUn;
    }

    // Add to WishList
    if (wishListId) {
      products.push({
        item_id: '',
        parent_id: wishListId,
        product_id: productId,
        qty: quantity.toString(),
        options: options,
      });

      return products;
    }

    // Add to Cart
    products.push({
      product_id: productId,
      item_id: '',
      qty: quantity.toString(),
      options: options,
    });

    return products;
  };

  static getJsonProductsFromCart = props => {
    const {
      checkBoxUnits,
      checkBoxWeight,
      data,
      quantityUn,
      quantityKgs,
      quantityGrs,
    } = props;
    const { item_id, measure_unit, product_id, qty } = data;
    const measureUnit = ProductManager.getMeasureUnit(data);
    const groupedOptions = ProductManager.getGroupedOptions(data);
    let productId = ProductManager.getProductId(data);
    let options = [];
    let products = [];
    let quantity;

    quantity =
      measure_unit === MeasureUnit.KG
        ? ProductManager.getQuantityWeight(quantityKgs, quantityGrs)
        : quantityUn;

    // measure_unit=KG && grouped_options
    if (
      measureUnit === MeasureUnit.KG &&
      groupedOptions &&
      groupedOptions.length > 0
    ) {
      if (!checkBoxUnits && !checkBoxWeight) {
        DialogManager.singleAlert(strings('product.selectTypeOfQuantity'));
        return null;
      }

      options = ProductManager.getJsonCustomOptionsIntoGrouped(props);
      if (options === null) {
        console.log('Error: Select custom options!!');
        return null;
      }

      productId = checkBoxWeight
        ? ProductManager.getProductIdFromChildren(props, MeasureUnit.KG)
        : ProductManager.getProductIdFromChildren(props, MeasureUnit.UN);

      quantity = checkBoxWeight
        ? ProductManager.getQuantityWeight(quantityKgs, quantityGrs)
        : quantityUn;
    }

    // measure_unit=KG && custom_options
    if (
      (measureUnit === MeasureUnit.KG && !groupedOptions) ||
      groupedOptions.length === 0
    ) {
      options = ProductManager.getJsonCustomOptions(props);
      if (options === null) {
        console.log('Error: Select custom options!!');
        return null;
      }
      quantity = ProductManager.getQuantityWeight(quantityKgs, quantityGrs);
    }

    // measure_unit=UN && custom_options
    if (measureUnit === MeasureUnit.UN) {
      options = ProductManager.getJsonCustomOptions(props);
      if (options === null) {
        console.log('Error: Select custom options!!');
        return null;
      }
      quantity = quantityUn;
    }

    products.push({
      item_id: item_id,
      product_id: product_id,
      qty: quantity.toString(),
      options: options,
    });

    return products;
  };

  static getJsonProductsFromRecipe = (data, storeCode) => {
    const products = [];
    let options = [];

    data.map(item => {
      Analytics.AnalyticsEventRecipeAddToCart(
        item.image,
        item.name,
        item.qty,
        item.row_total,
        storeCode,
      );
      options = ProductManager.getCustomOptionsFromRecipes(item.custom_options);

      products.push({
        item_id: '',
        product_id: item.product_id,
        qty: item.qty,
        options: options,
      });
    });

    return products;
  };

  static getProductIdFromChildren = (props, measureUnit) => {
    const { dataCustomOptions } = props;
    let child = null;

    if (dataCustomOptions && dataCustomOptions.length > 0) {
      child = dataCustomOptions.find(item => {
        return item.measure_unit === measureUnit;
      });
    }

    return child ? child.product_id : '';
  };

  // Weight in decimals -> 1.500
  static getKgsAndGrs = (weight = 0) => {
    const kg = Math.trunc(weight);
    const grs = (weight - kg) * 1000;
    return { kg, grs };
  };

  /* Method for getting kgs, grs and default values for product before set kgs and grs */
  static setKgAndGrsForProduct = ({ qty, min_order_qty, productInCart }) => {
    const qtyProduct = qty || min_order_qty;
    const qtyProductOnCart = productInCart?.qty || productInCart?.min_order_qty;
    const { kg, grs } = this.getKgsAndGrs(
      parseFloat(productInCart ? qtyProductOnCart : qtyProduct),
    );
    const { kg: defKg, grs: defGrs } = this.getKgsAndGrs(
      parseFloat(productInCart ? productInCart.min_order_qty : min_order_qty),
    );

    return { kg, grs, defKg, defGrs };
  };

  /* Method for getting units and default values for product before set units */
  static setUnitsForProduct = ({ productInCart, qty, min_order_qty }) => {
    const qtyUnitOnCart = productInCart?.qty || productInCart?.min_order_qty;
    const qtyUnit = qty || min_order_qty;

    const defQtyOnCart = productInCart?.min_order_qty;
    const defQty = min_order_qty;

    return {
      units: parseIntBase10(productInCart ? qtyUnitOnCart : qtyUnit),
      defUnits: parseIntBase10(productInCart ? defQtyOnCart : defQty),
    };
  };

  /* If all elements in `cartValues` are included in `values`, the method returns
  `true`, indicating that the product with the custom options is found in the cart. Otherwise, it
  returns `false`. */
  static compareCustomOptionsValues = ({
    arrayValues1 = [],
    arrayValues2 = [],
  }) => {
    return (
      arrayValues1.length &&
      arrayValues2.length &&
      arrayValues1.length === arrayValues2.length &&
      arrayValues2.every(val => arrayValues1.includes(val))
    );
  };

  static getItemFoundInCartByCustomOptions = ({
    productsInCart = [],
    customOptionsInCart = [],
    currentValues = [],
  }) => {
    let currentItem = null;
    let currentProductId = '';

    customOptionsInCart?.forEach(({ item_id, values }) => {
      if (
        this.compareCustomOptionsValues({
          arrayValues1: currentValues,
          arrayValues2: values,
        })
      ) {
        currentProductId = item_id;
        return;
      }
    });

    currentItem = productsInCart?.find(
      ({ item_id }) => item_id === currentProductId,
    );

    return currentItem;
  };

  static valuesOptionsFromProductsInCart = productsInCart => {
    const productsCopy = productsInCart || [];
    return productsCopy && productsCopy.length
      ? productsCopy.map(({ custom_options, item_id }) => ({
          item_id,
          values: custom_options?.map(({ option_value }) => option_value),
        }))
      : [];
  };
}
