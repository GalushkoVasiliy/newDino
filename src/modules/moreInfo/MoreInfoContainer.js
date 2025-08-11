import React, { Component } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Config from 'react-native-config';

// Resources
import {localAssets} from '@assets/assets';
import {strings} from '../../resources/locales/i18n';
import {Style} from '../../resources/styles/index';
import Color from '../../resources/values/Color';
import Routing from "../../Routing";

const data = [
  {
    "id": 0,
    "title": strings('global.appName'),
    "header": true
  },
  {
    "id": 1,
    "title": strings('drawer.hdCard', { appName: strings('global.appName') }),
    "header": false,
    "image": ''
  },
  {
    "id": 2,
    "title": strings('drawer.employ'),
    "header": false,
    "image": ''
  },
  {
    "id": 3,
    "title": strings('drawer.news'),
    "header": false,
    "image": ''
  },
  {
    "id": 4,
    "title": strings('drawer.notices'),
    "header": false,
    "image": ''
  },
  {
    "id": 5,
    "title": strings('title.contact'),
    "header": true
  },
  {
    "id": 6,
    "title": Config.PHONE,
    "header": false,
    "image": ''
  },
  {
    "id": 7,
    "title": strings('drawer.contact'),
    "header": false,
    "image": ''
  },
  {
    "id": 8,
    "title": strings('title.needHelp'),
    "header": true
  },
  {
    "id": 9,
    "title": strings('drawer.freeDeliver'),
    "header": false,
    "image": ''
  },
  {
    "id": 10,
    "title": strings('drawer.howBuy'),
    "header": false,
    "image": ''
  },
  {
    "id": 11,
    "title": strings('drawer.deliveryOptions'),
    "header": false,
    "image": ''
  },
  {
    "id": 12,
    "title": strings('title.customerService'),
    "header": true
  },
  {
    "id": 13,
    "title": strings('drawer.privacyPolicy'),
    "header": false,
    "image": ''
  },
  {
    "id": 14,
    "title": strings('drawer.cookiesPolicy'),
    "header": false,
    "image": ''
  },
];

class MoreInfoContainer extends Component {

  render() {
    return(
      <View style={styles.container}>
        {/*<View style={styles.itemContainerMain} >*/}
          {/*<TouchableOpacity*/}
            {/*onPress={ () => NavigationService.drawerClose() }*/}
          {/*>*/}
            {/*<Image*/}
              {/*style={Buttons.back}*/}
              {/*source={localAssets.icBack}*/}
              {/*resizeMode={'contain'}*/}
            {/*/>*/}
          {/*</TouchableOpacity>*/}
          {/*<Text style={styles.textMain}>*/}
            {/*{strings('drawer.moreInfo')}*/}
          {/*</Text>*/}
        {/*</View>*/}
        <FlatList
          data={data}
          removeClippedSubviews={true}
          keyExtractor={item => item.id.toString()}
          renderItem={ ({ item }) => this._renderItem(item) }
          // ListEmptyComponent={this._emptyList}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _onClickOption = (item) => {
    console.log("Item Clicked: ", item.id);
    switch (item.id) {
      case 1:   // HD Card
        break;
      case 2:   // Employ
        break;
      case 3:   // News
        break;
      case 4:   // Notices
        Routing.route(Routing.notices);
        break;
      case 6:   // Phone
        break;
      case 7:   // Contact
        Routing.route(Routing.contact);
        break;
      case 9:   // Free Delivery
        break;
      case 10:   // HowBuy
        break;
      case 11:  // Delivery Options
        break;
      case 13:  // Privacy Policy
        break;
      case 14:  // Cookies Policy
        break;
    }
  };

  _renderItem = (item) => {
    // Title
    if (item.header) {
      return(
        <View style={ [styles.itemContainer, styles.itemContainerHeader] }>
          <Text style={styles.title}>
            {item.title}
          </Text>
        </View>
      );
    }

    // Navigation
    return(
      <TouchableOpacity
        style={ [styles.itemContainer, styles.itemContainerOption] }
        onPress={ () => this._onClickOption(item) }
      >
        <View style={styles.itemContainerRow}>
          <Image
            style={styles.imageRow}
            source={localAssets.icDefaultCategory}
            resizeMode={'contain'}
          />
          <Text style={styles.text}>
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }
}

const itemHeightMain = 80;
const itemHeight     = 50;
const itemImage      = itemHeight;
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  imageRow: {
    width: itemImage,
    height: itemImage,
    tintColor: 'black',
    alignSelf: 'flex-start',
    marginLeft: 5
  },
  itemContainer: {
    flex: 1,
    height: itemHeight,
    justifyContent: 'center'
  },
  itemContainerHeader: {
    backgroundColor: Color.grayHeader,
    borderTopColor: Color.grayLine,
    borderTopWidth: 2,
    // borderBottomColor: Color.grayLine,
    // borderBottomWidth: 1,
    paddingLeft: 15,
    paddingRight: 15
  },
  itemContainerMain: {
    height: itemHeightMain,
    flexDirection: 'row',
    alignItems: 'center'
  },
  itemContainerOption: {
    backgroundColor: 'white',
    borderBottomColor: Color.grayLine,
    borderBottomWidth: 1,
  },
  itemContainerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 0
  },
  text: {
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE,
    fontWeight: 'normal'
  },
  textMain: {
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE,
    fontWeight: 'bold'
  },
  title: {
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE_SMALL,
    fontWeight: 'bold'
  }
});

export default MoreInfoContainer;