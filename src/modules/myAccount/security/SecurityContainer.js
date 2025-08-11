import React, { Component } from 'react';
import {StyleSheet, Text, View} from 'react-native';
import { connect } from 'react-redux';
import Title from "../../checkout/components/Title";
import {strings} from "../../../resources/locales/i18n";
import {Buttons, Forms, Style, Texts} from "../../../resources/styles";
import Color from "../../../resources/values/Color";
import {Button} from "react-native-elements";
import {CheckBoxItem, Loading} from "../../../components";
import {
  apiGetCustomerSecurity,
  apiGetSecurityInfo,
  apiPutCustomerSecurity,
  clearDataSecurity,
  setSecurityState
} from "./SecurityActions";
import {setCheckoutState} from "../../checkout/CheckoutAction";
import {
  getLabelFingerPrintActive, getLabelRememberActiveSession, getLabelTwoStepVerification,
  getMessageFingerPrintActive,
  getMessageRememberActiveSession,
  getMessageTwoStepVerification
} from "./SecurityManager";

// import TouchID from "react-native-touch-id";
import {optionalConfigObject} from "../../categories/AtributeCategories";
import {apiGetCustomerInfo} from "../accessData/AccessDataActions";

class SecurityContainer extends Component {

  state={
    fingerSupported: false
  }

  componentDidMount() {
    this._clearDataSecurity()
    this._apiGetSecurityInfo()
    this._apiGetCustomerSecurity()
    this._apiGetCustomerInfo()
    this.props.setCheckoutState({ prop: 'password', value:'' });

    const {passwordRememberLogin, phoneRememberLogin, usernameRememberLogin} = this.props

    this._onValueChange('fingerPrintActive', !!passwordRememberLogin )
    this._onValueChange('rememberActiveSession' , phoneRememberLogin || usernameRememberLogin )
    this._fingerSupported()
  }


  render() {
    const {
      dataInfoSecurity, fingerPrintActive, rememberActiveSession,
      twoStepVerification, isLoadingGetCustomerSecurity, isLoadingPutCustomerSecurity,
      isLoadingGetSecurityInfo, phone, isLoading
    } = this.props;
    const { fingerSupported } = this.state;

    const messageFingerPrintActive = getMessageFingerPrintActive(dataInfoSecurity);
    const messageTwoStepVerification = getMessageTwoStepVerification(dataInfoSecurity);
    const messageRememberActiveSession = getMessageRememberActiveSession(dataInfoSecurity);
    const labelFingerPrintActive = getLabelFingerPrintActive(dataInfoSecurity);
    const labelTwoStepVerification = getLabelTwoStepVerification(dataInfoSecurity);
    const labelRememberActiveSession = getLabelRememberActiveSession(dataInfoSecurity);

    if (isLoadingGetCustomerSecurity || isLoadingGetSecurityInfo || isLoading) {
      return <Loading visible={true} transparent={false}/>
    }


    return (
      <View style={styles.container}>
        <View style={styles.containerFlex1}>
        <Title title={strings('title.security')}/>

        {/* CheckBoxNews */}
        <CheckBoxItem
          textStyle={Forms.checkBoxNormalText}
          text={labelRememberActiveSession}
          value={rememberActiveSession}
          onPress={() => this._onValueChange('rememberActiveSession', !rememberActiveSession)}
        />

          {messageRememberActiveSession ?
            <Text style={[Texts.textNormal, {marginTop: Style.PADDING_LESS5}]}>
              {messageRememberActiveSession}
            </Text>
            :
            <></>
          }

        {/* CheckBoxNews */}
          {fingerSupported ? <CheckBoxItem
            textStyle={Forms.checkBoxNormalText}
            text={labelFingerPrintActive}
            value={fingerPrintActive}
            onPress={() => this._onValueChange('fingerPrintActive', !fingerPrintActive)}
          /> : <></>}

          {messageFingerPrintActive && fingerSupported ?
            <Text style={[Texts.textNormal, {marginTop: Style.PADDING_LESS5}]}>
          {messageFingerPrintActive}
            </Text>
            :
            <></>
          }

        {/* CheckBoxNews */}
          {phone ? <CheckBoxItem
            textStyle={Forms.checkBoxNormalText}
            text={labelTwoStepVerification}
            value={twoStepVerification}
            onPress={() => this._onValueChange('twoStepVerification', !twoStepVerification)}
          /> : <></>}

          {messageTwoStepVerification && phone ?
            <Text style={[Texts.textNormal, {marginTop: Style.PADDING_LESS5}]}>
              {messageTwoStepVerification}
            </Text>
            :
            <></>
          }

        </View>

        <Button
          title={!isLoadingPutCustomerSecurity ? strings('button.save') : ''}
          containerViewStyle={[Buttons.containerButtonAllWidth, {marginBottom: 20}]}
          textStyle={[styles.buttonText]}

          color={ Color.white}
          loading={isLoadingPutCustomerSecurity}
          buttonStyle={ [Buttons.buttonPrimary, {marginTop: 0}] }
          onPress={() => !isLoadingPutCustomerSecurity ? this._apiPutCustomerSecurity() : null}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetSecurityInfo = () => {
    this.props.apiGetSecurityInfo();
  }

  _apiGetCustomerSecurity = () => {
    this.props.apiGetCustomerSecurity();
  }

  _apiGetCustomerInfo = () => {
    this.props.apiGetCustomerInfo(this.props)
  };

  _apiPutCustomerSecurity = () => {
    this.props.apiPutCustomerSecurity();
  }

  _clearDataSecurity = () => {
    this.props.clearDataSecurity();
  }

  _fingerSupported = () => {
    // return TouchID.isSupported('', optionalConfigObject)
    //   .then(() => {
    //     this.setState({fingerSupported:true})

    //   }).catch((error) => {
    //     if (__DEV__) console.log("TouchID - Error: Not Authenticated!!");
    //   })

  };

  _onValueChange = (prop, value) => {
    this.props.setSecurityState({prop: prop, value: value});
  }

}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Style.PADDING
  },

  containerFlex1: {
    flex: 1,

  },
});


const mapStateToProps = ({ AccessDataReducer, LoginRememberReducer, SecurityReducer, UserReducer  }) => {
  const { dataInfoSecurity, fingerPrintActive, rememberActiveSession, twoStepVerification, isLoadingGetCustomerSecurity, isLoadingPutCustomerSecurity, isLoadingGetSecurityInfo} = SecurityReducer;
  const { passwordRememberLogin, phoneRememberLogin,usernameRememberLogin } = LoginRememberReducer;
  const { phone, isLoading } = AccessDataReducer;
  const { accessToken, storeCode } = UserReducer;



  return {
    dataInfoSecurity, fingerPrintActive, rememberActiveSession, twoStepVerification, isLoadingGetCustomerSecurity, isLoadingPutCustomerSecurity, isLoadingGetSecurityInfo,
    passwordRememberLogin, phoneRememberLogin,usernameRememberLogin,
    phone, isLoading,
    accessToken, storeCode
  }

};

const mapStateToPropsAction = {
  apiGetSecurityInfo,
  apiGetCustomerSecurity,
  apiGetCustomerInfo,
  apiPutCustomerSecurity,
  clearDataSecurity,
  setSecurityState,
  setCheckoutState
};

export default connect(mapStateToProps, mapStateToPropsAction)(SecurityContainer);
