import React, {Component} from 'react';
import {StyleSheet, View, Text, TouchableOpacity, Image, FlatList, ScrollView} from 'react-native';
import { connect } from 'react-redux';
import moment from 'moment';
import 'moment/min/locales';

// Resources
import {getLocale, strings} from '../../../resources/locales/i18n';
import {searchMyShop} from '../../shop/managers/ManagerShop';
import FastPassManager, {getCodeQr} from '../FastPassManager';
import {Buttons, ButtonSize, Style, Texts} from '../../../resources/styles';
import {AsyncImage} from '../../../components';
import {localAssets} from '../../../resources/assets/assets';
import Color from '../../../resources/values/Color';
import {Button} from 'react-native-elements';
import {apiDetFastPassBook, apiPostFastPassBook} from '../actions/FastPassActions';


class FastPassQRContainer extends Component {

  render() {
    return (
      <View style={styles.container}>
        {this.renderQR()}
        {this.renderTextInfo()}

      </View>
    )
  }

  renderButton() {
    const { isLoadingDelFastPassBook } = this.props
    return (
      <Button
        title={!isLoadingDelFastPassBook ? strings('button.cancel') : ""}
        containerViewStyle={ [Buttons.containerButtonAllWidth]}
        buttonStyle={Buttons.buttonPrimary}
        textStyle={Buttons.buttonText}
        onPress={!isLoadingDelFastPassBook ? () => this._apiDetFastPassBook() : null}
        loading={isLoadingDelFastPassBook}
      />
    )
  }

  renderQR() {
    const {qrAccessToken, imagesBaseHost, userQR, imagesPaths, qrPaths } = this.props
    const {qr}        = imagesPaths;
    const {fast_pass} = qrPaths;
    const imageQr = getCodeQr(imagesBaseHost, qr, fast_pass, userQR);

    return (
      <View style={styles.containerQR}>
        <AsyncImage
          style={styles.imageQr}
          source={{
            uri: imageQr,
            headers: {
              Cookie: `hiperdino-auth = ${qrAccessToken}`,
              hdauth: `${qrAccessToken}`
            }
          }}
          resizeMode={'contain'}
          placeholderImage={localAssets.imgPlaceholder}
          placeholderColor={Color.white}
        />
      </View>
    )
  }

  renderTextInfo() {
    const { data, timeslot, people, bookedAt } = this.props;

    const idStore       = FastPassManager.getParentStore(timeslot)
    const endTime       = FastPassManager.getEndTime(timeslot)
    const startTime     = FastPassManager.getStartTime(timeslot)


    const timeToday     = moment(bookedAt,'yyyy-mm-dd').format('dddd DD MMMM YYYY')
    const shopSelect    = searchMyShop(data, idStore.toString())
    const { address, city, name, postcode } = shopSelect;
    const addressComplete = `${address}, ${postcode}, ${city}`;


    return (
      <View style={styles.containerText}>
        <Text style={[Texts.title, Texts.textColorPrimary]}>{name}</Text>
        <Text style={[Texts.textNormal, styles.textInfo ]}>{timeToday}</Text>
        <Text style={[Texts.textNormal, styles.textInfo ]}>{people !== 1 ? strings("fastPass.twoPeople", {people: people}) : strings("fastPass.onePeople", {people: people})}</Text>
        <Text style={[Texts.textNormal, styles.textInfo ]}>{`${startTime} - ${endTime}`}</Text>
        <Text style={[Texts.textNormal, Texts.alignCenter]}>{addressComplete}</Text>
        {this.renderButton()}
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _handleValueChange = (prop, value) => {
    this.props.setFastPassState({ prop, value });
  };

  _apiDetFastPassBook = (prop, value) => {
    this.props.apiDetFastPassBook(this.props);
  };

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerButton:{
    flex: 0.2,
  },
  containerQR:{
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    margin: Style.PADDING,
    marginLeft: Style.PADDING3,
    marginRight: Style.PADDING3,
  },
  containerText:{
    flex: 0.4,
    alignItems: 'center',
    margin: Style.PADDING,
    marginTop: Style.PADDING_LESS5,
  },
  imageQr: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%'
  },
  textInfo: {
    fontWeight: "800",
    marginBottom: Style.PADDING_LESS5
  }
});


const mapStateToProps = ({ AppReducer, ShopReducer, FastPassReducer, UserReducer }) => {
  const { imagesPaths, imagesBaseHost, pkpassPaths, pkpassAccessToken, qrAccessToken, qrPaths } = AppReducer;
  const { data } = ShopReducer;
  const { timeslot, people, bookedAt, isLoadingDelFastPassBook} = FastPassReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    imagesPaths, imagesBaseHost, pkpassPaths, pkpassAccessToken, qrAccessToken, qrPaths,
    data,
    timeslot, people, bookedAt, userQR: FastPassReducer.qr, isLoadingDelFastPassBook,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiDetFastPassBook,
};

export default connect(mapStateToProps, mapStateToPropsAction)(FastPassQRContainer);
