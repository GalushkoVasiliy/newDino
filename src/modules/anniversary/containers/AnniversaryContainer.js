import React, { Component } from 'react';
import {View, Text, StyleSheet, ScrollView, Keyboard} from 'react-native';
import { connect } from 'react-redux';
import AnniversaryFrom from '../components/AnniversaryFrom';
import {
  apiPostAnniversaryRasca,
  clearDataAnniversary,
  setAnniversaryState
} from '../AnniversaryActions';
import {strings} from '../../../resources/locales/i18n';
import {Texts, Style} from '../../../resources/styles';
import AnniversaryManager from '../AnniversaryManager';
import {apiGetCustomerExtraInfo} from '../../../services/userExtraInfo/UserExtraInfoActions';
import Routing from '../../../Routing';
import {AsyncImage} from '../../../components';
import FormValidationManager from '../../../utils/managers/FormValidationManager';
import DialogManager from '../../../utils/managers/DialogManager';
import {typeRegister} from '../../login/Types';



class AnniversaryContainer extends Component {

  componentDidMount() {
    this._apiGetCustomerExtraInfo()
  }

  render() {
    return (
      <ScrollView
        scrollIndicatorInsets={{ top: 1, bottom: 1 }}
        contentInsetAdjustmentBehavior="always">
        <View style={styles.container}>
          {this.renderTitle()}
          {this.renderHeaderText()}
          {this.renderForm()}
          {this.renderImage()}
          {this.renderFooterText()}
        </View>
      </ScrollView>
    );
  }


  renderForm() {
    const {anniversaryRascaCode, isLoadingPostAnniversaryRasca, firstRasca, isLoading, errorRasca, anniversaryHistory} = this.props
    return(
      <AnniversaryFrom
        title={firstRasca ? strings("anniversary.haveScratch") : strings("anniversary.haveAnotherScratch")}
        titleButton={firstRasca ? strings("anniversary.registerScratch").toUpperCase() : strings("anniversary.registerOtherScratch").toUpperCase()}
        anniversaryCode={anniversaryRascaCode}
        isLoading={isLoadingPostAnniversaryRasca || isLoading}
        onValueChange={(prop,value) => this._handleValueChange(prop, value.toUpperCase())}
        onSubmit={() => this._onSubmit()}
        error={errorRasca}
        anniversaryHistory={anniversaryHistory}
      />
    )
  }

  renderHeaderText() {
    const { anniversary2020, firstRasca } = this.props

    const text = firstRasca ? AnniversaryManager.getTextPromoHeader(anniversary2020) : AnniversaryManager.getTextWeeklyPromotionHeader(anniversary2020)

    if(!text){
      return (
        <View/>
      )
    }
    return(
      <View style={styles.containerText}>
        <Text style={[Texts.textNormal, Texts.alignJustify]}>{text}</Text>
      </View>
    )
  }

  renderFooterText() {
    const { anniversary2020, firstRasca } = this.props

    const title = AnniversaryManager.getTittleWeeklyPromotion(anniversary2020)
    const text = firstRasca ? AnniversaryManager.getTextPromoFooter(anniversary2020) : AnniversaryManager.getTextWeeklyPromotionFooter(anniversary2020)

    if(!text){
      return (
        <View/>
      )
    }

    if(firstRasca){
      return(
        <View style={styles.containerText}>
          <Text style={[Texts.textNormal, Texts.alignJustify]}>{text}</Text>
        </View>
      )
    }

    return(
      <View style={styles.containerText}>
        <Text style={[Texts.title, Texts.textColorPrimary ]}>{title}</Text>
        <Text style={[Texts.textNormal, Texts.alignJustify]}>{text}</Text>
      </View>
    )

  }

  renderTitle() {
    const { firstRasca, showTitle } = this.props


    if(firstRasca || !showTitle){
      return (
        <View/>
      )
    }
    return(
      <View style={styles.containerText}>
        <Text style={[Texts.titleBig, Texts.textColorSecond]}>{strings("anniversary.registeredTicket")}</Text>
      </View>
    )
  }

  renderImage() {
    const { anniversary2020, firstRasca } = this.props
    const image = firstRasca ? AnniversaryManager.getImagePromo(anniversary2020) : AnniversaryManager.getImageWeeklyPromo(anniversary2020) ;

    if(!image){
      return (
        <View/>
      )
    }


    return(
      <View style={{ margin: Style.PADDING, marginTop:0 }}>
        <AsyncImage
          source={{ uri: image }}
          resizeMode={'contain'}
          style={styles.image}
        />
      </View>
    )
  }


  /** PRIVATE METHODS **/
  _apiGetCustomerExtraInfo = async () => {
    const {accessToken} = this.props
    if (accessToken && accessToken.length > 0) {
      await this.props.apiGetCustomerExtraInfo(this.props);
    }
  };

  _apiPostAnniversaryRasca = () => {
    Keyboard.dismiss();
    const {accessToken} = this.props

    if (accessToken && accessToken.length > 0) {
      return this.props.apiPostAnniversaryRasca(this.props)
    }
    Routing.route(Routing.authScene, {anniversary: true, typeOfRegister: typeRegister.ANNIVERSARY2020, closeAfterSuccess: true })
  }

  _clearDataAnniversary = () => {
    this.props.clearDataAnniversary()
  }

  _handleValueChange = (prop, value) => {
    this.props.setAnniversaryState({ prop, value });
  };

  _onSubmit = async () => {
    Keyboard.dismiss();
    const {anniversaryRascaCode} = this.props
    const error = await FormValidationManager.formAnniversaryRasca({anniversaryRascaCode});

    if (error !== null) {
      return this._handleValueChange('errorRasca', error);
    }

    this._handleValueChange('errorRasca', []);
    await this._apiGetCustomerExtraInfo();
    this._apiPostAnniversaryRasca();
  }
}

const image = Style.DEVICE_HEIGHT * 0.63
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: Style.PADDING
  },
  containerText: {
    flex: 1,
    margin: Style.PADDING,
    marginTop: 0,
    marginBottom: Style.PADDING_LESS5,
  },
  image:{
    width: '100%',
    height: image
  }
});

const mapStateToProps = ({ AppReducer, AnniversaryReducer, UserReducer, UserExtraInfoReducer }) => {
  const { anniversary2020 } = AppReducer;
  const { anniversaryRascaCode, isLoadingPostAnniversaryRasca, errorRasca } = AnniversaryReducer;
  const { storeCode, accessToken } = UserReducer;
  const { isLoading, anniversaryHistory } = UserExtraInfoReducer;
  return {
    anniversary2020,
    anniversaryRascaCode, isLoadingPostAnniversaryRasca, errorRasca,
    storeCode, accessToken,
    isLoading, anniversaryHistory
  };
};

const mapStateToPropsAction = {
  apiGetCustomerExtraInfo,
  apiPostAnniversaryRasca,
  clearDataAnniversary,
  setAnniversaryState,

};

export default connect(mapStateToProps, mapStateToPropsAction)(AnniversaryContainer);
