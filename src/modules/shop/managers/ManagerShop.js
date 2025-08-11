export class ShopManager {

  static getHasAffluenceInfo = (data) => {
    return data && data.has_affluence_info
      ? data.has_affluence_info : false;
  };

  static getMessage = (data) => {
    return data && data.message
      ? data.message : '';
  };

  static getImage = (data) => {
    return data && data.image
      ? data.image : false;
  };

  static getBlackFridayPostcode = (data) => {
    return data && data.black_friday_postcode
      ? data.black_friday_postcode : false;
  };


}

export const getAllShopBlackFriday = (data) => {
  let result = [];
  data.map( (item) => {
    if (item.can_order && item.is_black_friday) {
      result.push(item);
    }
  });

  return result;
};

export const getAllShopWithCanOrder = (data) => {
  let result = [];
  data.map( (item) => {
    if (item.can_order && !item.is_black_friday) {
      result.push(item);
    }
  });

  return result;
};

export const searchMyShop = (dataShop, idMyShop) => {
  return dataShop.find(function(element) {
    return element.id === idMyShop;
  });
};

export const searchMaps = (dataShop, search) => {
  const newSearch = search.toUpperCase();
  return dataShop.find(function(element) {
    if (
      element.address.toUpperCase().includes(newSearch)    ||
      element.postcode.toUpperCase().includes(newSearch) ||
      element.name.toUpperCase().includes(newSearch)){
      return element
    }
  });
};

export const filterCity = (dataShop, filter) => {

  const resultFilter = [];
    dataShop.map((shop) => {
      if (filter === shop.island_id){
        resultFilter.push(shop)
      }
    });

  return resultFilter;
};

export const filterLocation = (dataShop, shopCities, filter) => {

  const resultFilter = [];
  shopCities.find((city) => {
    if (city.value === filter){
      dataShop.map((shop) => {
        if (city.label === shop.city){
          resultFilter.push(shop)
        }
      });
    }
  });

  return resultFilter;
};

export const filterAddressOrPostalCode = (dataShop, filter) => {

  const resultFilter = [];
  dataShop.map((shop) => {
    if (
      shop.address.replace(/\s/g, '').toLowerCase().includes(filter.toLowerCase())  ||
      shop.postcode.toLowerCase().includes(filter.toLowerCase()) ||
      shop.name.replace(/\s/g, '').toLowerCase().includes(filter.toLowerCase())
    ){
      resultFilter.push(shop)
    }
  });

  if (resultFilter.length === 0 && filter.length === 5 && parseInt(filter) ) {
    dataShop.map((shop) => {
      if (
        parseInt(filter) +1 === parseInt(shop.postcode) ||
        parseInt(filter) -1 === parseInt(shop.postcode)) {

        resultFilter.push(shop)
      }
    });
  }

  return resultFilter;
};

export const filterGetActiveShopFastPass = (dataShop) => {
  let hasEnableShopFastPass = false

  dataShop.map((shop) => {
    if (ShopManager.getHasAffluenceInfo(shop)) {
      hasEnableShopFastPass = true
    }
  });

  return hasEnableShopFastPass;
};
