import React, { Component } from 'react';
import {
  AppState,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';

import { checkNotifications, openSettings } from 'react-native-permissions';

// Actions
import {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoState,
} from 'services/userExtraInfo/UserExtraInfoActions';

// Components
import { CheckBoxItem, LinkLegalBySeparator, Loading } from 'components';

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { LinkLegalSeparator } from 'services/app/AppTypes';
import {
  getRGPDAdvertisingText,
  getRGPDAdvertisingTitle,
  getRGPDAdvertisingUrl,
  getRGPDAnalyticalText,
  getRGPDAnalyticalTitle,
  getRGPDAnalyticalUrl,
  getRGPDFunctionalityText,
  getRGPDFunctionalityTitle,
  getRGPDFunctionalityUrl,
  getRGPDTechnicalText,
  getRGPDTechnicalTitle,
  getRGPDTechnicalUrl,
} from 'services/app/manager/AppManager';
import { getAsset } from 'resources/assets/assets';
import { setConsentModeState } from 'services/consentMode/ConsentModeActions';

const PropType = Object.freeze({
  ACCEPT_ANALYSIS: 'acceptAnalysis',
  ACCEPT_LOCATION: 'acceptLocation',
  ACCEPT_WIFI: 'acceptWifi',
  NEWSLETTERS: 'newsletters',
  NOTIFICATIONS: 'notifications',
  ONLY_DIGITAL_TICKET: 'onlyDigitalTicket',
});

class NotificationsContainer extends Component {
  state = {
    assets: getAsset(),
    enableNotifications: false,
    expanded: {
      acceptFunctionality: false,
      acceptAdvertising: false,
      acceptTechnical: false,
      acceptAnalytical: false,
    },
    active: {
      acceptFunctionality: true,
      acceptAdvertising: false,
      acceptTechnical: false,
      acceptAnalytical: false,
    },
  };

  componentDidMount() {
    this._apiGetCustomerExtraInfo();
    this._checkNotifications();
    AppState.addEventListener('change', this._handleAppStateChange);

    const {
      acceptFunctionality,
      acceptAdvertising,
      acceptTechnical,
      acceptAnalytical,
    } = this.props;

    this.setState({
      active: {
        acceptFunctionality: acceptFunctionality,
        acceptAdvertising: acceptAdvertising,
        acceptTechnical: acceptTechnical,
        acceptAnalytical: acceptAnalytical,
      },
    });
  }

  componentWillUnmount() {
    this._apiGetCustomerExtraInfo();
    AppState.removeEventListener('change', this._handleAppStateChange);
  }

  _handleAppStateChange = nextAppState => {
    if (nextAppState === 'active') {
      this._checkNotifications();
    }
  };

  render() {
    const { preferences, isLoading } = this.props;

    const data = [
      {
        id: 1,
        text:
          preferences && preferences.newsletter_text
            ? preferences.newsletter_text
            : strings('notifications.switchNewsletters'),
        option: PropType.NEWSLETTERS,
      },
      {
        id: 2,
        text:
          preferences && preferences.push_text
            ? preferences.push_text
            : strings('notifications.switchNotifications'),
        option: PropType.NOTIFICATIONS,
      },
      {
        id: 3,
        text:
          preferences && preferences.ticket_text
            ? preferences.ticket_text
            : strings('digitalTicket.textTicketDigital'),
        option: PropType.ONLY_DIGITAL_TICKET,
      },
      {
        id: 4,
        text:
          preferences && preferences.analysis_text
            ? preferences.analysis_text
            : strings('notifications.acceptAnalysis'),
        option: PropType.ACCEPT_ANALYSIS,
      },
      {
        id: 6,
        text:
          preferences && preferences.location_text
            ? preferences.location_text
            : strings('notifications.acceptLocation'),
        option: PropType.ACCEPT_LOCATION,
      },
      {
        id: 8,
        text:
          preferences && preferences.wifi_text
            ? preferences.wifi_text
            : strings('notifications.acceptWifi'),
        option: PropType.ACCEPT_WIFI,
      },
    ];

    return (
      <View style={styles.container}>
        <FlatList
          contentContainerStyle={styles.containerFlatList}
          data={data}
          extraData={this.props}
          bounces={false}
          // refreshing={isLoading}
          // onRefresh={this._onFlatListRefresh}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => this._renderItem(item)}
        />

        {/* Button */}
        <View style={styles.containerButton}>
          <Button
            title={!isLoading ? strings('button.save') : ''}
            containerViewStyle={[
              Buttons.containerButtonAllWidth,
              Forms.width12,
            ]}
            buttonStyle={[Buttons.buttonPrimary, styles.button]}
            textStyle={[Buttons.buttonText, Texts.textColorWhite]}
            color={Color.white}
            loading={isLoading}
            titleStyle={{
              textAlign: 'center',
              width: '100%',
            }}
            loadingStyle={{
              width: '100%',
              textAlign: 'center',
          }}
            onPress={!isLoading ? () => this._apiPutCustomerExtraInfo() : null}
            // disabled={ isLoading }
          />
        </View>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCustomerExtraInfo = () => {
    this.props.apiGetCustomerExtraInfo(this.props);
  };

  _apiPutCustomerExtraInfo = () => {
    this.props.apiPutCustomerExtraInfo(this.props);

    this.props.setConsentModeState({
      prop: 'acceptAdvertising',
      value: this.state.active.acceptAdvertising,
    });

    this.props.setConsentModeState({
      prop: 'acceptTechnical',
      value: this.state.active.acceptTechnical,
    });

    this.props.setConsentModeState({
      prop: 'acceptTechnical',
      value: this.state.active.acceptAnalytical,
    });
  };

  _checkNotifications = () => {
    checkNotifications()
      .then(({ status, settings }) => {
        if (status === 'granted') {
          this.setState({ enableNotifications: true });
        } else {
          this.setState({ enableNotifications: false });
        }
      })
      .catch(error => {
        console.log('error', error);
      });
  };

  _getValueFromOption = option => {
    const {
      acceptAnalysis,
      acceptLocation,
      acceptWifi,
      newsletters,
      notifications,
      onlyDigitalTicket,
      offers,
    } = this.props;
    const { enableNotifications } = this.state;

    switch (option) {
      case PropType.ACCEPT_ANALYSIS:
        return acceptAnalysis;
      case PropType.ACCEPT_LOCATION:
        return acceptLocation;
      case PropType.ACCEPT_WIFI:
        return acceptWifi;
      case PropType.NEWSLETTERS:
        return newsletters;
      case PropType.NOTIFICATIONS:
        return enableNotifications && notifications;
      case PropType.ONLY_DIGITAL_TICKET:
        return onlyDigitalTicket;
      default:
        return;
    }
  };

  _handleValueChange = async (prop, value) => {
    await this.props.setUserExtraInfoState({ prop, value });
    //this._apiPutCustomerExtraInfo();
  };

  _onFlatListRefresh = () => {
    this._apiGetCustomerExtraInfo();
    this._checkNotifications();
  };

  _renderItem = item => {
    const text = item.text;
    const option = item.option;
    const value = this._getValueFromOption(option);

    return (
      <CheckBoxItem
        containerStyle={styles.containerOptionCheck}
        textStyle={[Forms.checkBoxText, Forms.checkBoxNormalText]}
        text={text}
        value={value}
        onPress={() => this._handleValueChange(option, !value)}
      />
    );
  };

  _renderItemConsentMode(
    keyExpanded,
    expanded,
    legalText,
    legalLink,
    message,
    value,
  ) {
    const { assets } = this.state;
    return (
      <View
        style={{
          flex: 1,
        }}>
        <View
          style={{
            flexDirection: 'row',
          }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              flexDirection: 'row',
            }}>
            <CheckBoxItem
              disabled={keyExpanded === 'acceptFunctionality'}
              containerStyleCheckBox={{
                justifyContent: 'center',
              }}
              containerStyle={styles.containerOptionCheck}
              textStyle={[Forms.checkBoxText, Forms.checkBoxNormalText]}
              text={
                <View style={{ flex: 1 }}>
                  <LinkLegalBySeparator
                    textStyle={[
                      Texts.textNormal,
                      styles.textLegal,
                      { marginTop: 0 },
                    ]}
                    legalText={legalText}
                    separatorStart={LinkLegalSeparator.START}
                    separatorEnd={LinkLegalSeparator.END}
                    onPressLink={() => this._onPressLegal(legalLink)}
                  />
                </View>
              }
              value={value}
              onPress={() => {
                if (keyExpanded === 'acceptFunctionality') {
                  return;
                }
                this.setState({
                  active: { ...this.state.active, [keyExpanded]: !value },
                });
              }}
            />
          </View>
          <TouchableOpacity
            onPress={() => this._onPressSetExpanded(keyExpanded, !expanded)}
            style={{
              marginHorizontal: Style.PADDING_LESS5,
            }}>
            <Image
              source={expanded ? assets['arrow-down'] : assets['arrow-up']}
              style={[styles.imageIcon]}
              resizeMode="center"
            />
          </TouchableOpacity>
        </View>

        <View>
          {expanded ? (
            <Text style={[Texts.textNormal, Texts.alignJustify]}>
              {message}
            </Text>
          ) : (
            <></>
          )}
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  button: {
    marginTop: 0,
  },
  container: {
    flex: 1,
  },
  containerButton: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingVertical: Style.PADDING,
  },
  containerFlatList: {
    paddingVertical: Style.PADDING_LESS5,
  },
  containerOptionCheck: {
    flex: 1,
    width: '100%',
    paddingHorizontal: Style.PADDING,
    paddingTop: Style.PADDING_LESS5,
  },
});

const mapStateToProps = ({ AppReducer, UserExtraInfoReducer, UserReducer }) => {
  const { preferences, rgpdInfo } = AppReducer;
  const {
    acceptAnalysis,
    acceptLocation,
    acceptWifi,
    newsletters,
    notifications,
    offers,
    onlyDigitalTicket,
    isLoading,
  } = UserExtraInfoReducer;

  const { accessToken, storeCode } = UserReducer;

  return {
    preferences,
    acceptAnalysis,
    acceptLocation,
    acceptWifi,
    newsletters,
    notifications,
    offers,
    onlyDigitalTicket,
    isLoading,
    accessToken,
    storeCode,
    rgpdInfo,
  };
};

const mapStateToPropsActions = {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoState,
  setConsentModeState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsActions,
)(NotificationsContainer);
