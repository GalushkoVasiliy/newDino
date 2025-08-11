import React, { Component } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { connect } from 'react-redux';
import { Button } from 'react-native-elements';

// Actions
import {
  apiGetScheduleReservation,
  getArrayPickupPointsShops,
  getArraySelectorLightBox,
  getTimeSlots,
  setScheduleState,
  setScheduleSelect,
} from 'modules/scheduleReservation/ScheduleReservationAction';

// Components
import { Spinner, DinoSpacer } from 'components';
import ElementsButtons from '../components/ElementsButtons';
import Title from '../../checkout/components/Title';
import ShopsPicker from '../../checkout/components/ShopsPicker';

// Containers
import ScheduleCalendarContainer from './ScheduleCalendarContainer';

// Managers
import { Shipping } from '../../checkout/CheckoutType';
import DialogManager from '../../../utils/managers/DialogManager';

// Resources
import { getAsset } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Forms, Style } from 'resources/styles/index';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import { Texts } from '../../../resources/styles';
import DinitosByShop from '../../postalCode/containers/DinitosByShop';
import { getArrayPickerTaquillas } from '../../checkout/CheckoutAction';

class ScheduleReservationTableContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      assets: getAsset(),
      buttonSelect: 0,
      elementSelect: -1,
      widthArr: [100],
    };
  }

  render() {
    return this.renderView();
  }

  renderView() {
    const {
      delivery,
      isLoading,
      pickup,
      pickupPoints,
      taquillas,
      checkoutNoTimeslotsMessage,
    } = this.props;
    if (!this._userIsLoading()) {
      return (
        <View style={styles.containerLoading}>
          <Text>{`${strings('scheduleReservation.error.notLogged')}`}</Text>
          {this.renderButtonLogin()}
        </View>
      );
    }

    if (isLoading) {
      return (
        <View style={styles.containerLoading}>
          <Spinner />
        </View>
      );
    }

    if (
      delivery.length === 0 &&
      pickup.length === 0 &&
      pickupPoints.length === 0 &&
      (!taquillas || taquillas.timeslots.length === 0)
    ) {
      return (
        <View style={[styles.containerText]}>
          <Text style={[Texts.textNormal, Texts.justifyContent]}>
            {checkoutNoTimeslotsMessage}
          </Text>
          {this.renderButtonGetApi()}
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <ScrollView style={styles.containerScrollView}>
          {this.renderTopButton()}
          {this.renderShop()}
          {this.renderTaquilla()}
          {this.renderCalendar()}
          {this.renderButton()}
        </ScrollView>
      </View>
    );
  }

  renderButton() {
    const { timeScheduleReservation } = this.props;
    return (
      <>
        <Button
          title={strings('button.bookSchedules', {
            min: timeScheduleReservation,
          })}
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            { marginTop: Style.PADDING, marginBottom: Style.PADDING },
          ]}
          buttonStyle={Buttons.buttonPrimary}
          textStyle={Buttons.buttonText}
          onPress={() => this._changeScene()}
        />
        <DinoSpacer size={0.5} border borderSize={2} />
        <DinoSpacer />
        <DinitosByShop />
      </>
    );
  }

  renderButtonGetApi() {
    return (
      <View style={Forms.width15}>
        <Button
          title={`${strings('button.tryAgain')}`}
          textStyle={Buttons.buttonText}
          buttonStyle={Buttons.buttonPrimary}
          onPress={() => this._apiGetScheduleReservation()}
        />
      </View>
    );
  }

  renderButtonLogin() {
    return (
      <View style={Forms.width15}>
        <Button
          title={`${strings('button.goToLogin')}`}
          textStyle={Buttons.buttonText}
          buttonStyle={Buttons.buttonPrimary}
          onPress={() =>
            Routing.route(Routing.authScene, { getSchedules: true })
          }
        />
      </View>
    );
  }

  renderShop() {
    const { pickupPoints, pickupPointsShops, pickupPointsSelect } = this.props;

    // No pickupPoints
    if (
      this.state.buttonSelect !== 2 ||
      !pickupPoints ||
      pickupPoints.length === 0
    ) {
      return <View />;
    }

    const shopsData = getArrayPickupPointsShops(pickupPointsShops);

    return (
      <View>
        <Title
          title={strings('checkout.pickupData')}
          textTitleStyle={{ color: Color.primary, marginBottom: 0 }}
        />
        <ShopsPicker
          shopsData={shopsData}
          shopValue={pickupPointsSelect}
          field={'pickupPointsSelect'}
          disabled={true}
          onPress={() => {
            this._onPressShops(
              pickupPointsShops,
              this._callBackSuccessLightBox,
            );
          }}
          onValueChange={this._handleValueChange}
        />
      </View>
    );
  }

  renderTaquilla() {
    const { dataTaquilla, taquillasSelect } = this.props;

    // No pickupPoints
    if (this.state.buttonSelect !== 3 || dataTaquilla === '') {
      return <View />;
    }

    const shopsData = getArrayPickerTaquillas(dataTaquilla);

    return (
      <View style={styles.containerShop}>
        <Title subtitle={strings('checkout.selectALocker')} />
        <ShopsPicker
          shopsData={shopsData}
          shopValue={taquillasSelect}
          field={'taquillasSelect'}
          disabled={true}
          onPress={() =>
            this._onPressShops(dataTaquilla, this._callBackSuccessTaquillas)
          }
          onValueChange={this._handleValueChange}
        />
      </View>
    );
  }

  renderTopButton() {
    const {
      delivery,
      pickup,
      pickupPoints,
      pickupPointsTitle,
      deliveryTitle,
      pickupTitle,
      taquillas,
    } = this.props;
    const { buttonSelect } = this.state;

    if (
      buttonSelect === 0 &&
      pickup.length === 0 &&
      delivery.length === 0 &&
      pickupPoints.length === 0 &&
      (!taquillas || taquillas.timeslots.length === 0)
    ) {
      this.setState({ buttonSelect: 4 });
    } else {
      if (
        pickup.length === 0 &&
        pickupPoints.length === 0 &&
        (!taquillas || taquillas.timeslots.length === 0) &&
        buttonSelect !== 0
      ) {
        this._setShippingMethod(Shipping.DELIVERY);
        this.setState({ buttonSelect: 0 });
      }

      if (
        delivery.length === 0 &&
        pickupPoints.length === 0 &&
        (!taquillas || taquillas.timeslots.length === 0) &&
        buttonSelect !== 1
      ) {
        this._setShippingMethod(Shipping.PICKUP);
        this.setState({ buttonSelect: 1 });
      }

      if (
        pickup.length === 0 &&
        delivery.length === 0 &&
        (!taquillas || taquillas.timeslots.length === 0) &&
        buttonSelect !== 2
      ) {
        this._setShippingMethod(Shipping.PICKUPPOINTS);
        this.setState({ buttonSelect: 2 });
      }

      if (
        pickup.length === 0 &&
        delivery.length === 0 &&
        pickupPoints.length === 0 &&
        buttonSelect !== 3
      ) {
        this._setShippingMethod(Shipping.TAQUILLAS);
        this.setState({ buttonSelect: 3 });
      }
    }

    return (
      <ElementsButtons
        assets={this.state.assets}
        delivery={delivery}
        pickup={pickup}
        buttonSelect={this.state.buttonSelect}
        onPress={value => this._setButtonSelect(value)}
        textDelivery={deliveryTitle}
        textPickup={pickupTitle}
        pickupPoints={pickupPoints}
        textPickupPoints={pickupPointsTitle}
        taquillas={taquillas}
        textTaquillas={taquillas?.carrier_title || ''}
      />
    );
  }

  renderCalendar() {
    const { postalCode, scheduleDays, scheduleHours } = this.props;
    const timeSlots = this._getArraySelect();
    const title =
      this.state.buttonSelect === 0
        ? strings('scheduleReservation.selectDayOfDelivery')
        : strings('scheduleReservation.selectDayOfPickup');
    return (
      <View style={styles.containerCalendar}>
        <Title
          title={title}
          textTitleStyle={{ color: Color.primary, marginBottom: 0 }}
        />
        <ScheduleCalendarContainer
          postalCode={postalCode}
          dataSchedule={timeSlots}
          selectDay={scheduleDays}
          selectHours={scheduleHours}
          onPressDay={value => this._selectScheduleDay(value)}
          onPressHours={value => this._selectScheduleHours(value)}
        />
      </View>
    );
  }

  /** CALLBACK **/
  _callBackSuccessLightBox = itemId => {
    if (__DEV__) console.log('_callBackSuccessLightBox - itemId: ', itemId);
    this._handleValueChange('pickupPointsSelect', itemId);
    this._handleValueChange('scheduleDays', '');
    this._handleValueChange('scheduleHours', '');
  };

  _callBackSuccessTaquillas = itemId => {
    if (__DEV__) console.log('_callBackSuccessTaquillas - itemId: ', itemId);
    this._handleValueChange('taquillasSelect', itemId);
    this._handleValueChange('scheduleDays', '');
    this._handleValueChange('scheduleHours', '');
  };

  /** PRIVATE METHODS **/
  _apiGetScheduleReservation = () => {
    this.props.apiGetScheduleReservation(this.props);
  };

  _changeScene = () => {
    let { buttonSelect, elementSelect } = this.state;
    const { pickupPointsSelect } = this.props;

    // No schedule reservation selected
    if (elementSelect === -1) {
      DialogManager.singleAlert(
        strings('scheduleReservation.error.nullReservation'),
      );
      return;
    }

    // No pickup point shop selected
    if (buttonSelect === 2 && pickupPointsSelect === 0) {
      this._resetSchedule();
      DialogManager.singleAlert(strings('checkout.error.selectShop'));
      return;
    }

    elementSelect = {
      ...elementSelect,
      typeDelivery: this._getTypeDelivery(),
    };
    this.props.setScheduleSelect(elementSelect);
  };

  _getArraySelect = () => {
    const { buttonSelect } = this.state;
    const {
      delivery,
      pickup,
      pickupPointsObject,
      taquillas,
      pickupPointsSelect,
      taquillasSelect,
    } = this.props;

    if (buttonSelect === 0) {
      return delivery;
    }

    if (buttonSelect === 1) {
      return pickup;
    }

    if (buttonSelect === 2) {
      return getTimeSlots(pickupPointsObject, pickupPointsSelect);
    }

    if (buttonSelect === 3) {
      return taquillas.timeslots;
    }

    return pickup;
  };

  _getTypeDelivery = () => {
    const { buttonSelect } = this.props;
    if (buttonSelect === 0) {
      return strings('button.deliveryAtHome');
    }
    return strings('button.pickedUpAtTheStore');
  };

  _handleValueChange = (prop, value) => {
    this.props.setScheduleState({ prop, value });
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

  _resetSchedule = () => {
    this._handleValueChange('scheduleDays', '');
    this._handleValueChange('scheduleHours', '');
    this.setState({ elementSelect: -1 });
  };

  _selectScheduleDay = item => {
    this._handleValueChange('scheduleDays', item);
    this._handleValueChange('scheduleHours', '');
    this.setState({ elementSelect: -1 });
  };

  _selectScheduleHours = item => {
    this._handleValueChange('scheduleHours', item);
    this.setState({ elementSelect: item });
  };

  _setButtonSelect = value => {
    const { buttonSelect } = this.state;
    let shippingMethod = '';

    if (parseInt(value) === 0) {
      shippingMethod = Shipping.DELIVERY;
    } else if (parseInt(value) === 1) {
      shippingMethod = Shipping.PICKUP;
    } else if (parseInt(value) === 2) {
      shippingMethod = Shipping.PICKUPPOINTS;
    } else if (parseInt(value) === 3) {
      shippingMethod = Shipping.TAQUILLAS;
    }

    if (buttonSelect !== value) {
      this._handleValueChange('scheduleDays', '');
      this._handleValueChange('scheduleHours', '');
      this._setShippingMethod(shippingMethod);
      this.setState({
        buttonSelect: value,
        elementSelect: -1,
      });
    }
  };

  _setShippingMethod = value => {
    this._handleValueChange('shippingMethod', value);
  };

  _userIsLoading = () => {
    const { accessToken } = this.props;
    return accessToken && accessToken.length > 0;
  };
}

const heightTableCell = Style.TABLE_HEIGHT;
const styles = StyleSheet.create({
  btnDisable: {
    width: 100,
    height: heightTableCell,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: 'black',
    backgroundColor: 'white',
  },
  btnEnable: {
    width: 100,
    height: heightTableCell,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.scheduleGreenDark,
    borderWidth: 0.5,
    borderColor: 'black',
  },
  btnText: {
    textAlign: 'center',
    fontSize: Style.FONT_SIZE,
    fontFamily: Style.FONT_FAMILY,
    color: Color.grayTextTable,
  },
  colorReservate: {
    color: 'white',
  },
  colorBlocked: {
    color: Color.productDescription,
  },
  container: {
    flex: 1,
  },
  containerButtom: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 15,
  },
  containerCalendar: {
    flex: 1,
  },
  containerLoading: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerScrollView: {
    flex: 1,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerSelect: {
    width: 100,
    height: heightTableCell,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: 'black',
    backgroundColor: Color.scheduleGreenLight,
  },
  containerText: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
  },
  head: {
    width: '100%',
    height: heightTableCell,
    backgroundColor: 'white',
  },
  row: {
    flexDirection: 'row',
  },
  table: {
    marginRight: 10,
  },
  text: {
    textAlign: 'center',
    fontSize: Style.FONT_SIZE,
    fontFamily: Style.FONT_FAMILY,
    color: Color.grayTextTable,
  },
  titleText: {
    width: 100,
    height: heightTableCell,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({
  AppReducer,
  CheckoutReducer,
  UserReducer,
  ScheduleReservationReducer,
}) => {
  const { timeScheduleReservation, checkoutNoTimeslotsMessage } = AppReducer;
  const {
    delivery,
    message,
    pickup,
    isLoading,
    scheduleDays,
    scheduleHours,
    deliveryTitle,
    pickupTitle,
    pickupPoints,
    pickupPointsObject,
    pickupPointsShops,
    pickupPointsSelect,
    pickupPointsTitle,
    taquillas,
    taquillasSelect,
  } = ScheduleReservationReducer;
  const { accessToken, postalCode, storeCode } = UserReducer;

  const { dataTaquilla } = CheckoutReducer;
  return {
    timeScheduleReservation,
    checkoutNoTimeslotsMessage,
    delivery,
    message,
    pickup,
    isLoading,
    scheduleDays,
    scheduleHours,
    deliveryTitle,
    pickupTitle,
    pickupPoints,
    pickupPointsObject,
    pickupPointsShops,
    pickupPointsSelect,
    pickupPointsTitle,
    taquillas,
    taquillasSelect,
    accessToken,
    postalCode,
    storeCode,
    dataTaquilla,
  };
};

const mapStateToPropsAction = {
  apiGetScheduleReservation,
  setScheduleSelect,
  setScheduleState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ScheduleReservationTableContainer);
