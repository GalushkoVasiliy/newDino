import React, {Component} from 'react';
import {StyleSheet, View, Text, TouchableOpacity, Image, SafeAreaView} from 'react-native';
import { connect } from 'react-redux';
import WebView from 'react-native-webview';

// Actions
import {apiGetFastPassAffluence, clearFastPass} from '../actions/FastPassActions';

// Resources
import {Buttons, Style, Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import {localAssets} from '../../../resources/assets/assets';
import {strings} from '../../../resources/locales/i18n';
import Routing from '../../../Routing';
import {Loading} from '../../../components';
import ShopHomeTop from '../../shopHome/components/ShopHomeTop';
import {Button} from 'react-native-elements';


class FastPassAffluenceContainer extends Component {

  async componentDidMount() {
    await this._clearFastPass()
    await this._apiGetFastPassAffluence()
  }

  render() {
    return (
      <SafeAreaView style={{ flex:1 }}>
        {this.renderContent()}
      </SafeAreaView>
    )
  }

  renderContent() {
    const { isLoadingFastPassAffluence, loadOtherShop } = this.props
    if (isLoadingFastPassAffluence) {
      return (
        <View style={styles.container}>
          <Loading transparent={true} visible={true} />
        </View>
      )
    }

    if (loadOtherShop){
      return (
        <View style={{flex: 1}}>
          <View style={styles.container}>
            {this.renderGraph()}
            {this.renderInfoRealTime()}
          </View>
        </View>
      )
    }

    return (
      <View style={{flex: 1}}>
        {this.renderShop()}
        <View style={styles.container}>
          {this.renderGraph()}
          {this.renderInfoRealTime()}
          {/*{this.renderInfoPeople()}*/}
          {this.renderButton()}
        </View>
      </View>
    )
  }

  renderButton() {
    return (
      <View style={{width: '100%', padding: Style.PADDING}}>
        <Button
          title={strings("fastPass.seeAffluenceAnotherStore")}
          containerViewStyle={[Buttons.containerButtonAllWidth]}
          buttonStyle={[Buttons.buttonPrimary, Buttons.backgroundSecond]}
          textStyle={[styles.buttonText]}
          onPress={() => { Routing.route(Routing.fastPassShop)}}
        />
      </View>
    );
    /*
    return(
      <View style={styles.containerButton} >
        <TouchableOpacity
          style={[Buttons.buttonPrimary, styles.button ]} onPress={() => this._onPressButton()} >
        <Image
            style={styles.imageFastPass}
            source={localAssets.icFastPass}
            resizeMode={'contain'}
          />
          <Text style={[Buttons.buttonText, Texts.textColorWhite, {margin: 0} ]}>{strings("button.requestFastPass")}</Text>
        </TouchableOpacity>
      </View>
    )*/
  }

  renderGraph() {
    const { fastPass, shop, otherShop, loadOtherShop } = this.props
    const { graphic_url } = fastPass
    let shopLoadInfo = shop

    if (loadOtherShop){
      shopLoadInfo = otherShop;
    }

    const { store_code } = shopLoadInfo

    return(
      <View style={styles.containerGraph}>
        <WebView
          startInLoadingState={true}
          source={{uri: graphic_url+store_code }}
          scrollEnabled={false}
          originWhitelist={['https://*', 'git://*']}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    )
}

  renderShop(){
    const { shop, userIsLocalized } = this.props;
    const shopName = shop && shop.name ? shop.name : "";

    return(
      <View style={[styles.containerTop]}>
        <ShopHomeTop
          shopName={shopName}
          isNotification={userIsLocalized}
          onPress={this._onPressChangeShop}
        />
      </View>
    )
  }

  renderInfoRealTime() {
    const { affluenceMessage } = this.props
    return(
      <View style={styles.containerInfoRealTime}>
        <View style={[Buttons.buttonWhitePrimaryBorderSmall]}>
          <Text style={[Buttons.buttonText, Texts.textColorPrimary ]} >{strings("fastPass.realTime")}</Text>
        </View>
        <Text style={[Texts.textNormal, {marginTop: Style.PADDING_LESS8}]}>{affluenceMessage}</Text>
      </View>
    )
  }

  renderInfoPeople() {
    const { queueNumber } = this.props
    return(
      <View style={styles.containerInfoPeople}>
        <Text style={[Texts.textNormal]}>{strings("fastPass.thereIs")}</Text>
        <Text style={styles.textNumber}> {queueNumber} </Text>
        <Text style={[Texts.textNormal, Texts.alignCenter]}>{strings("fastPass.peopleWaiting")}</Text>
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetFastPassAffluence() {
    this.props.apiGetFastPassAffluence(this.props);
  }

  _clearFastPass() {
    this.props.clearFastPass();
  }

  _onPressChangeShop = () => {
    Routing.route(Routing.shopMap, {type: 'push', changeShop: true});
  };

  _onPressButton() {
    const {isActive} = this.props
    if (isActive) {
      return Routing.route(Routing.fastPassQR);
    }
    return Routing.route(Routing.fastPassReservation);
  }
}

const sizeImage = Style.NAV_BAR_HEIGHT

const styles = StyleSheet.create({
  button: {
    width: '100%',
    flexDirection:'row',
    backgroundColor: Color.second,
    alignItems: 'center',
    //padding: Style.PADDING,
    paddingLeft: Style.PADDING2,
    paddingRight: Style.PADDING2
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerButton: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerInfoRealTime: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerGraph :{
    flex: 0.45,
    borderRadius: 10,
    margin: Style.PADDING,
    width: '80%'
  },
  containerTop: {
    flex: 0.115,
  },
  containerInfoPeople: {
    flex: 0.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: Color.lightGrey,
    padding: Style.PADDING_LESS5,
    margin: Style.PADDING,
    width:'90%',
    height:'100%'
  },
  textNumber:{
    fontSize: 50,
    color: Color.primary,
    fontWeight: '800',
    textAlignVertical: 'center',
    paddingBottom: Style.PADDING_LESS3,
  },

  imageFastPass: {
    width: sizeImage,
    height: sizeImage,
    marginRight: Style.PADDING_LESS8
  },
});


const mapStateToProps = ({ AppReducer, BeaconsReducer, ShopHomeReducer, UserReducer, FastPassReducer }) => {
  const { fastPass } = AppReducer;
  const { userIsLocalized } = BeaconsReducer;
  const { shop } = ShopHomeReducer;
  const { accessToken, storeCode } = UserReducer;
  const { affluenceMessage, queueMessage, queueNumber, isLoadingFastPassAffluence, isActive} = FastPassReducer
  return {
    fastPass,
    userIsLocalized,
    shop,
    accessToken, storeCode,
    affluenceMessage, queueMessage, queueNumber, isLoadingFastPassAffluence, isActive
  };
};

const mapStateToPropsAction = {
  apiGetFastPassAffluence,
  clearFastPass
};

export default connect(mapStateToProps, mapStateToPropsAction)(FastPassAffluenceContainer);
