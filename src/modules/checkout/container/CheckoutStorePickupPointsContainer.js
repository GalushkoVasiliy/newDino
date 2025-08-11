import React, { Component } from 'react';
import { View, StyleSheet } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  getArrayPickerPointsShops,
  setCheckoutState,
  setShippingTextPriceByGc,
} from 'modules/checkout/CheckoutAction';
import {
  getArraySelectorLightBox,
  getTimeSlots,
} from 'modules/scheduleReservation/ScheduleReservationAction';

// Components
import CommentsForm from '../components/CommentsForm';
import PickupOrderForm from '../components/PickupOrderForm';
import ShopsPicker from '../components/ShopsPicker';
import Title from '../components/Title';

// Containers
import ScheduleCalendarContainer from '../../scheduleReservation/containers/ScheduleCalendarContainer';

// Resources
import { getAsset } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Style } from 'resources/styles';
import Routing from 'Routing';

class CheckoutStorePickupPointsContainer extends Component {
  state = {
    assets: getAsset(),
  };

  render() {
    return (
      <View>
        {this.renderShop()}
        {this.renderScheduleSelected()}
        {this.renderFormComments()}
        {this.renderPickupOrder()}
      </View>
    );
  }

  renderFormComments() {
    const { comments } = this.props;
    return (
      <CommentsForm
        commentsValue={comments}
        onValueChange={this._handleValueChange}
      />
    );
  }

  renderPickupOrder() {
    const { namePickupOrder, phone, error } = this.props;
    return (
      <View>
        <Title subtitle={strings('checkout.pickUpTheOrder', { index: 3 })} />
        <PickupOrderForm
          nameValue={namePickupOrder}
          phoneValue={phone}
          error={error}
          onValueChange={this._handleValueChange}
        />
      </View>
    );
  }

  renderScheduleSelected() {
    const {
      pickupPoints,
      scheduleHours,
      scheduleDays,
      shippingMethod,
      pickupPointsSelect,
      postalCode,
    } = this.props;

    const timeSlots = getTimeSlots(pickupPoints, pickupPointsSelect);
    if (timeSlots === null) {
      return null;
    }

    return (
      <View>
        <Title
          subtitle={strings('checkout.selectDeliveryTime', { index: 2 })}
        />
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

  renderShop() {
    const { pickupPointsShops, pickupPointsSelect } = this.props;

    // No pickupPoints
    if (pickupPointsShops === '') {
      return <View />;
    }

    const shopsData = getArrayPickerPointsShops(pickupPointsShops);

    return (
      <View style={styles.containerShop}>
        <Title
          title={strings('checkout.pickupData')}
          subtitle={strings('checkout.selectPickupPoints')}
        />
        <ShopsPicker
          shopsData={shopsData}
          shopValue={pickupPointsSelect}
          field={'pickupPointsSelect'}
          disabled={true}
          onPress={() =>
            this._onPressShops(pickupPointsShops, this._callBackSuccessLightBox)
          }
          onValueChange={this._handleValueChange}
        />
      </View>
    );
  }

  /** CALLBACK **/
  _callBackSuccessLightBox = itemId => {
    if (__DEV__) console.log('_callBackSuccessLightBox - itemId: ', itemId);
    this._handleValueChange('pickupPointsSelect', itemId);
  };

  /** PRIVATE METHODS **/
  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _onPressShops = (shopsData, callBackSuccess) => {
    const { pickupPointsSelect } = this.props;
    const data = getArraySelectorLightBox(shopsData);
    Routing.route(Routing.lightBoxSelector, {
      data,
      selectedItem: pickupPointsSelect,
      callBackSuccess,
    });
  };

  _selectScheduleDay(item) {
    this._handleValueChange('scheduleDays', item);
    this._handleValueChange('scheduleHours', '');
  }

  _selectScheduleHours(item) {
    const { pickupPoints } = this.props;
    this._handleValueChange('scheduleHours', item);
    this.props.setShippingTextPriceByGc({
      generalPrice: pickupPoints?.price,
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
    pickupPoints,
    pickupPointsSelect,
    pickupPointsShops,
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
    pickupPoints,
    pickupPointsSelect,
    pickupPointsShops,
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
)(CheckoutStorePickupPointsContainer);
