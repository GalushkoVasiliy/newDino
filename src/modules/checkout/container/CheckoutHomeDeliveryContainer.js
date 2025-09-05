import React, { Component } from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  getArrayAddress,
  setCheckoutState,
  setShippingTextPriceByGc,
} from 'modules/checkout/CheckoutAction';
import { getAddressFromArrayInputPicker } from '../../myAccount/addresses/actions/AddressActions';

// Components
import { CheckBoxItem } from 'components';
import NewAddressForm from '../components/NewAddressForm';
// import CommentsForm from '../components/CommentsForm';
import Title from '../components/Title';

// Containers
import ScheduleCalendarContainer from '../../scheduleReservation/containers/ScheduleCalendarContainer';

// Managers
import CartManager from '../../cart/managers/CartManager';

// Resources
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';

const NEW_ADDRESS_ID = '0';

class CheckoutHomeDeliveryContainer extends Component {
  render() {
    return (
      <View>
        {this.renderDeliveryAddress()}
        {this.renderScheduleSelected()}
        {/* {this.renderFormComments()} */}
      </View>
    );
  }

  renderDeliveryAddress() {
    const {
      addressSelected,
      data,
      sopladeraPostcode,
      userPostalCode,
      sopladeraRealPostcode,
    } = this.props;

    const dataAddress = getArrayAddress(
      data,
      sopladeraPostcode,
      userPostalCode,
      sopladeraRealPostcode,
    );

    return (
      <View>
        <Title
          title={strings('checkout.titleDeliveryAddress')}
          subtitle={strings('checkout.selectAddress', { index: 1 })}
        />

        {this.renderInfoZoneDescription()}

        <FlatList
          extraData={addressSelected}
          data={dataAddress}
          removeClippedSubviews={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => this._renderItem(item)}
        />
        {this.renderNewAddress()}
      </View>
    );
  }

  renderCheckBox(value) {
    const { addressSelected } = this.props;
    return (
      <View style={styles.containerCheckBox}>
        <CheckBoxItem
          containerStyle={{ marginTop: 0 }}
          value={addressSelected === value}
          onPress={() => this._onPressCheckBox(value)}
          checkedIcon={'circle'}
          uncheckedIcon={'circle-o'}
        />
      </View>
    );
  }

  renderFormAddress() {
    const {
      address,
      availableRegions,
      city,
      error,
      safeAddress,
      name,
      phone,
      postalCode,
      province,
      surname,
      userPostalCode,
      sopladeraRealPostcode,
      sopladeraPostcode,
      door,
      floor,
      number,
    } = this.props;

    const provinceData = getAddressFromArrayInputPicker(availableRegions);

    if (sopladeraPostcode === userPostalCode && !postalCode) {
      this._handleValueChange('postalCode', sopladeraRealPostcode);
    }

    return (
      <NewAddressForm
        addressValue={address}
        cityValue={city}
        nameValue={name}
        phoneValue={phone}
        postalCodeValue={
          sopladeraPostcode === userPostalCode
            ? sopladeraRealPostcode
            : postalCode
        }
        provinceValue={province}
        provinceData={provinceData}
        error={error}
        surnameValue={surname}
        safeAddress={safeAddress}
        onValueChange={this._handleValueChange}
        changePostCode={sopladeraPostcode === userPostalCode}
        floorValue={floor}
        doorValue={door}
        numberValue={number}
      />
    );
  }

  // renderFormComments() {
  //   const { comments } = this.props;
  //   return (
  //     <CommentsForm
  //       commentsValue={comments}
  //       onValueChange={this._handleValueChange}
  //     />
  //   );
  // }

  renderInfoZoneDescription() {
    const { cart } = this.props;
    const zoneDescription = CartManager.getZoneDescription(cart);

    if (zoneDescription) {
      return (
        <View style={styles.containerInfoZoneDescription}>
          <Text style={[Texts.textNormal, Texts.textColorWhite]}>
            {zoneDescription}
          </Text>
        </View>
      );
    }
    return <View />;
  }

  renderNewAddress() {
    const { addressSelected } = this.props;
    return (
      <View>
        <View style={[styles.containerItem, { borderBottomWidth: 0 }]}>
          <TouchableOpacity
            style={styles.containerRow}
            onPress={() => this._onPressCheckBox(NEW_ADDRESS_ID)}>
            {this.renderCheckBox(NEW_ADDRESS_ID)}
            <View style={styles.containerData}>
              <Text
                style={[
                  Texts.textNormal,
                  styles.text,
                  {
                    color:
                      addressSelected === NEW_ADDRESS_ID
                        ? Color.second
                        : Color.gray,
                  },
                ]}>
                {strings('checkout.labelNewAddress')}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        {addressSelected && addressSelected === NEW_ADDRESS_ID
          ? this.renderFormAddress()
          : null}
      </View>
    );
  }

  renderScheduleSelected() {
    const {
      delivery,
      scheduleDays,
      scheduleHours,
      shippingMethod,
      userPostalCode,
      checkoutNoTimeslotsMessage,
    } = this.props;

    if (delivery === undefined || delivery === null) {
      return (
        <View>
          <Title
            subtitle={strings('checkout.selectDeliveryTime', { index: 2 })}
          />
          <Text style={Texts.textNormal}>{checkoutNoTimeslotsMessage}</Text>
        </View>
      );
    }

    const { timeslots } = delivery;
    if (
      timeslots === undefined ||
      timeslots === null ||
      timeslots.length === 0
    ) {
      return (
        <View>
          <Title
            subtitle={strings('checkout.selectDeliveryTime', { index: 2 })}
          />
          <Text style={Texts.textNormal}>{checkoutNoTimeslotsMessage}</Text>
        </View>
      );
    }

    return (
      <View>
        <Title
          subtitle={strings('checkout.selectDeliveryTime', { index: 2 })}
        />
        <ScheduleCalendarContainer
          postalCode={userPostalCode}
          dataSchedule={timeslots}
          selectDay={scheduleDays}
          selectHours={scheduleHours}
          scheduleType={shippingMethod}
          onPressDay={value => this._selectScheduleDay(value)}
          onPressHours={value => this._selectScheduleHours(value)}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _selectScheduleDay(item) {
    this._handleValueChange('scheduleDays', item);
    this._handleValueChange('scheduleHours', '');
  }

  _selectScheduleHours(item) {
    const { delivery } = this.props;
    this._handleValueChange('scheduleHours', item);
    this.props.setShippingTextPriceByGc({
      generalPrice: delivery?.price,
      specialPrice: item?.special_price,
    });
  }

  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _onPressCheckBox = addressId => {
    this._handleValueChange('addressSelected', addressId);
    this._handleValueChange('safeAddress', false);
  };

  _renderItem = item => {
    let showNumber = item.number ? ', ' + item.number : '';
    let showFloor = item.floor ? ', ' + item.floor : '';
    let showDoor = item.door ? ', ' + item.door : '';

    return (
      <View style={styles.containerItem}>
        <TouchableOpacity
          style={styles.containerRow}
          onPress={() => this._onPressCheckBox(item.address_id)}>
          {this.renderCheckBox(item.address_id)}
          <View style={styles.containerData}>
            <Text style={[Texts.textNormal, styles.text]}>
              {item.street +
                showNumber +
                showFloor +
                showDoor +
                '\n' +
                item.city +
                '\n' +
                item.postcode +
                ' ' +
                item.region_label}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };
}

const height = 100;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerCheckBox: {
    flex: 0.15,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 0,
  },
  containerData: {
    flex: 0.85,
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    marginBottom: Style.PADDING_LESS4,
  },
  containerInfoZoneDescription: {
    padding: Style.PADDING_LESS5,
    backgroundColor: Color.second,
    borderRadius: 5,
    marginBottom: Style.PADDING,
  },
  containerItem: {
    height: height,
    flexDirection: 'column',
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderColor: Color.lightGrey,
    marginBottom: Style.PADDING_LESS4,
  },
  containerRow: {
    flexDirection: 'row',
  },
  form: {
    padding: Style.PADDING,
  },
  text: {
    color: Color.gray,
  },
});

const mapStateToProps = ({
  AddressesReducer,
  AppReducer,
  CartReducer,
  CheckoutReducer,
  UserReducer,
  UserExtraInfoReducer,
}) => {
  const { data } = AddressesReducer;
  const { availableRegions, sopladeraPostcode, checkoutNoTimeslotsMessage } =
    AppReducer;
  const { cart } = CartReducer;
  const { sopladeraRealPostcode } = UserExtraInfoReducer;
  const {
    addressSelected,
    address,
    city,
    comments,
    delivery,
    error,
    name,
    safeAddress,
    scheduleDays,
    scheduleHours,
    shippingMethod,
    surname,
    phone,
    postalCode,
    province,
    door,
    floor,
    number,
  } = CheckoutReducer;
  const { accessToken } = UserReducer;
  return {
    data,
    availableRegions,
    sopladeraPostcode,
    checkoutNoTimeslotsMessage,
    cart,
    addressSelected,
    address,
    city,
    comments,
    delivery,
    error,
    name,
    scheduleDays,
    safeAddress,
    scheduleHours,
    door,
    floor,
    number,
    shippingMethod,
    surname,
    phone,
    postalCode,
    province,
    accessToken,
    userPostalCode: UserReducer.postalCode,
    sopladeraRealPostcode,
  };
};

const mapStateToPropsAction = {
  setCheckoutState,
  setShippingTextPriceByGc,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutHomeDeliveryContainer);
