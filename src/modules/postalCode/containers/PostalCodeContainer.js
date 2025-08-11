import React, { Component } from 'react';
import {
  Image,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from 'react-native-elements';

// Actions
import {
  apiGetDeliveryZone,
  apiPostDeliveryZone,
  clearDataPostalCode,
  setPostalCodeState,
} from 'modules/postalCode/PostalCodeActions';
import { setUserDataProps } from 'services/user/UserAction';

// Components
import PostalCodeForm from 'modules/postalCode/components/PostalCodeForm';

// Containers
import PostalCodeShopsContainer from 'modules/postalCode/containers/PostalCodeShopsContainer';

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { localAssets } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';

// Services
import { setUserExtraInfoState } from 'services/userExtraInfo/UserExtraInfoActions';
import { apiCartModifications } from 'services/cartModifications/CartModificationsActions';
import Tags from 'services/api/Tags';
import { apiGetGlobalConfig } from '../../../services/app/AppActions';
import Routing from '../../../Routing';
import DinitosByShop from './DinitosByShop';
import { DinoSpacer } from '../../../components';
import { ComponentContainer } from '../components/ComponentContainer';

const ViewType = {
  FORM: 'FORM',
  LIST: 'LIST',
};

class PostalCodeContainer extends Component {
  state = {
    viewType: ViewType.FORM,
  };

  componentDidMount() {
    this.props.clearDataPostalCode();
  }

  componentWillUnmount() {
    this.props.clearDataPostalCode();
  }

  render() {
    const { containerStyle } = this.props;
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.container, containerStyle]}>
          {this.renderView()}
        </View>
      </SafeAreaView>
    );
  }

  renderView = () => {
    // Delivery Zones
    if (this.state.viewType === ViewType.LIST) {
      return this.renderZones();
    }

    // Form
    return this.renderForm();
  };

  renderForm = () => {
    const {
      error,
      isLoading,
      isLoadingApp,
      postalCode,
      showLoginButton,
      isLoadingSopladera,
      accessToken,
    } = this.props;
    return (
      <View>
        <PostalCodeForm
          postalCodeValue={postalCode}
          error={error}
          isLoading={isLoading || isLoadingApp || isLoadingSopladera}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          translation={this._loadFormTranslation()}
        />
        {this._renderOnAccessToken()}
        {showLoginButton ||
          (!accessToken && (
            <Button
              title={
                showLoginButton
                  ? strings('button.userWithAccount')
                  : !accessToken && strings('title.login')
              }
              containerViewStyle={[
                Buttons.containerButtonAllWidth,
                Forms.width12,
                styles.containerButtonUser,
              ]}
              buttonStyle={Buttons.buttonWhitePrimaryBorder}
              textStyle={[
                Buttons.buttonText,
                Texts.textColorPrimary,
                styles.textBold,
              ]}
              color={Color.primary}
              onPress={this._onPressInitApp}
            />
          ))}
      </View>
    );
  };

  renderZones = () => {
    const { onSelectDeliveryZoneEnd } = this.props;
    return (
      <View style={styles.containerZones}>
        <PostalCodeShopsContainer
          onSelectDeliveryZoneEnd={onSelectDeliveryZoneEnd}
        />
        <Button
          title={strings('button.otherPostalCode')}
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            Forms.width12,
            styles.containerButtonUser,
          ]}
          buttonStyle={Buttons.buttonWhitePrimaryBorder}
          textStyle={[
            Buttons.buttonText,
            Texts.textColorPrimary,
            styles.textBold,
          ]}
          color={Color.primary}
          onPress={() => this._onPressOtherPostalCode()}
        />
      </View>
    );
  };

  /** PRIVATE METHODS **/
  _apiGetDeliveryZone = async () => {
    await this.props.apiGetDeliveryZone(
      this.props,
      (tag, response) => {
        this._callBackResponseError(tag, response);
      },
      (tag, response) => {
        this._callBackResponseSuccess(tag, response);
      },
    );
  };

  _apiPostDeliveryZone = () => {
    const { accessToken } = this.props;
    if (accessToken) {
      this.props.apiPostDeliveryZone();
    }
  };

  _apiCartModifications = () => {
    const { accessToken } = this.props;
    if (accessToken) {
      return this.props.apiCartModifications(true);
    }
    this.props.apiGetGlobalConfig();
  };

  _callBackResponseError = (tag, response) => {
    switch (tag) {
      case Tags.GET_DELIVERY_ZONE:
        DialogManager.singleAlert(strings('error.server400'));
        break;
    }
  };

  _callBackResponseSuccess = (tag, response) => {
    const { cpChangeWarningMessage, cpChangeWarningTitle } = this.props;
    switch (tag) {
      case Tags.GET_DELIVERY_ZONE:
        const { deliveryZones, matched, storeCode, navigationConfig } =
          this.props;

        const textCancel =
          navigationConfig && navigationConfig.button_text_cancel
            ? navigationConfig.button_text_cancel
            : strings('deliveryZone.alert.cancel');
        const textOk =
          navigationConfig && navigationConfig.button_text_accept
            ? navigationConfig.button_text_accept
            : strings('deliveryZone.alert.accept');

        // There is delivery for that Postal Code => Get the store_code of the only item in the list.
        if (matched) {
          if (deliveryZones[0].store_code !== storeCode && storeCode !== '') {
            DialogManager.singleAlertTwoButtons(
              cpChangeWarningTitle,
              cpChangeWarningMessage,
              textCancel,
              textOk,
              null,
              () => {
                this._setPostCodeAndCartModifications();
              },
            );
          } else {
            this._setPostalCode();
          }
          return;
        }
        // There isn't delivery for that Postal Code => Show Delivery Zones list to select one.
        this.setState({ viewType: ViewType.LIST });
        break;
    }
  };

  async _setPostCodeAndCartModifications() {
    await this._setPostalCode();
    this._apiCartModifications();
  }

  async _setPostalCode() {
    const {
      deliveryZones,
      onSelectDeliveryZoneEnd,
      postalCode,
      matched,
      storeCode,
    } = this.props;
    const storeCodeId = deliveryZones[0].id;
    const storeDescription = deliveryZones[0].description;
    const storeCodeNew = deliveryZones[0].store_code;
    const pickupShopId = deliveryZones[0].pickup_shop_id;

    this._setUserPostalCodeInfo(
      '',
      storeDescription,
      storeCodeId,
      storeCode,
      storeCodeNew,
      postalCode,
      pickupShopId,
      matched,
    );
    this._apiPostDeliveryZone();
    onSelectDeliveryZoneEnd();
  }

  _handleFormSubmit = async () => {
    const { postalCode, onlySelectDeliveryZoneEnd, onSelectDeliveryZoneEnd } =
      this.props;
    Keyboard.dismiss();

    if (onlySelectDeliveryZoneEnd) {
      return onSelectDeliveryZoneEnd(postalCode);
    }
    this._apiGetDeliveryZone();
  };

  _handleValueChange = (prop, value) => {
    this.props.setPostalCodeState({ prop, value });
  };

  _loadFormTranslation() {
    const { isSopladera, sopladeraPostcodeMessage } = this.props;
    return {
      // deliveryZonePlaceholder: strings('placeholder.deliveryZone'),
      postalCodePlaceholder: strings('placeholder.postalCode'),
      sendButton: strings('button.startShopping'),
      instructions: isSopladera
        ? sopladeraPostcodeMessage
        : strings('deliveryZone.instructions'),
      title: strings('title.introduceYourPostalCode'),
      welcome: strings('title.welcome'),
    };
  }

  _onPressInitApp = () => {
    const { onPressLogin, showLoginButton, accessToken } = this.props;
    if (showLoginButton && onPressLogin) {
      onPressLogin();
      return;
    }
    if (!accessToken) {
      Routing.route(Routing.authScene);
    }
  };

  _onPressOtherPostalCode = () => {
    this.setState({ viewType: ViewType.FORM });
  };

  _renderLogo = () => {
    return (
      <Image
        style={styles.imageLogo}
        source={localAssets.imgLogo}
        resizeMode={'contain'}
      />
    );
  };

  _renderOnAccessToken = () => {
    const { accessToken } = this.props;
    return accessToken ? (
      <ComponentContainer>
        <DinoSpacer size={1.5} border borderSize={2} />
        <DinoSpacer />
        <DinitosByShop />
      </ComponentContainer>
    ) : (
      <ComponentContainer>
        <DinoSpacer size={2} />
        <Text style={styles.textLogginAction}>
          {strings('login.loginFromPostalCode')}
        </Text>
      </ComponentContainer>
    );
  };

  _setUserPostalCodeInfo = (
    shopCodeId,
    storeDescription,
    storeCodeId,
    storeCode,
    storeCodeNew,
    postalCode,
    pickupShopId,
    matched,
  ) => {
    this._setUserDataProps('shopCodeId', shopCodeId);
    this._setUserDataProps('storeDescription', storeDescription);
    this._setUserDataProps('storeCodeId', storeCodeId);
    this._setUserDataProps('oldStoreCode', storeCode);
    this._setUserDataProps('storeCode', storeCodeNew);
    this._setUserDataProps('postalCode', postalCode);
    this._setUserDataProps('matched', matched);
    this._setUserExtraInfoDataProps('defaultPickupShop', pickupShopId);
  };

  _setUserDataProps = (prop, value) => {
    this.props.setUserDataProps({ prop, value });
  };

  _setUserExtraInfoDataProps = (prop, value) => {
    this.props.setUserExtraInfoState({ prop, value });
  };
}

PostalCodeContainer.defaultProps = {
  showLoginButton: true,
};

const itemHeight = 40;
const iconSize = itemHeight;
const styles = StyleSheet.create({
  buttonOtherPostalCode: {
    marginTop: Style.PADDING * 3,
  },
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  containerButtonUser: {
    alignSelf: 'center',
  },
  containerItem: {
    flex: 1,
    flexDirection: 'row',
    height: itemHeight,
    alignItems: 'center',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerZones: {
    alignItems: 'center',
  },
  icon: {
    width: iconSize / 1.5,
    height: iconSize / 1.5,
    marginRight: 10,
  },
  imageLogo: {
    alignSelf: 'center',
    marginBottom: Style.PADDING,
  },
  instructions: {
    marginBottom: Style.PADDING * 3,
  },
  textBold: {
    fontWeight: 'bold',
  },
  textLogginAction: {
    ...Texts.textColorGray,
    fontSize: Style.FONT_SIZE,
    textAlign: 'center',
  },
});

const mapStateToProps = ({
  AppReducer,
  PostalCodeReducer,
  UserReducer,
  SopladeraReducer,
}) => {
  const {
    deliveryZoneSelected,
    deliveryZones,
    matched,
    postalCode,
    shops,
    error,
    isLoading,
  } = PostalCodeReducer;
  const { accessToken, storeCode, oldStoreCode } = UserReducer;
  const { isLoadingSopladera } = SopladeraReducer;
  const {
    sopladeraPostcodeMessage,
    cpChangeWarningMessage,
    cpChangeWarningTitle,
    navigationConfig,
  } = AppReducer;

  return {
    deliveryZoneSelected,
    deliveryZones,
    error,
    isLoading,
    matched,
    postalCode,
    shops,
    accessToken,
    storeCode,
    oldStoreCode,
    isLoadingApp: AppReducer.isLoading,
    isLoadingSopladera,
    sopladeraPostcodeMessage,
    cpChangeWarningMessage,
    cpChangeWarningTitle,
    navigationConfig,
  };
};

const mapStateToPropsAction = {
  apiCartModifications,
  apiGetDeliveryZone,
  apiGetGlobalConfig,
  apiPostDeliveryZone,
  clearDataPostalCode,
  setPostalCodeState,
  setUserDataProps,
  setUserExtraInfoState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(PostalCodeContainer);
