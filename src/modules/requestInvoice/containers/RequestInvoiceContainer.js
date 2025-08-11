import React, { Component } from 'react';
import { Keyboard, SafeAreaView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { getArrayPickerProvince } from 'modules/login/actions/RegisterAction';
import {
  apiPostRequestInvoice,
  clearDataRequestInvoice,
  setStateRequestInvoice,
} from 'modules/requestInvoice/RequestInvoiceActions';

// Components
import RequestInvoiceForm from 'modules/requestInvoice/components/RequestInvoiceForm';

// Resources
import { getInvoiceChangeDataMessage } from '../../../services/app/manager/AppManager';

class RequestInvoiceContainer extends Component {
  componentWillUnmount() {
    Keyboard.dismiss();
    //this._clearData();
  }

  render() {
    const {
      availableRegions,
      address,
      address2,
      city,
      dni,
      email,
      invoiceFormData,
      isNew,
      name,
      phone,
      postalCode,
      province,
      error,
      isLoading,
    } = this.props;
    const changeDataText = getInvoiceChangeDataMessage(invoiceFormData);
    const dataProvince = getArrayPickerProvince(availableRegions);
    const fillEmptyData = {
      address: address ? address : ' ',
      address2: address2 ? address2 : ' ',
      city: city ? city : ' ',
      dni: dni ? dni : ' ',
      email: email ? email : ' ',
      name: name ? name : ' ',
      phone: phone ? phone : ' ',
      postalCode: postalCode ? postalCode : ' ',
    };
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <RequestInvoiceForm
            address={isNew ? address : fillEmptyData.address}
            address2={isNew ? address2 : fillEmptyData.address2}
            changeDataText={changeDataText}
            city={isNew ? city : fillEmptyData.city}
            dni={isNew ? dni : fillEmptyData.dni}
            email={isNew ? email : fillEmptyData.email}
            isNew={isNew}
            name={isNew ? name : fillEmptyData.name}
            phone={isNew ? phone : fillEmptyData.phone}
            postalCode={isNew ? postalCode : fillEmptyData.postalCode}
            province={province}
            provinceData={dataProvince}
            error={error}
            loading={isLoading}
            onSubmit={this._handleFormSubmit}
            onValueChange={this._handleValueChange}
          />
        </View>
      </SafeAreaView>
    );
  }

  /** PRIVATE METHODS **/
  _clearData = () => {
    this.props.clearDataRequestInvoice();
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this.props.apiPostRequestInvoice(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setStateRequestInvoice({ prop, value });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const mapStateToProps = ({
  AppReducer,
  DigitalTicketReducer,
  OrdersReducer,
  RequestInvoiceReducer,
}) => {
  const { availableRegions, invoiceFormData } = AppReducer;
  const { selectShop } = DigitalTicketReducer;
  const { order } = OrdersReducer;
  const {
    address,
    address2,
    city,
    dni,
    email,
    isNew,
    message,
    name,
    phone,
    postalCode,
    province,
    error,
    isLoading,
  } = RequestInvoiceReducer;
  return {
    availableRegions,
    invoiceFormData,
    selectShop,
    order,
    address,
    address2,
    city,
    dni,
    email,
    isNew,
    message,
    name,
    phone,
    postalCode,
    province,
    error,
    isLoading,
  };
};

const mapStateToPropsAction = {
  apiPostRequestInvoice,
  clearDataRequestInvoice,
  setStateRequestInvoice,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(RequestInvoiceContainer);
