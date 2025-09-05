import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet, ScrollView,
} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';

// Actions
import {
  setUserDataProps,
  setUserStoreCode
} from '../../../services/user/UserAction';
import {
  apiPutCustomerExtraInfo,
  setUserExtraInfoState
} from '../../../services/userExtraInfo/UserExtraInfoActions';

// Components
import {AsyncImage} from '../../../components';
import ImageAndDescription from '../components/ImageAndDescription';

// Managers
import DialogManager from '../../../utils/managers/DialogManager';

// Resources
import {getAsset, localAssets} from '@assets/assets';
import {strings} from '../../../resources/locales/i18n';
import {Buttons, Style, Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';

// Services
import {apiCartModifications} from '../../../services/cartModifications/CartModificationsActions';
import MapView, {Marker} from "react-native-maps";
import Routing from '../../../Routing';
import {ShopManager} from '../managers/ManagerShop';
import FastPassAffluenceContainer from '../../fastPass/containers/FastPassAffluenceContainer';


class ShopContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      assets: getAsset(),
    };
  }

  render(){
    const { shopSelect } = this.props;
    const {
      address,
      city,
      telephone,
      postcode,
      hours,
      name,
      other_services,
      special_services,
      store_type,
      image,
    } = shopSelect;

    const { assets } = this.state;

    const addressComplete = `${address}, ${postcode}, ${city}`;
    return(
      <ScrollView
        style={styles.container}
        scrollIndicatorInsets={{ top: 1, bottom: 1 }}
        contentInsetAdjustmentBehavior="always"
      >
        {this.renderImage(image)}
        <View style={{flex: 1}}>
          {this.renderTitle(name)}
          {this.renderImageAndText(assets.clock, addressComplete)}
          {this.renderImageAndText(assets['location-pin'], hours)}
          {this.renderImageAndText(assets.phone, telephone)}
          {this.renderTitleAndDescription(addressComplete, store_type, other_services, special_services,)}
          {/*this.renderButtonAffluence()*/}
          {this.renderMap()}
        </View>
      </ScrollView>
    )
  }

  renderButton(){
    const { shopSelect, defaultPickupShop } = this.props;
    const thisIsMyShop = defaultPickupShop === shopSelect.id;

    if (shopSelect.can_order){
      return (
        <Button
          title={ thisIsMyShop ?  strings('button.buyingForThisStore') : strings('button.buyForThisStore')}
          containerViewStyle={[Buttons.containerButtonAllWidth, {marginBottom: Style.PADDING} ]}
          buttonStyle={Buttons.buttonWhitePrimaryBorder}
          textStyle={[Buttons.buttonText, Texts.textColorPrimary]}
          disabled={thisIsMyShop}
          disabledStyle={ Buttons.buttonGrayGrayBorder}
          disabledTextStyle={Texts.textColorGray}
          onPress={() => this._showAlert(shopSelect)}
        />
      )
    }
  }

  renderButtonAffluence() {
    const { shopSelect } = this.props;
    const hasAffluence = ShopManager.getHasAffluenceInfo(shopSelect)

    if(!hasAffluence){
      return (<View/>)
    }
    return (
      <Button
        title={strings('title.affluence')}
        containerViewStyle={[Buttons.containerButtonAllWidth, {marginBottom: Style.PADDING_LESS3} ]}
        buttonStyle={[Buttons.buttonPrimary, {marginBottom:0}]}
        textStyle={[Buttons.buttonText, Texts.textColorWhite]}
        onPress={ () => this._onPressButtonAffluence() }
      />
    )
  }

  renderImageAndText(image, description) {

    if (!description){
      return ;
    }
    return(
      <ImageAndDescription
        image={image}
        imageSize={iconSize}
        description={description}
      />
    )
  }

  renderMarket = (marker) => {

    if (marker.latitude !=="0" && marker.longitude !=="0"){
      return(
        <Marker
          onPress={() => null}
          image={localAssets.icMarker}
          coordinate={{
            latitude: parseFloat(marker.latitude),
            longitude: parseFloat(marker.longitude),
          }}
        >
        </Marker>
      )
    }
    return <View/>
  };

  renderMap(){
    const { shopSelect } = this.props;

    if (shopSelect.latitude !=="0" && shopSelect.longitude !=="0" ) {
      const region = {
        latitude: parseFloat(shopSelect.latitude),
        longitude: parseFloat(shopSelect.longitude),
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };

      return(
        <View style={styles.containerMaps}>
          <MapView
            initialRegion={region}
            region={region}
            style={styles.map}
            toolbarEnabled={false}
            showsMyLocationButton={false}
            showsScale={true}
            zoomEnabled
            zoomTapEnabled
            zoomControlEnabled
          >
            {this.renderMarket(shopSelect) }
          </MapView>
        </View>
      )
    }
    return <View/>
  }

  renderTitle(title) {
    return(
      <View style={styles.containerTitle}>
        <Text style={[Texts.title, {color: Color.primary}]}>{title}</Text>
      </View>
    )
  }

  renderTitleAndDescription(address, teach, otherServices, specialServices ){
    return(
      <View>
        {otherServices ?
          <View style={styles.containerText}>
            <Text style={[Texts.textNormal, styles.textHeader]}>
              {strings('shop.otherServices')}
            </Text>

            <Text style={[Texts.textNormal, styles.textDescription]}>
              {otherServices}
            </Text>
          </View>
          :
          <View/>
        }

        {specialServices ?
        <View style={styles.containerText}>
          <Text style={[Texts.textNormal, styles.textHeader]}>
            {strings('shop.specialServices')}
          </Text>

          <Text style={[Texts.textNormal, styles.textDescription]}>
            {specialServices}
          </Text>
        </View>
          :
          <View/>
        }
      </View>
    )
  }

  renderImage(image){
    console.log('this.props this.props: ', this.props);
    const { imagesBaseHost, imagesPaths } = this.props;
    const { shops } = imagesPaths;
    if(image.substring(1, image.length)){
      return(
        <View style={styles.containerImage}>
          <AsyncImage
            source={{ uri: `${imagesBaseHost}${shops}${image}` }}
            resizeMode={'contain'}
            style={styles.image}
            placeholderColor={Color.white}
            placeholderImage={localAssets.imgPlaceholder}
          />
        </View>
      )
    }
    return (<View/>)
  }

  /** PRIVATE METHODS **/
  _apiCartModifications = () => {
    const { accessToken } = this.props;
    if (accessToken) {
      this.props.apiCartModifications(true);
    }
  };

  _showAlert = (shopSelect,) => {
    const { storeCode }= this.props;

    if (shopSelect.store_code !== storeCode) {
      DialogManager.singleAlertTwoButtons(
        strings('shop.alert.title'),
        strings('shop.alert.body'),
        strings('button.cancel'),
        strings('button.accept'),
        null,
        () => this._setPostCodeAndCartModifications(shopSelect)
      )
    } else {
      this._apiPutCustomerExtraInfo(shopSelect)
    }
  };

  async _setPostCodeAndCartModifications (shopSelect) {
    await this._apiPutCustomerExtraInfo(shopSelect);
    await this._apiCartModifications();
  }

  async _apiPutCustomerExtraInfo(shopSelect) {
    const { storeCode } = this.props;
    await this.props.setUserExtraInfoState({
      prop: 'defaultPickupShop',
      value: shopSelect.id
    });

    if (this._userIsLoading()) {
      await this.props.apiPutCustomerExtraInfo(this.props);
    }
    await this._setUserDataProps( 'postalCode', shopSelect.postcode);
    await this._setUserDataProps( 'oldStoreCode', storeCode);
    await this._setUserDataProps( 'storeCode', shopSelect.store_code);
    await this._setUserDataProps( 'storeCodeId', shopSelect.id);
    await this._setUserDataProps( 'matched', false);
  };

  _setUserDataProps = (prop, value) => {
    this.props.setUserDataProps({ prop, value });
  };

  _onPressButtonAffluence = () =>{
    Routing.route(Routing.fastPassAffluence)
  }

  _userIsLoading(){
    const { accessToken } = this.props;
    return (accessToken && accessToken.length > 0);
  }
}

const icon = 54;
const iconSize = icon / 3;
const styles = StyleSheet.create({
  container:{
    flex: 1,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    backgroundColor: Color.white,
  },
  containerImage:{
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: Style.PADDING,
    borderRadius: 10
  },
  containerImageAndText:{
    paddingTop: Style.PADDING,
    marginBottom: 0,
    flexDirection: 'row',
  },
  containerMaps: {
    height: 350,
    width: '100%',
    alignItems: 'center',
  },
  containerText: {
    paddingTop: Style.PADDING
  },
  textHeader:{
    fontWeight: '900',
    color: Color.secondText
  },
  textDescription:{
    fontWeight: 'normal',
    color: Color.secondText,
  },
  iconImage:{
    height: 30,
    width: 30
  },
  image:{
    borderRadius: 10,
    height: 250,
    width: '100%',
  },
  map: {
    position: 'absolute',
    top: Style.PADDING,
    left: 0,
    right: 0,
    bottom: Style.PADDING,
    borderRadius: 5,
  },
});

const mapStateToProps = ({ AppReducer, UserReducer, UserExtraInfoReducer, ShopReducer }) => {
  const { imagesBaseHost, imagesPaths } = AppReducer;
  const { accessToken, storeCode } = UserReducer;
  const { defaultPickupShop } = UserExtraInfoReducer;
  const { shopSelect } = ShopReducer;
  return {
    imagesBaseHost, imagesPaths,
    accessToken, storeCode,
    defaultPickupShop,
    shopSelect
  };
};

const mapStateToPropsAction = {
  apiCartModifications,
  apiPutCustomerExtraInfo,
  setUserExtraInfoState,
  setUserStoreCode,
  setUserDataProps
};

export default connect(mapStateToProps, mapStateToPropsAction) (ShopContainer);
