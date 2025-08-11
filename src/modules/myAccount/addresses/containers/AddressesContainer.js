import React, { Component } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from 'react-native-elements';

// Actions
import {apiGetAddresses} from '../actions/AddressesActions'
import {
  apiDelAddress,
  setAddressDataItem
} from '../actions/AddressActions';

// Components
import {NoData, TitleMyAccount} from '../../../../components';

// Containers
import AddressContainer from "./AddressContainer";

// Managers
import DialogManager from '../../../../utils/managers/DialogManager';

// Resources
import {getAsset} from '@assets/assets';
import {strings} from '../../../../resources/locales/i18n';
import {Buttons, Texts, Style} from '../../../../resources/styles/index';
import Color from "../../../../resources/values/Color";
import Routing from "../../../../Routing";


class AddressesContainer extends Component {

  state = {
    assets: getAsset()
  };

  componentDidMount() {
    this._apiGetAddresses();
  }

  render () {
    return (
      <View style={styles.container}>
        <View style={styles.containerContent}>
          <TitleMyAccount
            title={strings('title.shippingAddress')}
            containerStyle={styles.containerTitle}
          />
          {this.renderShippingAddresses()}
        </View>
        <View style={styles.containerFooter}>
          {this._renderButtonNewAddress()}
        </View>
      </View>
    );
  }

  // renderBillingAddress = () => {
  //   return (
  //     <View style={ [styles.containers, styles.containerSeparation] }>
  //       <Text style={ [Texts.title] }>{strings('title.billingAddress').toUpperCase()}</Text>
  //       {this._renderData(billingAddress)}
  //       {this._renderButtonModify()}
  //     </View>
  //   );
  // };

  renderShippingAddresses = () => {
    const { data, isLoading } = this.props;
    return (
      <View style={styles.container}>
        {/*<Text style={ [Texts.title] }>{strings('title.shippingAddresses').toUpperCase()}</Text>*/}
        <FlatList
          data={data}
          refreshing={isLoading}
          onRefresh={this._onFlatListRefresh}
          removeClippedSubviews={true}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item }) => this._renderItem(item) }
          ListEmptyComponent={!isLoading && this._renderEmptyList}
        />
      </View>
    );
  };

  /** PRIVATE METHODS **/
  _apiDelAddress = (addressId) => {
    this.props.apiDelAddress(this.props, addressId);
  };

  _apiGetAddresses = () => {
    this.props.apiGetAddresses(this.props);
  };

  _onFlatListRefresh = () => {
    this._apiGetAddresses();
  };
  /*
  _onPressModifyBilling = () => {
    Routing.route(Routing.address, { formType: AddressContainer.FormType.BILLING_ADDRESS });
  };
  */

  _onPressModifyShipping = (item) => {
    this.props.setAddressDataItem(item);
    Routing.route(Routing.address, { formType: AddressContainer.FormType.MODIFY_ADDRESS });
  };

  _onPressNewAddress = () => {
    Routing.route(Routing.address, { formType: AddressContainer.FormType.NEW_ADDRESS });
  };

  _onPressRemoveShipping = (item) => {
    DialogManager.singleAlertTwoButtons(
      strings('addresses.deleteTitle'),
      strings('addresses.deleteMessage'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => {this._apiDelAddress(item.address_id)}
    );
  };

  _renderButtonNewAddress = () => {
    return (
      <Button
        title={strings('button.newAddress')}
        containerViewStyle={Buttons.containerButtonAllWidth}
        buttonStyle={ [Buttons.buttonPrimary, styles.buttonSubmit] }
        textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
        color={Color.white}
        onPress={ () => this._onPressNewAddress() }
      />
    );
  };

  _renderButtons = (item) => {
    return (
      <View style={styles.containerButtons}>
        <TouchableOpacity
          style={[styles.containerImageAndText, { marginRight: Style.PADDING }]}
          onPress={() => this._onPressModifyShipping(item)}
        >
          <Image
            resizeMode={'contain'}
            source={this.state.assets.pencil}
            style={styles.icon}
          />
          <Text
            style={[Texts.textNormal, Texts.textColorGrayLight, { marginLeft: Style.PADDING_LESS5 }]}
          >
            {strings('button.modify')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.containerImageAndText}
          onPress={() => this._onPressRemoveShipping(item)}
        >
          <Image
            resizeMode={'contain'}
            source={this.state.assets.trash}
            style={styles.icon}
          />
          <Text
            style={[Texts.textNormal, Texts.textColorGrayLight, { marginLeft: Style.PADDING_LESS5 }]}
          >
            {strings('button.remove')}
          </Text>
        </TouchableOpacity>
      </View>
    )
  };

  _renderData = (item) => {


    let showNumber = item.number ? ', ' + item.number : ''
    let showFloor = item.floor ? ', ' + item.floor : ''
    let showDoor = item.door ? ', ' + item.door : ''

    return (
      <View style={{ paddingBottom: Style.PADDING_LESS9, borderBottomWidth: 0.5, borderBottomColor: Color.lightGrey }}>
        <Text style={Texts.textNormal}>
          {
            item.street + showNumber + showFloor + showDoor +  '\n' +
            item.city   + '\n' +
            item.postcode + ' ' + item.region_label
          }
        </Text>
      </View>
    );
  };

  _renderDefaultOption = (item) => {
    const { is_default_billing, is_default_shipping } = item;
    let value;

    if (is_default_billing)
      value = strings('addresses.defaultAddressBilling');
    if (is_default_shipping)
      value = strings('addresses.defaultAddressShipping');
    if (is_default_billing && is_default_shipping)
      value = strings('addresses.defaultAddressBoth');

    return (
      <Text style={styles.title}>
        {value && value.toUpperCase()}
      </Text>
    );
  };

  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('addresses.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item) => {
    return(
      <View style={styles.itemContainer}>
        {this._renderDefaultOption(item)}
        {this._renderData(item)}
        {this._renderButtons(item)}
      </View>
    )
  };
}

const size      = Style.NAV_BAR_HEIGHT;
const iconSize  = size / 3.5;
const styles = StyleSheet.create({
  buttonSubmit: {
    marginTop: 0,
  },
  buttons: {
    flex: 0.49,
    marginBottom: Style.PADDING_LESS5
  },
  container: {
    flex: 1,
  },
  containerButtons: {
    flexDirection: 'row',
    marginTop: Style.PADDING_LESS5
  },
  containerContent: {
    flex: 0.9
  },
  containerFooter: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING,
  },
  containerImageAndText: {
    flexDirection: 'row',
    marginTop: Style.PADDING_LESS5,
    justifyContent:'center',
  },
  containerTitle: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  itemContainer: {
    flex: 1,
    paddingTop: Style.PADDING,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  icon:{
    height: iconSize,
    width:  iconSize,
    tintColor: Color.lightGrey
  },
  title: {
    fontSize: Style.FONT_SIZE_SMALL,
    fontWeight: 'bold',
    color: Color.primaryText
  }
});

const mapStateToProps = ({ AddressesReducer, UserReducer }) => {
  const { data, isLoading } = AddressesReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    data, isLoading,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiDelAddress,
  apiGetAddresses,
  setAddressDataItem
};

export default connect(mapStateToProps, mapStateToPropsAction)(AddressesContainer);
