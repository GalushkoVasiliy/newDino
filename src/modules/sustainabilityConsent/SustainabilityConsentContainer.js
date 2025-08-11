import React, { Component } from 'react';
import {Dimensions, ImageBackground, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';
import moment from 'moment';

//actions
import {apiPutCustomerExtraInfo, setUserExtraInfoState} from '../../services/userExtraInfo/UserExtraInfoActions';
import {setOnboardingState} from '../onboarding/OnboardingActions';

//resources
import {Buttons, Style, Texts} from '../../resources/styles';
import {strings} from '../../resources/locales/i18n';
import Color from '../../resources/values/Color';
import Routing from '../../Routing';

class SustainabilityConsentContainer extends Component {

  componentDidMount() {
    const { onlyDigitalTicket } = this.props;
    if (onlyDigitalTicket) { return Routing.route(Routing.digitalTicket, { type: 'replace' }) }
  }

  render() {
    const { onlyDigitalTicketBackground } = this.props;
    return(
      <ImageBackground
        style={styles.imageBackground}
        source={{ uri: onlyDigitalTicketBackground }}
        resizeMode={'cover'}
      >
        <View style={styles.containerText}>
          <Text style={[Texts.titleBigger, Texts.textColorWhite]}>
            {strings("sustainabilityConsent.title")}
          </Text>
          <Text style={[Texts.textNormal, Texts.textColorWhite]}>
            {strings("sustainabilityConsent.dispenseThePaper")}
          </Text>
          {this.renderButton()}
          <Text style={[Texts.textNormal, Texts.textColorWhite]}>
            {strings("sustainabilityConsent.chooseDigitalTicket")}
          </Text>
        </View>
      </ImageBackground>
    )
  }

  renderButton() {
    const { isLoadingReOrder } = this.props;

    return (
      <View style={styles.containerButtons}>
        <Button
          title={strings('button.wantDigitalTicket')}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButtonLeft] }
          buttonStyle={ [Buttons.buttonPrimary, Buttons.backgroundSecond, styles.button] }
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          color={Color.white}
          onPress={ () => this._onPressButton(true) }
        />
        <Button
          title={!isLoadingReOrder ? strings('button.noThanks') : ''}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButtonRight] }
          buttonStyle={ [Buttons.buttonPrimary, Buttons.backgroundSecond, styles.button] }
          textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
          loading={isLoadingReOrder}
          color={Color.white}
          onPress={!isLoadingReOrder ? () => this._onPressButton(false) : null}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _onPressButton = async(data) => {
    const timeToday = moment().format("DD-MM-YYYY");
    await this._setUserExtraInfoState('onlyDigitalTicket', data);
    this.props.apiPutCustomerExtraInfo({...this.props, hideAlert: true});
    this.props.setOnboardingState({prop: "lastTimeSustainabilityConsent", value: timeToday });
    Routing.route(Routing.digitalTicket, {type: 'replace'})
  };

  _setUserExtraInfoState = async(prop, value) => {
    this.props.setUserExtraInfoState({ prop, value });
  }
}

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  button: {
    marginTop: Style.PADDING_LESS8,
  },
  containerButtons:{
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Style.PADDING_LESS8,
  },
  containerButtonLeft: {
    flex: 0.5,
    justifyContent: 'center',
    paddingRight: Style.PADDING_LESS4
  },
  containerButtonRight: {
    flex: 0.5,
    justifyContent: 'center',
    paddingLeft: Style.PADDING_LESS4
  },
  containerText: {
    flex: 1,
    padding: Style.PADDING_LESS8,
    justifyContent: 'flex-end',
  },
  imageBackground: {
    flex: 1,
    height,
    width,
  },
});

const mapStateToProps = ({ AppReducer, UserReducer, UserExtraInfoReducer }) => {
  const { onlyDigitalTicketBackground } = AppReducer;
  const { accessToken, storeCode } = UserReducer;
  const { isLoading, onlyDigitalTicket } = UserExtraInfoReducer;
  return {
    onlyDigitalTicketBackground,
    accessToken, storeCode,
    isLoading, onlyDigitalTicket
  };
};

const mapStateToPropsAction = {
  apiPutCustomerExtraInfo,
  setOnboardingState,
  setUserExtraInfoState
};

export default connect(mapStateToProps, mapStateToPropsAction)(SustainabilityConsentContainer);
