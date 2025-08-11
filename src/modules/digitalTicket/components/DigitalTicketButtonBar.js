import React, { Component } from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {apiPutCustomerExtraInfo, setUserExtraInfoState} from 'services/userExtraInfo/UserExtraInfoActions';

// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {Style} from 'resources/styles';
import Color from 'resources/values/Color';
import {Loading} from 'components';


class DigitalTicketButtonBar extends Component {

  state = {
    assets: getAsset()
  };

  render() {
    const { isLoading, onlyDigitalTicket } = this.props;
    const { assets } = this.state;
    const backgroundOpacity = onlyDigitalTicket === false ? Color.grayButtonDisabled : Color.second;

    if (isLoading) {
      return (
        <View style={styles.containerIcon} >
          <Loading transparent={true} visible={true} />
        </View>
      )
    }

    return (
      <TouchableOpacity
        style={styles.containerIcon}
        onPress={this._onPress}
      >
        <View style={ [styles.containerImage]}>
        <Image
          style={[styles.image, {tintColor: backgroundOpacity}]}
          source={localAssets.icRecycling}
          resizeMode={'contain'}
        />
        </View>
      </TouchableOpacity>
    );
  }

  /** PRIVATE METHODS **/
  _onPress = async() => {
    const { onlyDigitalTicket } = this.props;
    await this._setUserExtraInfoState('onlyDigitalTicket', !onlyDigitalTicket);
    this.props.apiPutCustomerExtraInfo({...this.props, hideAlert: true});
  };

  _setUserExtraInfoState = async(prop, value) => {
    this.props.setUserExtraInfoState({ prop, value });
  }
}

const size = Style.NAV_BAR_HEIGHT;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  containerIcon: {
    width: size,
    height: size,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerImage: {
    width: size / 1.6,
    height: size / 1.6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Style.PADDING_LESS5
    //borderRadius: size / 2
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

const mapStateToProps = ({ ShopHomeReducer, UserExtraInfoReducer }) => {
  const { shop } = ShopHomeReducer;
  const { isLoading, onlyDigitalTicket } = UserExtraInfoReducer;
  return {
    shop,
    isLoading, onlyDigitalTicket
  };
};

const mapStateToPropsAction = {
  apiPutCustomerExtraInfo,
  setUserExtraInfoState
};

export default connect(mapStateToProps, mapStateToPropsAction)(DigitalTicketButtonBar);
