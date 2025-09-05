import React, { Component } from 'react';
import {Text, View} from 'react-native';
import { connect } from 'react-redux';
// Actions
import {formValidationShop, getArrayInputPicker, setPostalCodeState} from 'modules/postalCode/PostalCodeActions';
import{apiPutCustomerExtraInfo, setUserExtraInfoState} from 'services/userExtraInfo/UserExtraInfoActions';
import {setUserDataProps} from 'services/user/UserAction';
import {apiCartModifications} from 'services/cartModifications/CartModificationsActions';
import { apiGetGlobalConfig } from 'services/app/AppActions';
// Components
import ShopsForm from 'modules/postalCode/components/ShopsForm'

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import {strings} from 'resources/locales/i18n';
import {Forms, Style, Texts} from 'resources/styles';
import TextInputLayoutPickerItem from "../../../components/TextInputLayoutPickerItem";
import Color from "../../../resources/values/Color";
import {getArrayIslandByShop, getArrayPickerShops, getArrayPickerShopsIsland} from "../../checkout/CheckoutAction";


class PostalCodeShopsContainer extends Component {

  render() {
    const { error, shopSelected, shops, postalCode, idIslandSelect, shopIslands } = this.props;
    const shopsData = getArrayInputPicker(shops);

    const shopAvailable = getArrayIslandByShop(shopsData, shopIslands);
    const shopsIsland     = getArrayPickerShops(shops, idIslandSelect);


    return (
      <View style={Forms.width12}>
        <Text style={ [Texts.textNormal, Texts.textColorGray] }>{ strings('postalCode.noDeliveryZoneTitle') }</Text>
        <Text style={ [Texts.titleBig, Texts.textColorPrimary, Texts.alignLeft, {fontWeight: 'normal'}] }>{ postalCode }</Text>
        <Text style={ [Texts.textNormal, Texts.textColorGray, {marginBottom: Style.PADDING}] }>{ strings('postalCode.noDeliveryZone') }</Text>


        <TextInputLayoutPickerItem
          data={shopAvailable}
          idSelect={idIslandSelect}
          field={'idIslandSelect'}
          onChange = {(prop, value) => {
            this._handleValueChange(prop, value);
            this._handleValueChange('shopSelected', 0)
          }}
          selectedColor={Color.primary}
        />

        <ShopsForm
          field={'shopSelected'}
          shops={shopsIsland}
          shopSelected={shopSelected}
          error={error}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          translation={this._loadFormTranslation()}
        />

        {/*<FlatList*/}
          {/*data={shops}*/}
          {/*removeClippedSubviews={true}*/}
          {/*keyExtractor={item => item.id.toString()}*/}
          {/*renderItem={ ({ item, index }) => this._renderItem(item, index) }*/}
          {/*// ListEmptyComponent={this._emptyList}*/}
        {/*/>*/}
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiPutCustomerExtraInfo = async(shopCodeId) => {
    const { accessToken } = this.props;
    await this.props.setUserExtraInfoState({
      prop: 'defaultPickupShop',
      value: shopCodeId
    });

    if (accessToken) {
      this.props.apiPutCustomerExtraInfo({
        ...this.props,
        defaultPickupShop: shopCodeId,
        buyingForPostcode: '-',
        hideAlert: true
      });
    }
  };

  _apiCartModifications = () => {
    const { accessToken } = this.props;
    if (accessToken) {
      //this.props.apiPutCustomerExtraInfo()
      this.props.apiCartModifications(true);
    } else{
      this.props.apiGetGlobalConfig();
    }
  };

  _handleFormSubmit = async() => {
    const { shop, storeCode, cpChangeWarningMessage, cpChangeWarningTitle, navigationConfig } = this.props;

    const error = await this.props.formValidationShop(shop);
    if (error && error.payload) {
      return;
    }

    const textCancel = navigationConfig && navigationConfig.button_text_cancel ? navigationConfig.button_text_cancel : strings('deliveryZone.alert.cancel')
    const textOk = navigationConfig && navigationConfig.button_text_accept ? navigationConfig.button_text_accept : strings('deliveryZone.alert.accept')


    if (shop.store_code !== storeCode && storeCode !== ""){
      DialogManager.singleAlertTwoButtons(
        cpChangeWarningTitle,
        cpChangeWarningMessage,
        textCancel,
        textOk,
        null,
        () => {
          this._setPostCodeAndCartModifications();
        }
      )
    }else{
      this._selectShop()
    }
  };

  async _setPostCodeAndCartModifications () {
    await this._selectShop();
    await this._apiCartModifications();
  }

  _selectShop(){
    const {onSelectDeliveryZoneEnd, shop, postalCode, matched, storeCode} = this.props;
    const shopCodeId = shop.id;
    const storeCodeNew  = shop.store_code;
    this._setUserPostalCodeInfo(shopCodeId, '', storeCode, storeCodeNew, postalCode, matched);
    this._apiPutCustomerExtraInfo(shopCodeId);
    onSelectDeliveryZoneEnd(shop);
  }

  _handleValueChange = (prop, value) => {
    console.log(prop, value);
    const { shops } = this.props;
    const shop = shops.find( (item) => {return item.id === value});
    this.props.setPostalCodeState({ prop, value });
    this.props.setPostalCodeState({ prop: 'shop', value: shop });
  };

  _loadFormTranslation() {
    return {
      placeholder: strings('placeholder.shop'),
      sendButton:  strings('button.start'),
      title:       strings('title.chooseShop')
    };
  };

  // _renderItem = (item, index) => {
  //   const { name } = item;
  //   return (
  //     <TouchableOpacity
  //       style={styles.containerItem}
  //       onPress={ () => this._onPressItem(item) }
  //     >
  //       <Image
  //         style={styles.icon}
  //         source={require('../../resources/icons/ic_marker.png')}
  //         resizeMode={'contain'}
  //       />
  //       <Text style={Texts.textNormal}>
  //         {name}
  //       </Text>
  //     </TouchableOpacity>
  //   );
  // };

  _setUserPostalCodeInfo = (shopCodeId, storeCodeId, storeCode, storeCodeNew, postalCode, matched) => {
    this._setUserDataProps('shopCodeId', shopCodeId);
    this._setUserDataProps('storeCodeId', storeCodeId);
    this._setUserDataProps('oldStoreCode', storeCode);
    this._setUserDataProps('storeCode', storeCodeNew);
    this._setUserDataProps('postalCode', postalCode);
    this._setUserDataProps('matched', matched);
  };

  _setUserDataProps = (prop, value) => {
    this.props.setUserDataProps({ prop, value });
  };
}

const mapStateToProps = ({AppReducer, PostalCodeReducer, UserReducer }) => {
  const { postalCode, shopSelected, shop, shops, error, isLoading, matched, idIslandSelect } = PostalCodeReducer;
  const { accessToken, storeCode } = UserReducer;
  const { cpChangeWarningMessage, cpChangeWarningTitle, navigationConfig, shopIslands} = AppReducer;
  return {
    error, isLoading, postalCode, shopSelected, shop, shops, matched, idIslandSelect,
    accessToken, storeCode,
    cpChangeWarningMessage, cpChangeWarningTitle, navigationConfig, shopIslands
  };
};

const mapStateToPropsAction = {
  apiGetGlobalConfig,
  apiCartModifications,
  apiPutCustomerExtraInfo,
  formValidationShop,
  setPostalCodeState,
  setUserDataProps,
  setUserExtraInfoState
};

export default connect(mapStateToProps, mapStateToPropsAction)(PostalCodeShopsContainer);
