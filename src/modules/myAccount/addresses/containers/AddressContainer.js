import React, { Component } from 'react';
import {
  Image,
  Keyboard, SafeAreaView,
  StyleSheet, Text, TouchableOpacity,
  View
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiPostAddress,
  apiPutAddress,
  clearDataAddress,
  getAddressFromArrayInputPicker,
  setNewAddressState
} from '../actions/AddressActions';

// Components
import AddressForm from '../components/AddressForm';

// Resources
import { strings } from '../../../../resources/locales/i18n';
import {Style, Texts} from '../../../../resources/styles';
import {localAssets} from "../../../../resources/assets/assets";
import Color from "../../../../resources/values/Color";
import Routing from "../../../../Routing";


class AddressContainer extends Component {

  static FormType = {
    BILLING_ADDRESS: 'BILLING_ADDRESS',
    MODIFY_ADDRESS: 'MODIFY_ADDRESS',
    NEW_ADDRESS: 'NEW_ADDRESS',
    SHIPPING_ADDRESS: 'SHIPPING_ADDRESS'
  };


  componentDidMount() {
    const {routeName } = this.props

    if (routeName === Routing.addressRegister){
      const {nameRegister, phoneRegister, surnameRegister, postalCodeValueRegister} = this.props
      this._handleValueChange('name', nameRegister);
      this._handleValueChange('surname', surnameRegister);
      this._handleValueChange('phone', phoneRegister);
      this._handleValueChange('postalCode', postalCodeValueRegister);


    }
  }

  componentWillUnmount() {
    this.props.clearDataAddress();
  }

  render() {
    const {
      address, availableRegions, city, isDefaultBilling, isDefaultShipping, name, phone, postalCode, provinceValue, surname,
      error, isLoading, showCheckBox, routeName, floor, door, number
    } = this.props;
    const provinceData = getAddressFromArrayInputPicker(availableRegions);

    return (
      <SafeAreaView style={{flex:1, backgroundColor: Color.white}}>
      <View style={styles.container}>

        {routeName === Routing.addressRegister ?<TouchableOpacity onPress={() => Routing.route(Routing.drawer, {type: 'reset'})} style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingRight: Style.PADDING,
          paddingTop: Style.PADDING
        }}>
          <Text style={[Texts.textNormal, Texts.textColorSecond]}>{strings('button.jump')}</Text>
          <Image source={localAssets.icArrowRight} style={{
            tintColor: Color.second,
            width: Style.NAV_BAR_HEIGHT - 20,
            height: Style.NAV_BAR_HEIGHT - 20
          }}/>
        </TouchableOpacity> : <></>}


        <AddressForm
          containerStyle={styles.form}
          nameValue={name}
          surnameValue={surname}
          addressValue={address}
          cityValue={city}
          postalCodeValue={postalCode}
          provinceData={provinceData}
          provinceValue={provinceValue}
          phoneValue={phone}
          checkBoxDefaultBilling={isDefaultBilling}
          checkBoxDefaultShipping={isDefaultShipping}
          error={error}
          isLoading={isLoading}
          showCheckBox={showCheckBox}
          floorValue={floor}
          doorValue={door}
          numberValue={number}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          translation={this._loadFormTranslation()}
        />
      </View>
      </SafeAreaView>
    );
  }

  /** PRIVATE METHODS **/
  _handleFormSubmit = async() => {
    Keyboard.dismiss();

    const { formType } = this.props;
    if (formType === AddressContainer.FormType.MODIFY_ADDRESS) {
      this.props.apiPutAddress(this.props);
      return;
    }

    this.props.apiPostAddress(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setNewAddressState({ prop, value });
  };

  _loadFormTranslation() {
    const { formType, routeName } = this.props;
    const title = (formType === AddressContainer.FormType.BILLING_ADDRESS)
      ? strings('title.billingAddress') : strings('title.shippingAddress');

    return {
      namePlaceholder:                    strings('placeholder.name'),
      surnamePlaceholder:                 strings('placeholder.surname'),
      addressPlaceholder:                 strings('placeholder.address'),
      cityPlaceholder:                    strings('placeholder.city'),
      postalCodePlaceholder:              strings('placeholder.postalCode'),
      provincePlaceholder:                strings('placeholder.province'),
      phonePlaceholder:                   strings('placeholder.phone'),
      checkBoxDefaultBillingPlaceholder:  strings('placeholder.checkBoxDefaultBilling'),
      checkBoxDefaultShippingPlaceholder: strings('placeholder.checkBoxDefaultShipping'),
      saveButton:                         strings('button.save'),
      title:                              routeName === Routing.addressRegister ? strings('title.addAddress') : strings('title.shippingAddress'),
    };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    paddingBottom: Style.PADDING,
  }
});

const mapStateToProps = ({ AppReducer, AddressReducer, UserReducer }) => {
  const {
    address, addressId, checkBoxDefault, city, countryId, isDefaultBilling, isDefaultShipping, name, phone, postalCode,
    floor, door, number, provinceLabel, provinceValue, surname, error, isLoading
  } = AddressReducer;
  const { availableRegions } = AppReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    address, addressId, checkBoxDefault, city, countryId, isDefaultBilling, isDefaultShipping, name, phone, postalCode,
    floor, door, number, provinceLabel, provinceValue, surname, error, isLoading,
    availableRegions,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiPostAddress,
  apiPutAddress,
  clearDataAddress,
  setNewAddressState
};

export default connect(mapStateToProps, mapStateToPropsAction)(AddressContainer);
