import {
  getOldPriceIfExistsSpecialPrice,
  getProductNumericPrice,
  getDinitos,
  getHasDinitos,
  getProductPrice,
  getProductPriceSpecial,
  getPromotion,
} from 'modules/product/ProductActions';
import { filter } from './Atribute';
import { strings } from 'resources/locales/i18n';

export const FilterWhitBrandOrFilter = (
  dataParent,
  attributesGlobalConfig,
  dataFilter,
  typeFilter,
) => {
  const elementsOfFilter = [];

  dataFilter.filter(data => {
    if (data.enable) {
      elementsOfFilter.push(data.value);
    }
  });

  if (elementsOfFilter.length !== 0) {
    const atributeFilter = getAtributeFilter(
      attributesGlobalConfig,
      typeFilter,
    );
    return getElementsFilteredWhitBrandOrFilter(
      dataParent,
      atributeFilter,
      elementsOfFilter,
    );
  }

  return dataParent;
};

export const FilterWhitCategories = (dataParent, dataFilter) => {
  const elementsOfFilter = [];

  dataFilter.filter(data => {
    if (data.enable) {
      elementsOfFilter.push(data.category_id);
    }
  });

  if (elementsOfFilter.length !== 0) {
    return getElementsFilteredWhitCategories(dataParent, elementsOfFilter);
  }

  return dataParent;
};

export const getAtributeFilter = (array, typeFilter) => {
  return array.find(data => {
    if (data.code === typeFilter) return data;
  });
};

export const orderFilter = (array, typeOrder, hasCustomFilters) => {
  let order = [];
  typeOrder.map(item => {
    if ((item.enable && item.value === '0') || hasCustomFilters) {
      order = array;
    }

    if (item.enable && item.value === '1') {
      order = orderByNameAZ(array);
    }

    if (item.enable && item.value === '2') {
      order = orderByNameZA(array);
    }

    if (item.enable && item.value === '3') {
      order = orderByPriceLowestToHighest(array);
    }
    if (item.enable && item.value === '4') {
      order = orderByPriceHighestToLowest(array);
    }

    if (item.enable && item.value === '5') {
      order = orderByDinitosLowestToHighest(array);
    }

    if (item.enable && item.value === '6') {
      order = orderByDinitosHighestToLowest(array);
    }
  });

  return order;
};

export const orderByNameAZ = array => {
  return array.sort((a, b) => {
    if (a.name < b.name) return -1;
    if (a.name > b.name) return 1;
    return 0;
  });
};
export const orderByNameZA = array => {
  return array.sort((a, b) => {
    if (a.name < b.name) return 1;
    if (a.name > b.name) return -1;
    return 0;
  });
};

export const orderByPriceLowestToHighest = array => {
  return array.sort((a, b) => {
    const floatNumericPriceA = parseFloat(getProductNumericPrice(a));
    const floatNumericPriceB = parseFloat(getProductNumericPrice(b));

    if (floatNumericPriceA < floatNumericPriceB) return -1;
    if (floatNumericPriceA > floatNumericPriceB) return 1;

    return 0;
  });
};

export const orderByPriceHighestToLowest = array => {
  return array.sort((a, b) => {
    const floatNumericPriceA = parseFloat(getProductNumericPrice(a));
    const floatNumericPriceB = parseFloat(getProductNumericPrice(b));

    if (floatNumericPriceA < floatNumericPriceB) return 1;
    if (floatNumericPriceA > floatNumericPriceB) return -1;

    return 0;
  });
};

export const orderByDinitosHighestToLowest = array => {
  return array.sort((a, b) => {
    const floatNumericPriceA = getHasDinitos(a) ? parseFloat(getDinitos(a)) : 0;
    const floatNumericPriceB = getHasDinitos(b) ? parseFloat(getDinitos(b)) : 0;

    if (floatNumericPriceA > floatNumericPriceB) return -1;
    if (floatNumericPriceA < floatNumericPriceB) return 1;

    return 0;
  });
};

export const orderByDinitosLowestToHighest = array => {
  return array.sort((a, b) => {
    const floatNumericPriceA = getHasDinitos(a) ? parseFloat(getDinitos(a)) : 0;
    const floatNumericPriceB = getHasDinitos(b) ? parseFloat(getDinitos(b)) : 0;

    if (floatNumericPriceA > floatNumericPriceB) return 1;
    if (floatNumericPriceA < floatNumericPriceB) return -1;

    return 0;
  });
};

export const getElementsFilteredWhitBrandOrFilter = (
  array,
  atributeFilter,
  elementsOfFilter,
) => {
  let filteredElements = [];
  let idFilteredElements = [];

  if (
    atributeFilter.code === 'product_tags' &&
    elementsOfFilter.indexOf(filter.offer) !== -1
  ) {
    // offer
    array.map(product => {
      if (
        getOldPriceIfExistsSpecialPrice(
          getProductPrice(product),
          getProductPriceSpecial(product),
        ) ||
        getPromotion(product)
      ) {
        filteredElements.push(product);
      }
    });
  }

  array.map(product => {
    if (product.attributes.length !== 0) {
      product.attributes.map(attribute => {
        if (attribute.attribute_id === atributeFilter.id) {
          attribute.option_values.map(data => {
            if (
              elementsOfFilter.indexOf(data) !== -1 &&
              idFilteredElements.indexOf(product.product_id) === -1
            ) {
              filteredElements.push(product);
              idFilteredElements.push(product.product_id);
            }
          });
        }
      });
    }
  });

  return filteredElements;
};

export const getElementsFilteredWhitCategories = (array, elementsOfFilter) => {
  let filteredElements = [];
  let idFilteredElements = [];

  array.map(product => {
    if (
      elementsOfFilter.indexOf(product.category_id) !== -1 &&
      idFilteredElements.indexOf(product.product_id) === -1
    ) {
      filteredElements.push(product);
      idFilteredElements.push(product.product_id);
    }
  });
  return filteredElements;
};

export const getFilterIsActive = array => {
  let filterIsActive = false;

  array.find(item => {
    if (item.enable) {
      filterIsActive = true;
    }
  });

  return filterIsActive;
};

export const getProductTags = (
  dataAttributes,
  itemAttributes,
  hasDinitos,
  dinitos,
) => {
  const productTags = 'product_tags';
  let itemTags = [];
  const productTagsName = [];

  const tagsFilter = dataAttributes.find(item => {
    if (item.code === productTags) {
      return item;
    }
  });

  itemAttributes.find(item => {
    if (item.attribute_id === tagsFilter.id) {
      return (itemTags = item.option_values);
    }
  });

  itemTags.map(itemProductTags => {
    tagsFilter.options.find(filterProductTags => {
      if (itemProductTags === filterProductTags.value) {
        productTagsName.push(filterProductTags.label);
      }
    });
  });

  if (hasDinitos && dinitos && dinitos.length !== 0) {
    productTagsName.find((value, index) => {
      if (value === 'Dinitos') {
        if (dinitos >= 100) {
          productTagsName[index] = strings('label.dinitoGrs');
        } else {
          productTagsName[index] = `${dinitos} ${value}`;
        }
      }
    });
  }

  let first = 'Novedad';
  if (productTagsName.includes(first)) {
    productTagsName.sort((x, y) => {
      return x === first ? -1 : y === first ? 1 : 0;
    });
  }

  return productTagsName;
};

export const getProductInCart = (product, dataCart) => {
  let cartItemFind = '';
  if (dataCart.length > 0) {
    dataCart.find(cartItem => {
      if (cartItem.sku === product.sku || cartItem.sku.includes(product.sku)) {
        return (cartItemFind = cartItem);
      }
    });
  }

  return cartItemFind;
};

export const getProductChildrenOnCart = (product, dataCart) => {
  const dataInCartCopy = dataCart || [];
  return dataInCartCopy?.length
    ? dataInCartCopy.filter(
        cartItem =>
          cartItem.sku === product.sku || cartItem.sku.includes(product.sku),
      )
    : [];
};
