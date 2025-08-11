import React, { Component } from 'react';
import { Keyboard, SafeAreaView, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { getArrayPickerProvince } from 'modules/login/actions/RegisterAction';
import {
  apiPostRequestInvoiceDni,
  clearDataRequestInvoice,
  setStateRequestInvoice,
} from 'modules/requestInvoice/RequestInvoiceActions';

// Components
import RequestInvoiceDniForm from 'modules/requestInvoice/components/RequestInvoiceDniForm';
import { DinoSpacer, DinoText } from '../../../components';

class RequestInvoiceDniContainer extends Component {
  componentDidMount() {
    this._clearData();
  }

  componentWillUnmount() {
    Keyboard.dismiss();
  }

  render() {
    const {
      availableRegions,
      address,
      address2,
      city,
      dni,
      email,
      name,
      phone,
      postalCode,
      province,
      error,
      isLoading,
      invoiceFormData,
    } = this.props;
    const dataProvince = getArrayPickerProvince(availableRegions);

    return (
      <SafeAreaView style={styles.container}>
        {invoiceFormData?.dni_message ? (
          <View style={styles.messageContainer}>
            <DinoText>{invoiceFormData?.dni_message}</DinoText>
          </View>
        ) : (
          <DinoSpacer size={1.5} />
        )}
        <RequestInvoiceDniForm
          address={address}
          address2={address2}
          city={city}
          dni={dni}
          email={email}
          name={name}
          phone={phone}
          postalCode={postalCode}
          province={province}
          provinceData={dataProvince}
          error={error}
          loading={isLoading}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
        />
      </SafeAreaView>
    );
  }

  /** PRIVATE METHODS **/
  _clearData = () => {
    this.props.clearDataRequestInvoice();
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this.props.apiPostRequestInvoiceDni(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setStateRequestInvoice({ prop, value });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  messageContainer: { paddingHorizontal: '5%', paddingTop: '5%' },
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
    name,
    phone,
    postalCode,
    province,
    error,
    isLoading,
  } = RequestInvoiceReducer;
  return {
    availableRegions,
    selectShop,
    order,
    address,
    address2,
    city,
    dni,
    email,
    name,
    phone,
    postalCode,
    province,
    error,
    isLoading,
    invoiceFormData,
  };
};

const mapStateToPropsAction = {
  apiPostRequestInvoiceDni,
  clearDataRequestInvoice,
  setStateRequestInvoice,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(RequestInvoiceDniContainer);
