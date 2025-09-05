import React, { Component } from 'react';
import {
  Image,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  getArrayIslandByShop,
  getArrayPickerShops,
  getArrayPickerShopsIsland,
  apiPostCartShipping,
  setCheckoutState,
  setShippingTextPriceByGc,
} from 'modules/checkout/CheckoutAction';
import {
  getShopsBlackFriday,
  getShopsWithCanOrder,
} from 'modules/shop/ShopActions';
import { getArraySelectorLightBox } from 'modules/scheduleReservation/ScheduleReservationAction';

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
import Color from 'resources/values/Color';
import Routing from 'Routing';
import { Texts } from 'resources/styles/Texts';
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
class CheckoutHomeDeliveryContainer extends Component {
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
    const { blackFridayStore, comments } = this.props;
    return (
      <CommentsForm
        commentsValue={comments}
        onValueChange={this._handleValueChange}
        blackFridayStore={blackFridayStore}
      />
    );
  }

  renderPickupOrder() {
    const { blackFridayStore, namePickupOrder, phone, error } = this.props;
    return (
      <View>
        <Title
          subtitle={strings('checkout.pickUpTheOrder', { index: 3 })}
          textTitleStyle={
            blackFridayStore ? Texts.textColorBlack : Texts.textColorSecond
          }
          textSubtitleStyle={
            blackFridayStore ? Texts.textColorBlack : Texts.textColorPrimary
          }
        />
        <PickupOrderForm
          nameValue={namePickupOrder}
          phoneValue={phone}
          error={error}
          onValueChange={this._handleValueChange}
          blackFridayStore={blackFridayStore}
        />
      </View>
    );
  }

  renderScheduleSelected() {
    const {
      blackFridayStore,
      pickup,
      scheduleHours,
      scheduleDays,
      shippingMethod,
      postalCode,
      checkoutNoTimeslotsMessage,
    } = this.props;

    const hasAnyTimeslotAvailable = pickup?.timeslots?.some(
      ({ available }) => available,
    );

    const noTimeslotConditional =
      !pickup || !pickup?.timeslots?.length || !hasAnyTimeslotAvailable;

    return (
      <View>
        <Title
          subtitle={strings('checkout.selectDeliveryTime', { index: 2 })}
          textTitleStyle={
            blackFridayStore ? Texts.textColorBlack : Texts.textColorSecond
          }
          textSubtitleStyle={
            blackFridayStore ? Texts.textColorBlack : Texts.textColorPrimary
          }
        />
        {noTimeslotConditional ? (
          <Text style={Texts.textNormal}>{checkoutNoTimeslotsMessage}</Text>
        ) : (
          <ScheduleCalendarContainer
            postalCode={postalCode}
            dataSchedule={pickup?.timeslots}
            selectDay={scheduleDays}
            selectHours={scheduleHours}
            scheduleType={shippingMethod}
            onPressDay={value => this._selectScheduleDay(value)}
            onPressHours={value => this._selectScheduleHours(value)}
          />
        )}
      </View>
    );
  }

  renderShop() {
    const { blackFridayStore, data, shop, shopIslands, idIslandSelect } =
      this.props;
    const shopsCanOrder = blackFridayStore
      ? getShopsBlackFriday(data)
      : getShopsWithCanOrder(data);
    const shopAvailable = getArrayIslandByShop(shopsCanOrder, shopIslands);
    const shopsData = getArrayPickerShops(shopsCanOrder, idIslandSelect);
    const shopsIsland = getArrayPickerShopsIsland(
      shopsCanOrder,
      idIslandSelect,
    );

    return (
      <View style={styles.containerShop}>
        <Title
          title={strings('checkout.pickupData')}
          subtitle={strings('checkout.selectStore', { index: 1 })}
          textTitleStyle={
            blackFridayStore ? Texts.textColorBlack : Texts.textColorSecond
          }
          textSubtitleStyle={
            blackFridayStore ? Texts.textColorBlack : Texts.textColorPrimary
          }
        />

        <TextInputLayoutPickerItem
          data={shopAvailable}
          idSelect={idIslandSelect}
          field={'idIslandSelect'}
          onChange={(prop, value) => {
            this._handleValueChange(prop, value);
            this._handleValueChange('shop', 0);
          }}
          selectedColor={Color.second}
        />

        <ShopsPicker
          shopsData={shopsData}
          shopValue={shop}
          field={'shop'}
          disabled={true}
          disabledTouchableOpacity={idIslandSelect === ''}
          onPress={() =>
            this._onPressShops(shopsIsland, this._callBackSuccessLightBox)
          }
          onValueChange={this._handleValueChange}
          color={blackFridayStore ? Color.black : Color.second}
        />
        <TouchableOpacity
          style={[
            styles.containerMap,
            blackFridayStore ? Color.black : Color.second,
          ]}
          onPress={() => Routing.route(Routing.shopCheckout)}>
          <Image
            style={[
              styles.imageMap,
              { tintColor: blackFridayStore ? Color.black : Color.second },
            ]}
            source={this.state.assets.map}
            resizeMode={Platform.OS === 'ios' ? 'contain' : 'center'}
          />
          <Text
            style={[
              styles.textMap,
              { color: blackFridayStore ? Color.black : Color.second },
            ]}>
            {strings('checkout.seeMap')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  /** CALLBACK **/
  _callBackSuccessLightBox = itemId => {
    const { defaultPickupShop } = this.props;
    this._handleValueChange('shop', itemId);
    if (itemId !== defaultPickupShop) {
      const newProps = { ...this.props, shop: itemId };
      this.props.apiPostCartShipping(newProps, true);
    }
  };

  /** PRIVATE METHODS **/
  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _onPressShops = (shopsData, callBackSuccess) => {
    const { shop } = this.props;
    const data = getArraySelectorLightBox(shopsData);
    Routing.route(Routing.lightBoxSelector, {
      data,
      selectedItem: shop,
      callBackSuccess,
    });
  };

  _selectScheduleDay(item) {
    this._handleValueChange('scheduleDays', item);
    this._handleValueChange('scheduleHours', '');
  }

  _selectScheduleHours(item) {
    const { pickup } = this.props;
    this._handleValueChange('scheduleHours', item);
    this.props.setShippingTextPriceByGc({
      generalPrice: pickup?.price,
      specialPrice: item?.special_price,
    });
  }
}

const iconSize = 20;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerMap: {
    width: '100%',
    height: iconSize,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  containerShop: {
    marginBottom: Style.PADDING,
  },
  form: {
    padding: Style.PADDING,
  },
  imageMap: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.primary,
  },
  textMap: {
    fontSize: Style.FONT_SIZE,
    textAlign: 'left',
    fontWeight: 'normal',
    color: Color.primary,
    paddingLeft: Style.PADDING_LESS6,
  },
});

const mapStateToProps = ({
  AppReducer,
  CheckoutReducer,
  ShopReducer,
  UserReducer,
  UserExtraInfoReducer,
}) => {
  const {
    comments,
    error,
    namePickupOrder,
    scheduleHours,
    scheduleDays,
    shippingMethod,
    shop,
    pickup,
    phone,
    idIslandSelect,
  } = CheckoutReducer;
  const { shopIslands, blackFridayStore, checkoutNoTimeslotsMessage } =
    AppReducer;
  const { data } = ShopReducer;
  const { accessToken, postalCode } = UserReducer;
  const { defaultPickupShop } = UserExtraInfoReducer;
  return {
    comments,
    error,
    namePickupOrder,
    scheduleHours,
    scheduleDays,
    shippingMethod,
    shop,
    pickup,
    phone,
    idIslandSelect,
    blackFridayStore,
    shopIslands,
    data,
    accessToken,
    postalCode,
    defaultPickupShop,
    checkoutNoTimeslotsMessage,
  };
};

const mapStateToPropsAction = {
  setCheckoutState,
  apiPostCartShipping,
  setShippingTextPriceByGc,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutHomeDeliveryContainer);
