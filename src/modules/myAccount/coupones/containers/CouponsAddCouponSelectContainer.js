import React, { Component } from 'react';
// import Icon from 'react-native-vector-icons/SimpleLineIcons';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

import { StyleSheet, Text, View, FlatList, Platform, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {clearWalletCardType, setCouponsState} from "../CouponsActions";

// Components
import { Loading } from 'components';

// Containers

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class CouponsAddCouponSelectContainer extends Component {

  render() {
    return (
      <View style={styles.container}>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
          <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{strings('coupon.addNew')}</Text>
        </Text>
        <Text style={[Texts.textNormal, Texts.textColorBlack]}>{strings('coupon.chooseTheBestWay')}</Text>
        <View style={[styles.buttonGroup]}>
          <TouchableOpacity style={styles.button} onPress={this._onPressScan}>
            <SimpleLineIcons color={Color.second} name={"camera"} size={40} />
            <Text style={[Buttons.buttonText, Texts.textColorSecond]}> {strings('coupon.takeAPicture')} </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => this._handleViewChange(Routing.myAccountCouponsAddCouponData)}>
            <SimpleLineIcons color={Color.second} name={"credit-card"} size={40} />
            <Text style={[Buttons.buttonText, Texts.textColorSecond]}> {strings('coupon.enterNumber')} </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={[styles.cancelButton]} onPress={() => this._goBack()}>
          <Text style={[Texts.textNormal, Texts.textColorGray]}> {strings('coupon.cancel')} </Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _callbackScan = (data) => {
    this.props.setCouponsState({ prop: "couponNumber", value: data });
    this.props.setCouponsState({ prop: "isCouponNumberFromScanning", value: true });
    Routing.pop();
    this._handleViewChange(Routing.myAccountCouponsAddCouponData)
  };

  _onPressScan = () => {
    Routing.route(Routing.scan, {
      type:      'push',
      modalInfo: false,
      isProduct: false,
      descriptionText: strings('coupon.scanDescription'),
      callback:  this._callbackScan
    });
  };

  _goBack() {
    Routing.pop();
  }

  _handleViewChange(route) {
    Routing.route(route)
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  button: {
    backgroundColor: 'white',
    borderColor: Color.second,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: Style.PADDING,
    width: '48%',
    textAlign: 'center',
    alignItems: 'center'
  },
  buttonGroup: {
    flexDirection: 'row',
    marginTop: 40,
    justifyContent: 'space-between'
  },
  cancelButton: {
    marginTop: 40,
    marginLeft: 'auto',
    marginRight: 'auto',
    padding: Style.PADDING,
  },
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  textTitle: {
    color: Color.second,
  },
});


const mapStateToProps = ({ CouponsReducer }) => {
  const {  } = CouponsReducer;
  return {  };
};

const mapStateToPropsAction = {
  clearWalletCardType,
  setCouponsState
};

export default connect(mapStateToProps, mapStateToPropsAction)(CouponsAddCouponSelectContainer);
