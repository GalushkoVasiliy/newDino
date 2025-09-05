import React, { Component } from 'react';
import {
  Image,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';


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

  componentDidUpdate(prevProps) {
    console.log('=========================== componentDidUpdate START');
    console.log('prevProps.matched:', prevProps.matched);
    console.log('this.props.matched:', this.props.matched);
    console.log('prevProps.deliveryZones.length:', prevProps.deliveryZones ? prevProps.deliveryZones.length : 'undefined');
    console.log('this.props.deliveryZones.length:', this.props.deliveryZones ? this.props.deliveryZones.length : 'undefined');
    
    // Check if we just received delivery zone data
    if (prevProps.matched !== this.props.matched || 
        prevProps.deliveryZones.length !== this.props.deliveryZones.length) {
      console.log('=========================== Delivery zone data changed, processing...');
      this._processDeliveryZoneData();
    }
  }

  _processDeliveryZoneData = () => {
    console.log('=========================== _processDeliveryZoneData START');
    const { deliveryZones, matched, storeCode, navigationConfig } = this.props;
    
    console.log('Processing with props:');
    console.log('deliveryZones:', deliveryZones);
    console.log('deliveryZones.length:', deliveryZones ? deliveryZones.length : 'undefined');
    console.log('matched:', matched);
    console.log('storeCode:', storeCode);
    
    if (!matched || !deliveryZones || deliveryZones.length === 0) {
      console.log('=========================== No delivery zones or not matched, showing list');
      this.setState({ viewType: ViewType.LIST });
      return;
    }
    
    console.log('=========================== matched = true, auto-selecting store');
    console.log('deliveryZones[0]:', deliveryZones[0]);
    console.log('deliveryZones[0].store_code:', deliveryZones[0]?.store_code);
    console.log('current storeCode:', storeCode);
    console.log('storeCode comparison:', deliveryZones[0]?.store_code !== storeCode && storeCode !== '');
    
    const textCancel =
      navigationConfig && navigationConfig.button_text_cancel
        ? navigationConfig.button_text_cancel
        : strings('deliveryZone.alert.cancel');
    const textOk =
      navigationConfig && navigationConfig.button_text_accept
        ? navigationConfig.button_text_accept
        : strings('deliveryZone.alert.accept');

    if (deliveryZones[0].store_code !== storeCode && storeCode !== '') {
      console.log('=========================== store code changed, showing warning dialog');
      DialogManager.singleAlertTwoButtons(
        this.props.cpChangeWarningTitle,
        this.props.cpChangeWarningMessage,
        textCancel,
        textOk,
        null,
        () => {
          console.log('=========================== user accepted store change, calling _setPostCodeAndCartModifications');
          this._setPostCodeAndCartModifications();
        },
      );
    } else {
      console.log('=========================== store code same or empty, calling _setPostalCode');
      this._setPostalCode();
    }
  };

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
              titleStyle={[
                Buttons.buttonText,
                Texts.textColorPrimary,
                styles.textBold,
              ]}
              loadingStyle={{
                textAlign: 'center',
                width: '100%',
              }}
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
        <View
          style={[
            Buttons.containerButtonAllWidth,
            Forms.width12,
            styles.containerButtonUser,
          ]}>
          <TouchableOpacity
            style={[
              Buttons.buttonWhitePrimaryBorder,
              {
                justifyContent: 'center',
                alignItems: 'center',
              }
            ]}
            onPress={() => this._onPressOtherPostalCode()}>
            <Text
            style={[
              Buttons.buttonText,
              Texts.textColorPrimary,
              styles.textBold,
            ]}>{strings('button.otherPostalCode')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }; 

  /** PRIVATE METHODS **/
  _apiGetDeliveryZone = async () => {
    console.log('=========================== _apiGetDeliveryZone START');
    console.log('props:', this.props);
    
    await this.props.apiGetDeliveryZone(
      this.props,
      (tag, response) => {
        console.log('=========================== _apiGetDeliveryZone ERROR callback');
        console.log('tag:', tag);
        console.log('response:', response);
        this._callBackResponseError(tag, response);
      },
      (tag, response) => {
        console.log('=========================== _apiGetDeliveryZone SUCCESS callback');
        console.log('tag:', tag);
        console.log('response:', response);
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
    console.log('=========================== _callBackResponseSuccess START');
    console.log('tag:', tag);
    console.log('response:', response);
    
    switch (tag) {
      case Tags.GET_DELIVERY_ZONE:
        console.log('=========================== GET_DELIVERY_ZONE case - data will be processed in componentDidUpdate');
        // The actual processing will happen in componentDidUpdate when props are updated
        break;
    }
  };

  async _setPostCodeAndCartModifications() {
    console.log('=========================== _setPostCodeAndCartModifications START');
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
    
    console.log('=========================== _setPostalCode START');
    console.log('deliveryZones:', deliveryZones);
    console.log('onSelectDeliveryZoneEnd:', !!onSelectDeliveryZoneEnd);
    console.log('postalCode:', postalCode);
    console.log('matched:', matched);
    console.log('storeCode:', storeCode);
    
    const storeCodeId = deliveryZones[0].id;
    const storeDescription = deliveryZones[0].description;
    const storeCodeNew = deliveryZones[0].store_code;
    const pickupShopId = deliveryZones[0].pickup_shop_id;
    
    console.log('storeCodeId:', storeCodeId);
    console.log('storeDescription:', storeDescription);
    console.log('storeCodeNew:', storeCodeNew);
    console.log('pickupShopId:', pickupShopId);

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
    console.log('=========================== calling onSelectDeliveryZoneEnd');
    onSelectDeliveryZoneEnd();
  }

  _handleFormSubmit = async () => {
    const { postalCode, onlySelectDeliveryZoneEnd, onSelectDeliveryZoneEnd } =
      this.props;
    Keyboard.dismiss();

    console.log('=========================== _handleFormSubmit START');
    console.log('postalCode:', postalCode);
    console.log('onlySelectDeliveryZoneEnd:', onlySelectDeliveryZoneEnd);
    console.log('onSelectDeliveryZoneEnd:', !!onSelectDeliveryZoneEnd);

    if (onlySelectDeliveryZoneEnd) {
      console.log('=========================== onlySelectDeliveryZoneEnd = true, calling onSelectDeliveryZoneEnd');
      return onSelectDeliveryZoneEnd(postalCode);
    }
    
    console.log('=========================== calling _apiGetDeliveryZone');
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
    console.log('=========================== _setUserPostalCodeInfo START');
    console.log('shopCodeId:', shopCodeId);
    console.log('storeDescription:', storeDescription);
    console.log('storeCodeId:', storeCodeId);
    console.log('storeCode:', storeCode);
    console.log('storeCodeNew:', storeCodeNew);
    console.log('postalCode:', postalCode);
    console.log('pickupShopId:', pickupShopId);
    console.log('matched:', matched);
    
    this._setUserDataProps('shopCodeId', shopCodeId);
    this._setUserDataProps('storeDescription', storeDescription);
    this._setUserDataProps('storeCodeId', storeCodeId);
    this._setUserDataProps('oldStoreCode', storeCode);
    this._setUserDataProps('storeCode', storeCodeNew);
    this._setUserDataProps('postalCode', postalCode);
    this._setUserDataProps('matched', matched);
    this._setUserExtraInfoDataProps('defaultPickupShop', pickupShopId);
    
    console.log('=========================== _setUserPostalCodeInfo END');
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
  console.log('=========================== mapStateToProps DEBUG ===');
  console.log('PostalCodeReducer:', PostalCodeReducer);
  
  const {
    deliveryZoneSelected,
    deliveryZones,
    matched,
    postalCode,
    shops,
    error,
    isLoading,
  } = PostalCodeReducer;
  
  console.log('Extracted from PostalCodeReducer:');
  console.log('deliveryZones:', deliveryZones);
  console.log('deliveryZones.length:', deliveryZones ? deliveryZones.length : 'undefined');
  console.log('matched:', matched);
  
  const { accessToken, storeCode, oldStoreCode } = UserReducer;
  const { isLoadingSopladera } = SopladeraReducer;
  const {
    sopladeraPostcodeMessage,
    cpChangeWarningMessage,
    cpChangeWarningTitle,
    navigationConfig,
  } = AppReducer;

  const result = {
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
  
  console.log('mapStateToProps result:', result);
  console.log('=========================== mapStateToProps END ===');
  
  return result;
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
