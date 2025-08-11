import React, { Component } from 'react';
import { View, StyleSheet, Keyboard } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  getArrayPickerTaquillas,
  setCheckoutState,
  setShippingTextPriceByGc,
} from 'modules/checkout/CheckoutAction';
import {
  getArraySelectorLightBox,
  getTimeSlots,
} from 'modules/scheduleReservation/ScheduleReservationAction';

// Components
import ShopsPicker from '../components/ShopsPicker';
import Title from '../components/Title';
import { TextInputLayoutItem } from '../../../components';

// Containers
import ScheduleCalendarContainer from '../../scheduleReservation/containers/ScheduleCalendarContainer';

// Resources
import { getAsset } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Style } from 'resources/styles';
import Routing from 'Routing';
import Color from '../../../resources/values/Color';

class CheckoutTaquillasContainer extends Component {
  state = {
    assets: getAsset(),
  };

  render() {
    return (
      <View>
        {this.renderTaquilla()}
        {this.renderScheduleSelected()}
      </View>
    );
  }

  renderScheduleSelected() {
    const {
      taquillas,
      scheduleHours,
      scheduleDays,
      shippingMethod,
      postalCode,
    } = this.props;
    const timeSlots = getTimeSlots(taquillas);

    if (timeSlots === null) {
      return null;
    }

    return (
      <View style={{ marginBottom: Style.PADDING }}>
        <Title subtitle={strings('checkout.selectDeliveryTimeNoindex')} />
        <ScheduleCalendarContainer
          postalCode={postalCode}
          dataSchedule={timeSlots}
          selectDay={scheduleDays}
          selectHours={scheduleHours}
          scheduleType={shippingMethod}
          onPressDay={value => this._selectScheduleDay(value)}
          onPressHours={value => this._selectScheduleHours(value)}
        />
      </View>
    );
  }

  renderTaquilla() {
    const {
      dataTaquilla,
      dataTaquillaSelect,
      phone: phoneValue,
      error,
    } = this.props;

    // No pickupPoints
    if (dataTaquilla === '') {
      return <View />;
    }

    const shopsData = getArrayPickerTaquillas(dataTaquilla);

    return (
      <View style={styles.containerShop}>
        <Title subtitle={strings('placeholder.enterYourInformation')} />

        <TextInputLayoutItem
          reference={input => (this.phone = input)}
          placeholder={strings('placeholder.phone')}
          value={phoneValue}
          field={'phone'}
          keyboardType={'numeric'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error}
          onValueChange={this._handleValueChange}
          onPressCurrent={() => (this.phone ? this.phone.focus() : {})}
          onSubmitting={() => Keyboard.dismiss()}
          textColor={Color.second}
        />

        <Title subtitle={strings('checkout.selectALocker')} />
        <ShopsPicker
          shopsData={shopsData}
          shopValue={dataTaquillaSelect}
          field={'dataTaquillaSelect'}
          disabled={true}
          onPress={() =>
            this._onPressShops(dataTaquilla, this._callBackSuccessLightBox)
          }
          onValueChange={this._handleValueChange}
        />
      </View>
    );
  }

  /** CALLBACK **/
  _callBackSuccessLightBox = itemId => {
    if (__DEV__) console.log('_callBackSuccessLightBox - itemId: ', itemId);
    this._handleValueChange('dataTaquillaSelect', itemId);
  };

  /** PRIVATE METHODS **/
  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _onPressShops = (shopsData, callBackSuccess) => {
    const { dataTaquillaSelect } = this.props;
    const data = getArraySelectorLightBox(shopsData);
    Routing.route(Routing.lightBoxSelector, {
      data,
      selectedItem: dataTaquillaSelect,
      callBackSuccess,
    });
  };

  _selectScheduleDay(item) {
    this._handleValueChange('scheduleDays', item);
    this._handleValueChange('scheduleHours', '');
  }

  _selectScheduleHours(item) {
    const { taquillas } = this.props;
    this._handleValueChange('scheduleHours', item);
    this.props.setShippingTextPriceByGc({
      generalPrice: taquillas?.price,
      specialPrice: item?.special_price,
    });
  }
}

const styles = StyleSheet.create({
  containerShop: {
    marginBottom: Style.PADDING,
  },
});

const mapStateToProps = ({ CheckoutReducer, ShopReducer, UserReducer }) => {
  const {
    comments,
    error,
    namePickupOrder,
    scheduleHours,
    scheduleDays,
    shippingMethod,
    phone,
    dataTaquilla,
    dataTaquillaSelect,
    pickupPointsShops,
    taquillas,
  } = CheckoutReducer;
  const { data } = ShopReducer;
  const { accessToken, postalCode } = UserReducer;
  return {
    comments,
    error,
    namePickupOrder,
    scheduleHours,
    scheduleDays,
    shippingMethod,
    phone,
    dataTaquilla,
    dataTaquillaSelect,
    pickupPointsShops,
    taquillas,
    data,
    accessToken,
    postalCode,
  };
};

const mapStateToPropsAction = {
  setCheckoutState,
  setShippingTextPriceByGc,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutTaquillasContainer);
